import { goLiveOrder, keepHostSettings, sha256 } from './build-files.mjs';
import { checkFolderBelongsToSite, checkRelease } from './site-check.mjs';

const STATE_FILE = '.deploy/state.json';
const INCOMING = '.deploy/incoming';
const BACKUPS = '.deploy/backups';
const RELEASES_TO_KEEP = 5;

// Works on Apache 2.4 and 2.2.
const DENY_VISITORS = Buffer.from(
  [
    '<IfModule mod_authz_core.c>',
    '  Require all denied',
    '</IfModule>',
    '<IfModule !mod_authz_core.c>',
    '  Order allow,deny',
    '  Deny from all',
    '</IfModule>',
    '',
  ].join('\n')
);

const backupPath = (id, path) => `${BACKUPS}/${id}/${path}`;

/**
 * The state file on the server records:
 *   current  the live release and a fingerprint of each of its files
 *   history  how to undo each kept release, oldest first
 *   pending  the release being put live, if one was interrupted
 */
export async function readState(store) {
  const contents = await store.read(STATE_FILE);
  if (contents === null) {
    return { current: null, history: [], pending: null };
  }
  try {
    const state = JSON.parse(contents.toString('utf8'));
    if (!Array.isArray(state.history)) {
      throw new Error('it has no history');
    }
    return state;
  } catch (error) {
    throw new Error(`${STATE_FILE} on the server is damaged (${error.message}). Nothing was changed.`, {
      cause: error,
    });
  }
}

async function writeState(store, state) {
  await store.write(`${STATE_FILE}.new`, Buffer.from(JSON.stringify(state)));
  await store.replace(`${STATE_FILE}.new`, STATE_FILE);
}

/** Undoes the newest release in the history. Can be repeated if it is interrupted. */
async function undoNewest(store, state, log) {
  const entry = state.history.at(-1);
  log(`Undoing release ${entry.id}: ${entry.replaced.length} files to restore, ${entry.created.length} to remove.`);
  await writeState(store, { ...state, pending: entry.id });

  for (const path of goLiveOrder(entry.replaced)) {
    const contents = await store.read(backupPath(entry.id, path));
    if (contents === null) {
      throw new Error(`The saved copy of ${path} is missing from the server.`);
    }
    await store.write(`${INCOMING}/${path}`, contents);
    await store.replace(`${INCOMING}/${path}`, path);
  }
  // The page goes first, so that it never points at files that are already gone.
  for (const path of goLiveOrder(entry.created).reverse()) {
    await store.remove(path);
  }

  const restored = { current: entry.previous, history: state.history.slice(0, -1), pending: null };
  await writeState(store, restored);
  await store.removeWorkFiles(entry.replaced.map((path) => backupPath(entry.id, path))).catch((error) => {
    log(`Old backup files were left on the server: ${error.message}`);
  });
  return restored;
}

async function finishInterrupted(store, state, log) {
  if (!state.pending) {
    return state;
  }
  log(`Release ${state.pending} was interrupted. Restoring the site before going on.`);
  return undoNewest(store, state, log);
}

async function removeOldReleases(store, state, log) {
  const kept = state.history.slice(-RELEASES_TO_KEEP);
  const dropped = state.history.slice(0, -RELEASES_TO_KEEP);
  if (dropped.length === 0) {
    return;
  }

  const needed = new Set(Object.keys(state.current.files));
  for (const entry of kept) {
    Object.keys(entry.previous?.files ?? {}).forEach((path) => needed.add(path));
  }

  // Shorten the history first: a leftover file does no harm, but a missing backup would.
  await writeState(store, { ...state, history: kept });
  const unused = new Set(dropped.flatMap((entry) => Object.keys(entry.previous?.files ?? {})));
  for (const path of unused) {
    if (!needed.has(path)) {
      await store.remove(path);
    }
  }
  await store.removeWorkFiles(
    dropped.flatMap((entry) => entry.replaced.map((path) => backupPath(entry.id, path)))
  );
  log(`Removed ${dropped.length} old release from the server.`);
}

/**
 * Puts a build live.
 *
 * Every file is uploaded and checked in a hidden folder first. Only then are the
 * files moved into place, page last. If a move or the check of the live site
 * fails, the previous release is put back.
 */
export async function deploy({ store, siteUrl, files, id, commit = null, log = console.log, checks = {} }) {
  await checkFolderBelongsToSite(siteUrl, store, checks);
  log('The FTP folder belongs to the website.');

  await store.write('.deploy/.htaccess', DENY_VISITORS);
  let state = await finishInterrupted(store, await readState(store), log);
  if (state.history.some((entry) => entry.id === id)) {
    throw new Error(`Release ${id} is already on the server.`);
  }

  const release = new Map(files);
  release.set('.htaccess', keepHostSettings(files.get('.htaccess'), await store.read('.htaccess')));
  const fingerprints = Object.fromEntries([...release].map(([path, contents]) => [path, sha256(contents)]));

  const changed = [];
  const replaced = [];
  for (const path of goLiveOrder(release.keys())) {
    const liveSize = await store.size(path);
    const isSame = state.current?.files[path] === fingerprints[path] && liveSize === release.get(path).length;
    if (!isSame) {
      changed.push(path);
      if (liveSize !== null) {
        replaced.push(path);
      }
    }
  }
  log(`${changed.length} of ${release.size} files changed.`);

  if (changed.length === 0) {
    await checkRelease(siteUrl, release, checks);
    log('The site already has this version, and it works.');
    return { id: state.current.id, changed: 0 };
  }

  try {
    for (const path of changed) {
      await store.write(`${INCOMING}/${path}`, release.get(path));
    }
    log('All files are uploaded and complete.');

    for (const path of replaced) {
      const contents = await store.read(path);
      await store.write(backupPath(id, path), contents);
    }
    log(`Saved ${replaced.length} live files for rollback.`);
  } catch (error) {
    throw new Error(`The upload failed, so the live site was not changed: ${error.message}`, { cause: error });
  }

  const created = changed.filter((path) => !replaced.includes(path));
  const deployedAt = new Date().toISOString();
  state = {
    current: state.current,
    history: [...state.history, { id, commit, deployedAt, previous: state.current, replaced, created }],
    pending: id,
  };
  await writeState(store, state);

  try {
    for (const path of changed) {
      await store.replace(`${INCOMING}/${path}`, path);
    }
    log('The new files are in place. Checking the live site.');
    await checkRelease(siteUrl, release, checks);
  } catch (error) {
    log(`Release ${id} failed: ${error.message}`);
    try {
      await undoNewest(store, state, log);
    } catch (undoError) {
      throw new Error(
        `Release ${id} failed (${error.message}) and could not be undone: ${undoError.message} ` +
          'Run the rollback again as soon as the server can be reached.',
        { cause: error }
      );
    }
    throw new Error(`Release ${id} failed and the previous version was restored: ${error.message}`, { cause: error });
  }

  state = { current: { id, commit, deployedAt, files: fingerprints }, history: state.history, pending: null };
  await writeState(store, state);

  // The release is live and works. A cleanup problem must not turn it into a failure.
  await removeOldReleases(store, state, log).catch((error) => log(`Cleanup was not finished: ${error.message}`));
  log(`Release ${id} is live.`);
  return { id, changed: changed.length };
}

/** Goes back to the version before the newest release, or before the release named in "to". */
export async function rollback({ store, to = null, log = console.log }) {
  let state = await readState(store);
  if (state.pending) {
    // The rollback itself was interrupted, or a deployment was. Either way the newest release goes first.
    const interrupted = state.pending;
    state = await finishInterrupted(store, state, log);
    if (!to || to === interrupted) {
      return { live: state.current?.id ?? null };
    }
  }
  if (state.history.length === 0) {
    throw new Error('There is no earlier version on the server to go back to.');
  }

  const target = to ?? state.history.at(-1).id;
  if (!state.history.some((entry) => entry.id === target)) {
    throw new Error(`Release ${target} is not on the server. Kept: ${state.history.map(({ id }) => id).join(', ')}`);
  }
  while (state.history.some((entry) => entry.id === target)) {
    state = await undoNewest(store, state, log);
  }
  log(state.current ? `Release ${state.current.id} is live again.` : 'The site is as it was before the first release.');
  return { live: state.current?.id ?? null };
}
