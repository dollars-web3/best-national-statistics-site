// Hand-in program for this best-site entry (Node 22, standard library only).
//
// What it does, in order:
//   1. Works out where the finished site has to go: the directory named by
//      MAKEFUN_OUTPUT_DIR, or /output when that variable is not set.
//   2. Copies the static site (app/) and the screenshot set (screenshots/)
//      from beside this file into that output directory.
//   3. Asks the vendored make.fun library for the dossier of the copied
//      tree and saves it as dossier.json, the summary the judge reads.
// vendor/makefun-frontend.ts stays untouched: the scorer expects the
// dossier bytes to be exactly what its own copy of that library writes.

import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// The entry directory is the folder this file lives in; resolving it from
// the module URL keeps the program correct no matter where it is run from.
const entryDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps, mirrored here so the pre-flight checks below can fail
// with a readable message instead of a refused dossier.
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function fail(message) {
  console.error(`main: ${message}`);
  process.exit(1);
}

// Copy a directory tree file by file (contents byte for byte), creating
// folders as needed, and report how many files and bytes moved.
function copyTree(from, to) {
  let files = 0;
  let bytes = 0;
  mkdirSync(to, { recursive: true });
  for (const name of readdirSync(from)) {
    const src = join(from, name);
    const dst = join(to, name);
    const info = statSync(src);
    if (info.isDirectory()) {
      const sub = copyTree(src, dst);
      files += sub.files;
      bytes += sub.bytes;
    } else if (info.isFile()) {
      writeFileSync(dst, readFileSync(src));
      files += 1;
      bytes += info.size;
    }
  }
  return { files, bytes };
}

// --- Pre-flight: the two inputs have to be there and inside the caps. ---

const appSource = join(entryDir, 'app');
if (!existsSync(appSource) || !statSync(appSource).isDirectory()) {
  fail(`no app/ directory beside main.ts (looked in ${entryDir})`);
}

const shotsSource = join(entryDir, 'screenshots');
const shotNames = existsSync(shotsSource)
  ? readdirSync(shotsSource).filter((name) => statSync(join(shotsSource, name)).isFile())
  : [];
if (shotNames.length > CAPS.screenshots.max) {
  fail(`${shotNames.length} screenshots, more than the ${CAPS.screenshots.max} allowed`);
}
for (const name of shotNames) {
  const size = statSync(join(shotsSource, name)).size;
  if (size > CAPS.screenshots.max_bytes) {
    fail(`screenshot ${name} is ${size} bytes, over the ${CAPS.screenshots.max_bytes} cap`);
  }
}

// --- Copy the site and the screenshots into the output directory. ---

mkdirSync(outputDir, { recursive: true });
const appResult = copyTree(appSource, join(outputDir, 'app'));
console.log(`main: copied app/ (${appResult.files} files, ${appResult.bytes} bytes)`);
if (appResult.files > CAPS.app_max_files || appResult.bytes > CAPS.app_max_bytes) {
  fail(`app/ is ${appResult.files} files / ${appResult.bytes} bytes, over the scorer's caps`);
}

mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(shotsSource)) {
  const shotResult = copyTree(shotsSource, join(outputDir, 'screenshots'));
  console.log(`main: copied screenshots/ (${shotResult.files} files, ${shotResult.bytes} bytes)`);
} else {
  console.log('main: no screenshots/ directory found; the dossier will list none');
}

// --- Write the dossier the judge reads, then prove what landed on disk. ---

const dossier = buildDossier(outputDir, CAPS);
const dossierPath = join(outputDir, 'dossier.json');
writeFileSync(dossierPath, dossier);

// Read the file back and parse it: a dossier that is not valid JSON, or
// whose bytes on disk differ from what buildDossier returned, means the
// hand-in is broken and the run should say so loudly rather than pass.
// (buildDossier returns raw bytes, so the comparison is byte for byte.)
const onDisk = readFileSync(dossierPath);
const expected = Buffer.from(dossier);
if (!onDisk.equals(expected)) {
  fail('dossier.json on disk does not match the bytes buildDossier produced');
}
let parsed;
try {
  parsed = JSON.parse(onDisk.toString('utf8'));
} catch {
  fail('dossier.json on disk is not valid JSON');
}
const shotCount = Array.isArray(parsed.screenshots) ? parsed.screenshots.length : 0;
console.log(`main: verified dossier.json (${onDisk.length} bytes, ${shotCount} screenshots) in ${outputDir}`);
