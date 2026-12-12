import { expect, test } from "bun:test"
import { simulation_ibis_model } from "circuit-json"
import { Circuit, simulation } from "../dist"

test("the shared schema accepts hosted IBIS assets rendered by core", async () => {
  const circuit = new Circuit()
  const url = "https://example.com/models/inverter.ibs"
  circuit.add(
    <board routingDisabled>
      <chip name="TX" footprint="soic4" pinLabels={{ pin1: "DQ" }} />
      <simulation.ibismodel
        componentRef=".TX"
        ibisModelUrl={url}
        ibisComponentName="CHIP"
        ibisPinNameToPortLabel={{ "1": "DQ" }}
      />
    </board>,
  )
  await circuit.renderUntilSettled()
  const model = circuit.getCircuitJson().find(
    (record) => record.type === "simulation_ibis_model",
  )
  expect(simulation_ibis_model.parse(model).ibis_model_asset.url).toBe(url)
})
