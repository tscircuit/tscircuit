import { expect, test } from "bun:test"
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"

test("browser bundle injects the eval worker with its original UTF-8 bytes", async () => {
  const root = await mkdtemp(join(tmpdir(), "tscircuit-runframe-standalone-"))
  try {
    await mkdir(join(root, "scripts"), { recursive: true })
    await mkdir(join(root, "dist"), { recursive: true })
    await mkdir(join(root, "node_modules/@tscircuit/runframe/dist"), {
      recursive: true,
    })
    await writeFile(
      join(root, "scripts/copy-runframe-standalone.ts"),
      await readFile(
        new URL("../scripts/copy-runframe-standalone.ts", import.meta.url),
      ),
    )
    await writeFile(
      join(root, "node_modules/@tscircuit/runframe/dist/standalone.min.js"),
      'const workerUrl="<--INJECT_TSCIRCUIT_EVAL_WEB_WORKER_BLOB_URL-->";',
    )
    // Non-ASCII characters are present in the real eval worker's unit regexes.
    const worker = "const units=/^[pnu\u00b5\u03bc]?(?:ohms?|\u03a9)$/;/\u00b1/;"
    await writeFile(join(root, "dist/webworker.min.js"), worker)

    const run = Bun.spawnSync(
      [process.execPath, "scripts/copy-runframe-standalone.ts"],
      { cwd: root },
    )
    expect(run.exitCode, run.stderr.toString()).toBe(0)

    const bundle = await readFile(join(root, "dist/browser.min.js"), "utf8")
    const injected = bundle.match(/^const workerUrl=(.*);$/s)![1]
    let workerBlob: Blob | undefined
    const evaluate = new Function(
      "URL",
      "Blob",
      "atob",
      `return ${injected}`,
    ) as (url: unknown, blob: typeof Blob, atob: typeof globalThis.atob) => void
    evaluate(
      {
        createObjectURL: (blob: Blob) => {
          workerBlob = blob
          return "blob:worker"
        },
      },
      Blob,
      atob,
    )

    expect(await workerBlob!.text()).toBe(worker)
  } finally {
    await rm(root, { recursive: true, force: true })
  }
})
