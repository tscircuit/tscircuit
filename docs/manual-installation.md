# Manual Installation

## Recommended: Use `tscircuit` and `tsci`

Install the `tscircuit` package globally to use the `tsci` CLI:

```bash
npm install -g tscircuit
tsci init
tsci dev
```

To add `tscircuit` to an existing project manually:

1. Install `tscircuit` (or `@tscircuit/core` if you only need the core library):
   ```bash
   npm install tscircuit
   ```
2. Add a `.npmrc` file if you need packages from the tscircuit registry:
   ```ini
   @tsci:registry=https://registry.tscircuit.com/npm
   ```
3. See the [CLI quickstart](https://docs.tscircuit.com/intro/quickstart-cli) for up-to-date setup and TypeScript configuration details.
