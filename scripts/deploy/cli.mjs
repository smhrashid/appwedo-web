import { appendFile } from 'node:fs/promises';
import { readBuild } from './build-files.mjs';
import { deploy, readState, rollback } from './releases.mjs';
import { RemoteStore } from './remote-store.mjs';
import { checkFolderBelongsToSite } from './site-check.mjs';

const USAGE = `Usage: node scripts/deploy/cli.mjs <command>

  check           test the login, the certificate and the folder, without a release
  deploy          put the build in dist/ live
  releases        list the releases on the server
  rollback [id]   undo the newest release, or everything back to and including release id

Settings come from environment variables. See docs/DEPLOYMENT.md.`;

function setting(name, fallback) {
  const value = process.env[name]?.trim() || fallback;
  if (!value) {
    throw new Error(`${name} is not set. See docs/DEPLOYMENT.md.`);
  }
  return value;
}

function log(message) {
  console.log(`${new Date().toISOString()}  ${message}`);
}

async function report(title, lines) {
  if (process.env.GITHUB_STEP_SUMMARY) {
    await appendFile(process.env.GITHUB_STEP_SUMMARY, `### ${title}\n\n${lines.map((line) => `- ${line}\n`).join('')}\n`);
  }
}

function newReleaseId() {
  const time = new Date().toISOString().replace(/\D/g, '').slice(0, 14);
  const commit = process.env.GITHUB_SHA?.slice(0, 7) ?? 'manual';
  return `${time}-${commit}`;
}

const COMMANDS = {
  async check(store, siteUrl) {
    log(`In the FTP folder now: ${(await store.contents()).join(', ') || 'nothing'}`);
    await checkFolderBelongsToSite(siteUrl, store);
    log(`Ready to deploy: the login works and the folder belongs to ${siteUrl}.`);
    await report('Connection check passed', [`The FTP folder belongs to ${siteUrl}`]);
  },

  async deploy(store, siteUrl) {
    const files = await readBuild(process.env.DEPLOY_SOURCE?.trim() || 'dist');
    const result = await deploy({
      store,
      siteUrl,
      files,
      id: newReleaseId(),
      commit: process.env.GITHUB_SHA ?? null,
      log,
    });
    await report(`${siteUrl} is up to date`, [`Release: ${result.id}`, `Files changed: ${result.changed}`]);
  },

  async releases(store) {
    const { current, history, pending } = await readState(store);
    const lines = history.map(({ id, deployedAt }) => `${id}  ${deployedAt}${id === current?.id ? '  (live)' : ''}`);
    if (pending) {
      lines.push(`Interrupted: ${pending}. The next deployment or rollback restores the site first.`);
    }
    (lines.length > 0 ? lines : ['No releases on the server yet.']).forEach((line) => console.log(line));
    await report('Releases on the server', lines.length > 0 ? lines : ['None yet']);
  },

  async rollback(store, siteUrl, id) {
    const { live } = await rollback({ store, to: id || null, log });
    const { status } = await fetch(siteUrl, { signal: AbortSignal.timeout(20_000) });
    if (status !== 200) {
      throw new Error(`The rollback finished, but ${siteUrl} answers with status ${status}.`);
    }
    await report(`${siteUrl} was rolled back`, [live ? `Live release: ${live}` : 'As it was before the first release']);
  },
};

const [command, argument] = process.argv.slice(2);
let store = null;

try {
  if (!Object.hasOwn(COMMANDS, command ?? '')) {
    throw new Error(USAGE);
  }
  store = new RemoteStore({
    host: setting('FTP_SERVER'),
    port: Number(setting('FTP_PORT', '21')),
    user: setting('FTP_USERNAME'),
    password: setting('FTP_PASSWORD'),
    remoteDir: setting('FTP_REMOTE_DIR'),
    tlsServername: process.env.FTP_TLS_SERVERNAME?.trim(),
  });
  const siteUrl = new URL(setting('SITE_URL')).href;
  await store.connect();
  log('Connected with an encrypted, verified connection.');
  await COMMANDS[command](store, siteUrl, argument?.trim());
} catch (error) {
  console.error(process.env.GITHUB_ACTIONS ? `::error::${error.message.replaceAll('\n', '%0A')}` : error.message);
  await report('Failed', [error.message]);
  process.exitCode = 1;
} finally {
  store?.close();
}
