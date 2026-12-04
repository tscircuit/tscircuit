import { expect, test } from "bun:test"
import { readFileSync } from "node:fs"
import { join } from "node:path"

test("README uses canonical tscircuit.com Discord redirect instead of expiring discord.gg invites", () => {
  const readmePath = join(import.meta.dir, "..", "README.md")
  const readme = readFileSync(readmePath, "utf8")

  expect(readme).not.toMatch(/https?:\/\/(?:www\.)?discord\.gg\/[A-Za-z0-9-]+/i)
  expect(readme).toContain("[tscircuit discord](https://tscircuit.com/join)")
})
