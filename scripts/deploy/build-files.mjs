import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';

const REQUIRED_FILES = ['index.html', '.htaccess', 'api/index.php', 'api/config.php'];
const HOST_BLOCK = /^# php -- BEGIN cPanel-generated handler.*?^# php -- END cPanel-generated handler[^\n]*$/ms;

export const sha256 = (contents) => createHash('sha256').update(contents).digest('hex');

/** @returns {Promise<Map<string, Buffer>>} Every file in the build, by its path on the site. */
export async function readBuild(folder) {
  const entries = await readdir(folder, { recursive: true, withFileTypes: true }).catch((error) => {
    throw new Error(`There is no build in ${folder}. Run "npm run build" first.`, { cause: error });
  });

  const files = new Map();
  for (const entry of entries) {
    if (entry.isFile()) {
      const fullPath = join(entry.parentPath, entry.name);
      files.set(relative(folder, fullPath).split(sep).join('/'), await readFile(fullPath));
    }
  }

  checkBuild(files);
  return files;
}

/** The addresses of the built script and style files that index.html loads. */
export function pageAssets(html) {
  return [...String(html).matchAll(/(?:src|href)="\/(assets\/[^"]+)"/g)].map((match) => match[1]);
}

function checkBuild(files) {
  const missing = REQUIRED_FILES.filter((path) => !files.get(path)?.length);
  if (missing.length > 0) {
    throw new Error(`The build is not complete. Missing or empty: ${missing.join(', ')}`);
  }

  const assets = pageAssets(files.get('index.html'));
  const missingAssets = assets.filter((path) => !files.get(path)?.length);
  if (assets.length === 0 || missingAssets.length > 0) {
    throw new Error(`index.html does not match the build. Missing: ${missingAssets.join(', ') || 'its script'}`);
  }

  const unsafe = [...files.keys()].filter((path) => !/^[\w.-]+(\/[\w.-]+)*$/.test(path) || path.startsWith('.deploy'));
  if (unsafe.length > 0) {
    throw new Error(`These file names cannot be deployed: ${unsafe.join(', ')}`);
  }
}

/** Keeps the block cPanel writes into .htaccess to choose the PHP version. */
export function keepHostSettings(ownHtaccess, liveHtaccess) {
  const block = liveHtaccess?.toString('utf8').match(HOST_BLOCK)?.[0];
  return block ? Buffer.from(`${ownHtaccess.toString('utf8').trimEnd()}\n\n${block}\n`) : ownHtaccess;
}

/** Order for going live: supporting files first, then the page that uses them. */
export function goLiveOrder(paths) {
  const rank = (path) => {
    if (path === '.htaccess') return 3;
    if (path === 'index.html') return 2;
    return path.startsWith('api/') ? 1 : 0;
  };
  return [...paths].sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
}
