# Manual Installation

## Recommended: use the `tsci` CLI

The `tscircuit` package ships the `tsci` CLI. Install it globally:

```bash
npm install -g tscircuit
```

Then bootstrap a project (or run the same commands in an existing one):

```bash
tsci init
tsci dev
```

`tsci init` generates `package.json`, `tsconfig.json`, a `.npmrc` for the tscircuit registry, and an `index.tsx` entrypoint; `tsci dev` starts the development server.

If you need to install packages from the tscircuit registry in an existing project, add a `.npmrc` file:

```ini
@tsci:registry=https://registry.tscircuit.com/npm
```

See the [CLI quickstart](https://docs.tscircuit.com/intro/quickstart-cli) for the full, maintained setup guide.

## Advanced: Developing without `tsci dev`

You can directly install and use `@tscircuit/schematic-viewer` and `@tscircuit/pcb-viewer` to view
circuits in any React project.

```ts
import { Schematic } from "@tscircuit/schematic-viewer"

export default () => (
  <Schematic>
    <resistor resistance="10kohm" name="R1" />
  </Schematic>
)
```
