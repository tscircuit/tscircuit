import React from "react"
import { expect, test } from "bun:test"
import { Circuit } from "../dist"

test("the published library retains firmware requirements and runs their checks", async () => {
  const circuit = new Circuit({
    platform: { pcbDisabled: true, partsEngineDisabled: true },
  })
  circuit.add(
    <board>
      <chip
        name="U1"
        pinLabels={{ pin1: "VREF", pin2: "VSS" }}
        pinAttributes={{
          VREF: {
            requiresDecouplingCapacitor: true,
            decouplingGroundPin: "VSS",
            minDecouplingCapacitance: "0.7uF",
          },
          VSS: { requiresGround: true },
        }}
      />
    </board>,
  )
  await circuit.renderUntilSettled()
  expect(
    circuit
      .getCircuitJson()
      .filter(
        (element) => element.type === "source_firmware_compatibility_warning",
      ),
  ).toMatchObject([{ rule: "required_capacitor_missing" }])
})
