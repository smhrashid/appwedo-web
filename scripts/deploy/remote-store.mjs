import { Readable, Writable } from 'node:stream';
import { Client, FTPError } from 'basic-ftp';

const CONNECT_ATTEMPTS = 3;
const FILE_MISSING = 550;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * File operations on the hosting server over explicit FTPS.
 * Every path is relative to the website folder. A lost connection is reopened
 * and the operation repeated, so all operations here are safe to repeat.
 */
export class RemoteStore {
  #config;
  #client = null;
  #root = null;
  #knownFolders = new Set();

  /**
   * @param {{ host: string, port: number, user: string, password: string,
   *   remoteDir: string, tlsServername?: string, ca?: string, retryDelayMs?: number }} config
   *   "ca" adds a trusted certificate authority; the tests use it for their own server.
   */
  constructor(config) {
    this.#config = config;
  }

  async connect() {
    const { host, port, user, password, remoteDir, tlsServername, ca, retryDelayMs = 3000 } = this.#config;

    for (let attempt = 1; ; attempt += 1) {
      this.close();
      const client = new Client(30_000);
      try {
        await client.access({
          host,
          port,
          user,
          password,
          // Explicit FTPS (AUTH TLS). The certificate is always checked.
          secure: true,
          secureOptions: { servername: tlsServername || host, minVersion: 'TLSv1.2', ca },
        });
        await client.cd(remoteDir);
        this.#root = (await client.pwd()).replace(/\/+$/, '');
        this.#client = client;
        return;
      } catch (error) {
        client.close();
        // A refused login or a missing folder will not get better by trying again.
        if (error instanceof FTPError || attempt >= CONNECT_ATTEMPTS) {
          throw new Error(`Could not open ${remoteDir} on the FTP server: ${error.message}`, { cause: error });
        }
        await wait(retryDelayMs * attempt);
      }
    }
  }

  close() {
    this.#client?.close();
    this.#client = null;
  }

  async #run(operation) {
    for (let attempt = 1; ; attempt += 1) {
      try {
        if (!this.#client || this.#client.closed) {
          await this.connect();
        }
        return await operation(this.#client);
      } catch (error) {
        if (error instanceof FTPError || error.cause instanceof FTPError || attempt >= CONNECT_ATTEMPTS) {
          throw error;
        }
        this.close();
      }
    }
  }

  #absolute(path) {
    return `${this.#root}/${path}`;
  }

  /** What the FTP user finds in the website folder, to help find a wrong FTP_REMOTE_DIR. */
  async contents() {
    const items = await this.#run((client) => client.list(`${this.#root}/`));
    return items.map((item) => (item.isDirectory ? `${item.name}/` : item.name));
  }

  async makeFolder(path) {
    if (path === '.' || path === '' || this.#knownFolders.has(path)) {
      return;
    }
    const parent = path.slice(0, Math.max(0, path.lastIndexOf('/')));
    await this.makeFolder(parent);
    // An "already exists" reply is fine. A real problem shows up when a file is written.
    await this.#run((client) => client.sendIgnoringError(`MKD ${this.#absolute(path)}`));
    this.#knownFolders.add(path);
  }

  /** @returns {Promise<number | null>} The size in bytes, or null if there is no such file. */
  async size(path) {
    return this.#run(async (client) => {
      try {
        return await client.size(this.#absolute(path));
      } catch (error) {
        if (error instanceof FTPError && error.code === FILE_MISSING) {
          return null;
        }
        throw error;
      }
    });
  }

  /** @returns {Promise<Buffer | null>} The contents, or null if there is no such file. */
  async read(path) {
    if ((await this.size(path)) === null) {
      return null;
    }
    return this.#run(async (client) => {
      const chunks = [];
      const sink = new Writable({
        write(chunk, _encoding, done) {
          chunks.push(chunk);
          done();
        },
      });
      await client.downloadTo(sink, this.#absolute(path));
      return Buffer.concat(chunks);
    });
  }

  /** Writes a file and checks that all of it arrived. */
  async write(path, contents) {
    await this.makeFolder(path.slice(0, Math.max(0, path.lastIndexOf('/'))));
    await this.#run((client) => client.uploadFrom(Readable.from([contents]), this.#absolute(path)));

    const size = await this.size(path);
    if (size !== contents.length) {
      throw new Error(`${path} is incomplete on the server: ${size} of ${contents.length} bytes.`);
    }
  }

  /** Moves a file over another. On Linux servers visitors get either the old or the new file, never a part. */
  async replace(from, to) {
    await this.makeFolder(to.slice(0, Math.max(0, to.lastIndexOf('/'))));
    await this.#run(async (client) => {
      try {
        await client.rename(this.#absolute(from), this.#absolute(to));
      } catch (error) {
        if (!(error instanceof FTPError)) {
          throw error;
        }
        const exists = async (path) =>
          client.size(this.#absolute(path)).then(
            () => true,
            () => false
          );
        if (!(await exists(from))) {
          if (await exists(to)) {
            return; // The move worked before the connection was lost.
          }
          throw error;
        }
        if (!(await exists(to))) {
          throw error;
        }
        // Some servers refuse to rename over an existing file. Move that file aside,
        // and put it back if the new one is refused as well.
        const aside = `${this.#absolute(to)}.deploy-old`;
        await client.rename(this.#absolute(to), aside);
        try {
          await client.rename(this.#absolute(from), this.#absolute(to));
        } catch (refused) {
          await client.rename(aside, this.#absolute(to));
          throw refused;
        }
        await client.remove(aside, true);
      }
    });
  }

  async remove(path) {
    await this.#run((client) => client.remove(this.#absolute(path), true));
  }

  /** Removes files from the deployment area, then the folders they leave empty. Refuses anything else. */
  async removeWorkFiles(paths) {
    const folders = new Set();
    for (const path of paths) {
      if (!/^\.deploy\/(incoming|backups)\/./.test(path) || path.split('/').includes('..')) {
        throw new Error(`Refusing to remove ${path}: it is not in the deployment area.`);
      }
      await this.remove(path);
      const parts = path.split('/').slice(0, -1);
      for (let depth = parts.length; depth > 2; depth -= 1) {
        folders.add(parts.slice(0, depth).join('/'));
      }
    }
    const deepestFirst = [...folders].sort((a, b) => b.split('/').length - a.split('/').length);
    for (const folder of deepestFirst) {
      // The server refuses to remove a folder that still has files, which is what we want.
      await this.#run((client) => client.sendIgnoringError(`RMD ${this.#absolute(folder)}`));
      this.#knownFolders.delete(folder);
    }
  }
}
