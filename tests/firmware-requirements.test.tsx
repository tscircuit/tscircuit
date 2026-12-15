import React from "react"
import { expect, test } from "bun:test"
import { Circuit } from "../dist"

test("the public library checks existing decoupling intent and omitted parts", async () => {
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
            shouldHaveDecouplingCapacitor: true,
          },
          VSS: { requiresGround: true },
        }}
      />
      <capacitor
        name="C_REF"
        doNotPlace
        capacitance="1uF"
        connections={{ pin1: "U1.VREF", pin2: "U1.VSS" }}
      />
    </board>,
  )
  await circuit.renderUntilSettled()
  expect(
    circuit
      .getCircuitJson()
      .find(
        (element) =>
          element.type === "source_component" && element.name === "C_REF",
      ),
  ).toMatchObject({ do_not_place: true })
  expect(
    circuit
      .getCircuitJson()
      .filter(
        (element) => element.type === "source_firmware_compatibility_warning",
      ),
  ).toMatchObject([{ rule: "required_capacitor_missing" }])
})
