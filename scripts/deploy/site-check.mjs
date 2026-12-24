import { randomUUID } from 'node:crypto';
import { pageAssets, sha256 } from './build-files.mjs';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function get(siteUrl, path) {
  const url = new URL(path, siteUrl);
  // A new address each time, so that no cache can answer with the previous release.
  url.searchParams.set('deploy-check', randomUUID());
  const response = await fetch(url, {
    headers: { 'User-Agent': 'appwedo-deploy-check', 'Cache-Control': 'no-cache' },
    signal: AbortSignal.timeout(20_000),
  });
  return { status: response.status, body: Buffer.from(await response.arrayBuffer()) };
}

async function checkOnce(siteUrl, files) {
  const page = files.get('index.html');

  // The home page, and an inner page that depends on the .htaccess rules.
  for (const path of ['/', '/about']) {
    const { status, body } = await get(siteUrl, path);
    if (status !== 200 || !body.equals(page)) {
      throw new Error(`${path} does not show the new release (status ${status}).`);
    }
  }

  for (const path of pageAssets(page)) {
    const { status, body } = await get(siteUrl, `/${path}`);
    if (status !== 200 || sha256(body) !== sha256(files.get(path))) {
      throw new Error(`/${path} is not the file from this release (status ${status}).`);
    }
  }

  const form = await get(siteUrl, '/api/csrf');
  if (form.status !== 200 || !/"csrf_token":"[0-9a-f]{64}"/.test(form.body.toString())) {
    throw new Error(`The contact form service is not working (status ${form.status}).`);
  }

  const state = await get(siteUrl, '/.deploy/state.json');
  if (state.body.includes('"history"')) {
    throw new Error('The deployment records can be opened by visitors.');
  }
}

/** Checks that visitors get the new release, allowing the server a little time. */
export async function checkRelease(siteUrl, files, { attempts = 6, delayMs = 5000 } = {}) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await checkOnce(siteUrl, files);
    } catch (error) {
      if (attempt >= attempts) {
        throw error;
      }
      await wait(delayMs);
    }
  }
}

/** Proves that the FTP folder is the folder behind the website, before anything is changed. */
export async function checkFolderBelongsToSite(siteUrl, store, { attempts = 3, delayMs = 2000 } = {}) {
  const token = randomUUID();
  const path = `asset/deploy-check-${token}.txt`;
  await store.write(path, Buffer.from(token));
  try {
    for (let attempt = 1; ; attempt += 1) {
      const result = await get(siteUrl, `/${path}`).catch((error) => ({ status: error.message, body: '' }));
      if (result.status === 200 && result.body.toString() === token) {
        return;
      }
      if (attempt >= attempts) {
        throw new Error(
          `FTP_REMOTE_DIR is not the folder behind ${siteUrl} (status ${result.status}). Nothing was changed.`
        );
      }
      await wait(delayMs);
    }
  } finally {
    await store.remove(path);
  }
}
