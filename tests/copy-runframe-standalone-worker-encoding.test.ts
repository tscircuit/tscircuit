import { expect, test } from "bun:test"
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"

test("the eval worker embedded in browser.min.js keeps its non-ASCII characters", async () => {
  const root = await mkdtemp(join(tmpdir(), "tscircuit-runframe-standalone-"))
  try {
    const runframeDist = join(root, "node_modules/@tscircuit/runframe/dist")
    await mkdir(join(root, "scripts"), { recursive: true })
    await mkdir(join(root, "dist"), { recursive: true })
    await mkdir(runframeDist, { recursive: true })
    await writeFile(
      join(root, "scripts/copy-runframe-standalone.ts"),
      await readFile(
        new URL("../scripts/copy-runframe-standalone.ts", import.meta.url),
      ),
    )
    await writeFile(
      join(runframeDist, "standalone.min.js"),
      'globalThis.workerBlobUrl = "<--INJECT_TSCIRCUIT_EVAL_WEB_WORKER_BLOB_URL-->"',
    )
    const workerJs = "const unit = /^(?:ohms?|Ω)$/, tolerance = /±|µ|μ/ // 😀"
    await writeFile(join(root, "dist/webworker.min.js"), workerJs)

    const { exitCode } = Bun.spawnSync(
      [process.execPath, "scripts/copy-runframe-standalone.ts"],
      { cwd: root },
    )
    expect(exitCode).toBe(0)

    const browserJs = await readFile(join(root, "dist/browser.min.js"), "utf8")
    const scope: { workerBlobUrl?: string } = {}
    new Function("globalThis", browserJs)(scope)
    const servedWorker = await fetch(scope.workerBlobUrl!)
    expect(await servedWorker.text()).toBe(workerJs)
  } finally {
    await rm(root, { recursive: true, force: true })
  }
})
