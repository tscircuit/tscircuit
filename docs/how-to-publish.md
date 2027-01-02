# How to Publish

If your project was initialized with `tsci init` (or developed with `tsci dev`), publish it to the [tscircuit registry](https://tscircuit.com) with the `tsci` CLI:

```bash
tsci login
tsci push
```

`tsci login` signs you in with GitHub (first time only). The first `tsci push` prompts you to create the package and pick its visibility; after that, `tsci push` publishes your changes.

For the full walkthrough, see the [Pushing to the tscircuit Registry](https://docs.tscircuit.com/intro/quickstart-cli#pushing-to-the-tscircuit-registry) section of the CLI quickstart.
