import { expect, test } from "bun:test"
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"

test("copy-core-versions updates dependencies without mutating preceding peerDependencies", async () => {
  const root = await mkdtemp(join(tmpdir(), "tscircuit-peer-sync-"))
  try {
    await mkdir(join(root, "scripts"), { recursive: true })
    await mkdir(join(root, "node_modules/@tscircuit/core"), { recursive: true })
    await writeFile(
      join(root, "scripts/copy-core-versions.ts"),
      await readFile(
        new URL("../scripts/copy-core-versions.ts", import.meta.url),
      ),
    )
    await writeFile(
      join(root, "package.json"),
      JSON.stringify(
        {
          peerDependencies: {
            typescript: "^5.0.0",
            react: "^19.1.0",
          },
          dependencies: {
            react: "^19.1.0",
            "circuit-json": "^0.0.532",
          },
        },
        null,
        2,
      ),
    )
    await writeFile(
      join(root, "node_modules/@tscircuit/core/package.json"),
      JSON.stringify({
        dependencies: {
          react: "^19.2.0",
          "circuit-json": "^0.0.534",
        },
      }),
    )

    const result = Bun.spawnSync(
      [process.execPath, "scripts/copy-core-versions.ts"],
      { cwd: root },
    )
    expect(result.exitCode).toBe(0)

    const updated = JSON.parse(
      await readFile(join(root, "package.json"), "utf8"),
    )
    expect(updated.peerDependencies).toEqual({
      typescript: "^5.0.0",
      react: "^19.1.0",
    })
    expect(updated.dependencies).toEqual({
      react: "^19.2.0",
      "circuit-json": "^0.0.534",
    })
  } finally {
    await rm(root, { recursive: true, force: true })
  }
})
