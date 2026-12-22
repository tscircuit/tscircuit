import { expect, test } from "bun:test"
import { Circuit, datasheet as ds } from "../dist"

test("the public package renders a datasheet from TSX", async () => {
  const circuit = new Circuit()
  circuit.add(
    <ds.document part="GAIN2" title="Amplifier" revision="A" date="2026-12-21">
      <ds.p>Selectable gain</ds.p>
    </ds.document>,
  )
  await circuit.renderUntilSettled()

  const svg = await circuit.getSvg({ view: "datasheet" })
  expect(svg).toContain("GAIN2")
  expect(svg).toContain("Selectable gain")
})
