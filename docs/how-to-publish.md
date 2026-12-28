# How to Publish

Packages are published to the tscircuit registry with `tsci push`. You need a
package that was created with `tsci init` (or any project with a
`tscircuit.config.json`), and you need to be signed in to the registry.

```sh
tsci auth login
tsci push
```

`tsci push` uploads the package and builds it in the cloud, so you don't need a
local build step. Useful flags:

- `tsci push --include-dist` uses your local `dist` directory as the build
  instead of building in the cloud.
- `tsci push --version-tag beta` publishes a non-`latest` version under that
  tag.
- `tsci push --no-compress` uploads project files individually instead of one
  compressed archive.

The registry only lets you create packages under your own GitHub username, so
name your package `@username/my-package`.

The maintained, up-to-date guide lives at
[docs.tscircuit.com](https://docs.tscircuit.com/).
