# design-token-compiler

Compile nested color tokens into validated CSS custom properties.

**Developer preview · MIT**

Accept nested lowercase token names and six-digit hex colors. Flatten paths with hyphens and reject collisions before writing CSS.

Use Node 22 or newer. The test file doubles as a runnable example.

## Check locally

```sh
node --test test.mjs
```

See [next steps](ROADMAP.md) and [contribution guidance](CONTRIBUTING.md).
