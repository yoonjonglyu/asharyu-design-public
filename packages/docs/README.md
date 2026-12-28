# Asharyu Design Documentation

Source of the official [Asharyu documentation](https://docs.ryuislabs.com/), including the design philosophy, token catalogue, live component playgrounds and AI agent integration.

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
pnpm run test:free-gallery
pnpm run test:docs-samples --local-packages --react=18
pnpm run test:docs-samples --local-packages --react=19
pnpm --filter asharyu-design-web build-storybook --disable-telemetry
```

The browser check verifies the rendered code tabs. The sample check packs the workspace candidates, validates and renders the [free blocks](../../README.md#free-ai-command), typechecks the copied React/spec/quick-start examples and runs all React and custom-element examples in a browser. After publication, omit `--local-packages` to install the exact registry versions. HTML examples target a bundler such as Vite, not a bare browser resolution of npm paths. Use one component stylesheet and the token stylesheet at app entry.

## Public galleries and material previews

The free catalog renders the two exact installable public registry blocks in four languages, seven material appearances, light and dark, and desktop/mobile canvases. The global material selector previews document-level semantic overrides; these preview styles are part of this documentation application, not a new npm package API. The AI Command route is a public coming-soon introduction only: no paid implementation, checkout or download is included. The free registry remains two items.

## Existing hosted documentation

The existing Vercel project is `asharyu-design-docs`. Public documentation uses the canonical [docs.ryuislabs.com](https://docs.ryuislabs.com/) domain and its [Storybook](https://docs.ryuislabs.com/storybook/) subpath. The [previous Chromatic build](https://6ab8fb6e60439097bb30e754-yzlzxhzexx.chromatic.com/) is retained as a historical snapshot, not the canonical link.

For deployment, build only this public repository and prepare sanitized static documentation plus the Web Storybook directory under `storybook/`. Preserve third-party notices; use the verified existing Vercel project, filesystem-first asset resolution, SPA fallback for documentation routes, and revalidation for unversioned Storybook assets. Stage with `vercel deploy --prebuilt --prod --skip-domain`, verify the documentation deep links and nested Storybook manager/iframe, then promote. Never upload the private Asharyu source, Pro block preview, source maps, secrets or environment files. No npm version bump is required for a documentation-only deployment.
The site retains its original MIT license.
