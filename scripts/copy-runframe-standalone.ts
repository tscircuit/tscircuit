import { mkdir, writeFile, readFile } from 'fs/promises';
import { join } from 'node:path';

const src = join(import.meta.dirname, '../node_modules/@tscircuit/runframe/dist/standalone.min.js');
const destDir = join(import.meta.dirname, '../dist');
const dest = join(destDir, 'browser.min.js');

const content = await readFile(src, 'utf-8');

const workerPath = join(import.meta.dirname, '../dist/webworker.min.js');
const workerJs = await readFile(workerPath, 'utf-8');
const base64Worker = Buffer.from(workerJs).toString('base64');
// atob returns one character per byte, and Blob would encode that string as UTF-8 again, so pass it the bytes.
// A plain loop because Uint8Array.from with a map function is about 30x slower on a worker this large (26 MB).
const decodeWorker = `((s) => { const bytes = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) bytes[i] = s.charCodeAt(i); return bytes })(atob("${base64Worker}"))`;
const workerBlobUrl = `URL.createObjectURL(new Blob([${decodeWorker}], { type: 'application/javascript' }))`;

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
