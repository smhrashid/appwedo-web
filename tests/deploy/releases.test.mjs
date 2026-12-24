import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { deploy, readState, rollback } from '../../scripts/deploy/releases.mjs';
import { makeBuild, startHosting } from './hosting.mjs';

const checks = { attempts: 2, delayMs: 10 };
const log = () => {};
let hosting;
let store;

beforeEach(async () => {
  hosting = await startHosting();
  store = hosting.openStore();
});

afterEach(async () => {
  store.close();
  await hosting.stop();
});

const release = (version, extra) =>
  deploy({ store, siteUrl: hosting.siteUrl, files: makeBuild(version, extra), id: version, log, checks });

const asLive = (build) => Object.fromEntries([...build].map(([path, contents]) => [path, contents.toString()]));

describe('connection', () => {
  test('a wrong password is refused', async () => {
    await expect(hosting.openStore({ password: 'wrong' }).connect()).rejects.toThrow(/Could not open/);
  });

  test('a certificate for another name is refused', async () => {
    await expect(hosting.openStore({ tlsServername: 'other.example.test' }).connect()).rejects.toThrow(
      /does not match certificate/
    );
  });

  test('a certificate nobody trusts is refused', async () => {
    await expect(hosting.openStore({ ca: undefined }).connect()).rejects.toThrow(/self-signed certificate/);
  });
});

describe('deploy', () => {
  test('puts the first release on an empty site', async () => {
    await release('v1');
    expect(await hosting.liveFiles()).toEqual(asLive(makeBuild('v1')));
    expect(await readFile(join(hosting.web, '.deploy/.htaccess'), 'utf8')).toContain('Require all denied');
  });

  test('uploads only what changed, and keeps older assets for open tabs', async () => {
    await release('v1');
    expect((await release('v2')).changed).toBe(2);
    const live = await hosting.liveFiles();
    expect(live['index.html']).toContain('v2');
    expect(live).toHaveProperty('assets/index-v1.js');
  });

  test('repairs a file that was damaged on the server', async () => {
    await release('v1');
    await hosting.put('asset/img/logo.png', '');
    await release('v2');
    expect((await hosting.liveFiles())['asset/img/logo.png']).toBe('logo');
  });

  test('leaves files it does not own alone, and keeps the PHP version set in cPanel', async () => {
    const block = '# php -- BEGIN cPanel-generated handler, do not edit\nAddHandler x\n# php -- END cPanel-generated handler, do not edit';
    await hosting.put('.htaccess', `# old rules\n${block}\n`);
    await hosting.put('.well-known/proof.txt', 'keep');
    await release('v1');
    await release('v2');
    const live = await hosting.liveFiles();
    expect(live['.htaccess']).toBe(`# rules\n\n${block}\n`);
    expect(live['.well-known/proof.txt']).toBe('keep');
  });

  test('stops before changing anything if the folder is not the website', async () => {
    store = hosting.openStore({ remoteDir: '/' });
    await expect(release('v1')).rejects.toThrow(/not the folder behind/);
    expect(await hosting.liveFiles()).toEqual({});
  });

  test('a failed upload does not touch the live site', async () => {
    await release('v1');
    const before = await hosting.liveFiles();
    await hosting.failOn('STOR', 'incoming/index.html');
    await expect(release('v2')).rejects.toThrow(/live site was not changed/);
    expect(await hosting.liveFiles()).toEqual(before);
  });

  test('a failure while going live never breaks the page, and can be undone later', async () => {
    await release('v1');
    const before = await hosting.liveFiles();
    // The script of v2 is already in place when the page is refused.
    await hosting.failOn('RNFR', 'incoming/index.html');
    await expect(release('v2')).rejects.toThrow(/could not be undone/);
    // Even while the server refuses every move, visitors still get the complete old page.
    expect((await hosting.liveFiles())['index.html']).toBe(before['index.html']);

    await hosting.stopFailing();
    await rollback({ store, log });
    expect(await hosting.liveFiles()).toEqual(before);
  });

  test('one refused move is enough to restore the previous release', async () => {
    await release('v1', { 'asset/a.txt': 'one' });
    const before = await hosting.liveFiles();
    await hosting.failOn('RNFR', 'incoming/assets/index-v2.js', 'once');
    await expect(release('v2', { 'asset/a.txt': 'two' })).rejects.toThrow(/previous version was restored/);
    expect(await hosting.liveFiles()).toEqual(before);
  });

  test('a release that does not work on the live site is undone', async () => {
    await release('v1');
    const before = await hosting.liveFiles();
    hosting.formWorks = false;
    await expect(release('v2')).rejects.toThrow(/previous version was restored.*contact form/);
    expect(await hosting.liveFiles()).toEqual(before);
    expect((await readState(store)).current.id).toBe('v1');
  });

  test('a lost connection is reopened and the release completes', async () => {
    await release('v1');
    await hosting.failOn('RNTO', 'assets/index-v2.js', 'drop');
    await release('v2');
    expect((await hosting.liveFiles())['index.html']).toContain('v2');
  });

  test('a release that was cut off is undone by the next one', async () => {
    await release('v1');
    await release('v2');
    // As if the runner had been stopped just before the end of v2.
    const statePath = join(hosting.web, '.deploy/state.json');
    const state = JSON.parse(await readFile(statePath, 'utf8'));
    await hosting.put('.deploy/state.json', JSON.stringify({ ...state, current: state.history[1].previous, pending: 'v2' }));
    await release('v3');
    const after = await readState(store);
    expect(after.history.map(({ id }) => id)).toEqual(['v1', 'v3']);
    expect(after.pending).toBeNull();
    expect((await hosting.liveFiles())['index.html']).toContain('v3');
  });

  test('keeps five releases and removes files only older ones used', async () => {
    for (const version of ['v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7']) {
      await release(version);
    }
    expect((await readState(store)).history.map(({ id }) => id)).toEqual(['v3', 'v4', 'v5', 'v6', 'v7']);
    const live = await hosting.liveFiles();
    expect(live).not.toHaveProperty('assets/index-v1.js');
    expect(live).toHaveProperty('assets/index-v2.js');
    expect(existsSync(join(hosting.web, '.deploy/backups/v2'))).toBe(false);
    await rollback({ store, to: 'v3', log });
    expect((await hosting.liveFiles())['index.html']).toContain('v2');
  });
});

describe('rollback', () => {
  test('goes back one release at a time, to what was there before the first', async () => {
    await hosting.put('index.html', 'old site');
    await release('v1');
    await release('v2');
    expect((await rollback({ store, log })).live).toBe('v1');
    expect(await hosting.liveFiles()).toEqual(asLive(makeBuild('v1')));
    expect((await rollback({ store, log })).live).toBeNull();
    expect(await hosting.liveFiles()).toEqual({ 'index.html': 'old site' });
    await expect(rollback({ store, log })).rejects.toThrow(/no earlier version/);
  });

  test('an unknown release changes nothing', async () => {
    await release('v1');
    await expect(rollback({ store, to: 'v9', log })).rejects.toThrow(/not on the server/);
    expect((await hosting.liveFiles())['index.html']).toContain('v1');
  });
});
