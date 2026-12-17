import { mkdir, writeFile, readFile } from 'fs/promises';
import { join } from 'node:path';

const src = join(import.meta.dirname, '../node_modules/@tscircuit/runframe/dist/standalone.min.js');
const destDir = join(import.meta.dirname, '../dist');
const dest = join(destDir, 'browser.min.js');

const content = await readFile(src, 'utf-8');

const workerPath = join(import.meta.dirname, '../dist/webworker.min.js');
const base64Worker = (await readFile(workerPath)).toString('base64');
// atob() returns one character per byte; a Blob would encode those characters
// as UTF-8 again, corrupting the worker's non-ASCII source. Hand the Blob the
// original bytes instead.
const workerBlobUrl = `URL.createObjectURL(new Blob([(() => { const binary = atob(\"${base64Worker}\"); const bytes = new Uint8Array(binary.length); for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i); return bytes; })()], { type: 'application/javascript' }))`;

// Replace the quoted placeholder (including the surrounding quotes) with the JS expression
const modifiedContent = content.replace(
  /"<--INJECT_TSCIRCUIT_EVAL_WEB_WORKER_BLOB_URL-->"/g,
  workerBlobUrl
);

if (modifiedContent === content) {
  throw new Error("Runframe standalone is missing the eval worker placeholder");
}

await mkdir(destDir, { recursive: true });
await writeFile(dest, modifiedContent);
