import { $ } from "bun"
import { mkdtemp, readdir, rm, stat } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"

const repoRoot = join(import.meta.dir, "..")
const tempRoot = await mkdtemp(join(tmpdir(), "tscircuit-smoke-init-"))
const packDir = join(tempRoot, "pack")
const projectDir = join(tempRoot, "project")

async function findNonEmptyCircuitJson(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true })
  const matches: string[] = []
  for (const entry of entries) {
    const fullPath = join(dir, entry.name)
    if (entry.isDirectory()) {
      matches.push(...(await findNonEmptyCircuitJson(fullPath)))
    } else if (entry.name === "circuit.json") {
      const info = await stat(fullPath)
      if (info.size > 0) matches.push(fullPath)
    }
  }
  return matches
}

try {
  await $`mkdir -p ${packDir} ${projectDir}`

  $.cwd(repoRoot)
  await $`bun pm pack --destination ${packDir}`

  const tarballs = (await readdir(packDir)).filter((f) => f.endsWith(".tgz"))
  if (tarballs.length !== 1) {
    throw new Error(`Expected 1 tarball in ${packDir}, found ${tarballs.length}`)
  }

  await $`npm i -g ${join(packDir, tarballs[0])}`

  $.cwd(projectDir)
  await $`tsci --help`
  await $`tsci init -y`
  await $`tsci build index.circuit.tsx`

  const outputs = await findNonEmptyCircuitJson(join(projectDir, "dist"))
  if (outputs.length === 0) {
    throw new Error("No non-empty circuit.json output found under dist/")
  }

  console.log("Smoke test completed successfully:", outputs)
} finally {
  await rm(tempRoot, { recursive: true, force: true })
}
