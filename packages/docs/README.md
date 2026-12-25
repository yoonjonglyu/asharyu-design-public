# Asharyu Design Documentation

Source of the official [Asharyu documentation](https://asharyu.design/), including the design philosophy, token catalogue, live component playgrounds and AI agent integration.

This is an application, not an npm library. From the repository root:

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run build:docs
```

To edit locally after building the workspace dependencies:

```sh
pnpm --filter asharyu-design-docs dev
```

The Layout, home Header, and Overview sections are the visual references for the distributed Asharyu AI skill. Review light/dark modes and mobile/desktop layouts before changing the shared design contract.

## Verify the displayed usage samples

```sh
pnpm run test:docs
pnpm run test:docs-samples --react=18
pnpm run test:docs-samples --react=19
pnpm --filter asharyu-design-web build-storybook --disable-telemetry
```

The browser check verifies the rendered code tabs; the sample check installs the exact public npm versions, typechecks the copied React/spec/quick-start examples and runs all React and custom-element examples in a browser. HTML examples target a bundler such as Vite, not a bare browser resolution of npm paths. Use one component stylesheet and the token stylesheet at app entry.

## Existing hosted documentation

The existing Vercel project is `asharyu-design-docs` ([legacy public endpoint](https://asharyu-design-docs.vercel.app/)); its production SPA needs a rewrite to `index.html` and immutable cache headers only for hashed assets. The Storybook [existing Chromatic build](https://6ab8fb6e60439097bb30e754-yzlzxhzexx.chromatic.com/) is a separate, build-specific URL. Building source does not automatically update either site.

To refresh hosting, authenticate to the existing provider account, verify the project and plan, and deploy only the sanitized static `packages/docs/dist` output to the existing project; do not link or push the original private repository. Vercel authentication is required; verify the existing project before any production deployment. Chromatic needs an authorized project token/connection and returns a new build URL. Keep the prior public Storybook until the new build is verified. Review third-party notices before hosting; no domain, hosting plan or repository changes are required for the source update.

The site retains its original MIT license.
