import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import { RemoteStore } from '../../scripts/deploy/remote-store.mjs';

const SERVER = fileURLToPath(new URL('./ftps_server.py', import.meta.url));
const PYTHON = process.env.PYTHON || 'python3';

/** Starts a stand-in for the hosting: an FTPS server and a website that share one folder. */
export async function startHosting() {
  const base = await mkdtemp(join(tmpdir(), 'appwedo-deploy-'));
  const work = join(base, 'work');
  const web = join(base, 'root', 'public_html');
  await mkdir(work, { recursive: true });
  await mkdir(web, { recursive: true });

  const ftp = spawn(PYTHON, [SERVER, join(base, 'root'), work], { stdio: ['ignore', 'pipe', 'pipe'] });
  let problems = '';
  ftp.stderr.on('data', (chunk) => (problems += chunk));
  const started = await Promise.race([
    once(createInterface({ input: ftp.stdout }), 'line'),
    once(ftp, 'error').then(([error]) => Promise.reject(error)),
    once(ftp, 'exit').then(() => Promise.reject(new Error(`The test FTP server stopped:\n${problems}`))),
  ]);
  const ftpPort = Number(started[0]);
  const ca = await readFile(join(work, 'ca.pem'), 'utf8');

  const hosting = { web, formWorks: true };

  // Does what public/.htaccess does. The real rules are tested against Apache in tests/server.
  const site = createServer(async (request, response) => {
    const path = new URL(request.url, 'http://site').pathname.slice(1);
    if (path === 'api/csrf') {
      const works = hosting.formWorks && existsSync(join(web, 'api/index.php'));
      response.writeHead(works ? 200 : 500);
      response.end(works ? JSON.stringify({ csrf_token: 'a'.repeat(64) }) : '');
      return;
    }
    const isAsset = /^assets?\//.test(path);
    const contents = await readFile(join(web, isAsset ? path : 'index.html')).catch(() => null);
    response.writeHead(contents ? 200 : 404);
    response.end(contents);
  });
  site.listen(0, '127.0.0.1');
  await once(site, 'listening');

  hosting.siteUrl = `http://127.0.0.1:${site.address().port}/`;
  hosting.openStore = (overrides = {}) =>
    new RemoteStore({
      host: '127.0.0.1',
      port: ftpPort,
      user: 'deployer',
      password: 'correct-password',
      remoteDir: '/public_html',
      tlsServername: 'hosting.example.test',
      ca,
      retryDelayMs: 10,
      ...overrides,
    });
  hosting.failOn = (command, text, action = 'refuse') => writeFile(join(work, 'fault'), `${command} ${text} ${action}`);
  hosting.stopFailing = () => rm(join(work, 'fault'), { force: true });
  hosting.put = async (path, contents) => {
    await mkdir(dirname(join(web, path)), { recursive: true });
    await writeFile(join(web, path), contents);
  };
  hosting.liveFiles = async () => {
    const files = {};
    for (const entry of await readdir(web, { recursive: true, withFileTypes: true })) {
      const path = join(entry.parentPath, entry.name).slice(web.length + 1).replaceAll('\\', '/');
      if (entry.isFile() && !path.startsWith('.deploy/')) {
        files[path] = await readFile(join(web, path), 'utf8');
      }
    }
    return files;
  };
  hosting.stop = async () => {
    site.close();
    site.closeAllConnections();
    const stopped = once(ftp, 'exit');
    ftp.kill();
    await stopped;
    await rm(base, { recursive: true, force: true });
  };
  return hosting;
}

/** A small build with the same shape as the real one. */
export function makeBuild(version, extra = {}) {
  return new Map(
    Object.entries({
      'index.html': `<script src="/assets/index-${version}.js"></script><p>${version}</p>`,
      '.htaccess': '# rules\n',
      'api/index.php': '<?php // form',
      'api/config.php': '<?php return [];',
      'asset/img/logo.png': 'logo',
      [`assets/index-${version}.js`]: `console.log("${version}")`,
      ...extra,
    }).map(([path, contents]) => [path, Buffer.from(contents)])
  );
}
