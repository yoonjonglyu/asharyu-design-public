# Release procedure and evidence

## FREE component release candidate: Web and React 1.1.0

This additive release keeps token 2.1.3 unchanged and adds CommandPalette, DataTable, TreeView, NotificationList, MultiSelect, DataChart and DataHeatmap to the existing free Web and React APIs. The Web component specs remain the source of behavior; React adapters expose host-controlled events. Seven documentation routes and Storybook examples, primitive tests and Edge/Chromium consumer checks accompany the new APIs. The two existing free registry blocks retain their original dependency metadata. The paid code and checkout are not included. Release publication and deployment are recorded only after registry and CI verification.

## Published FREE patch release: 2026-12-26

The public release source [c542a61](https://github.com/yoonjonglyu/asharyu-design-public/tree/c542a61b67003ba927bc8fa7c8f4a612d6a42554) passed [both React CI jobs](https://github.com/yoonjonglyu/asharyu-design-public/actions/runs/51902244186). All three npm latest dist-tags and registry integrities matched the exact reviewed archives. The docs app stays private on npm; only two free blocks are distributed as static registry items.

| Package | Public version | Dependency |
| --- | --- | --- |
| [asharyu-design-token](https://www.npmjs.com/package/asharyu-design-token/v/2.1.3) | 2.1.3 | normalize.css |
| [asharyu-design-web](https://www.npmjs.com/package/asharyu-design-web/v/1.0.1) | 1.0.1 | token 2.1.3 |
| [asharyu-design-react](https://www.npmjs.com/package/asharyu-design-react/v/1.0.1) | 1.0.1 | Web 1.0.1, token 2.1.3; React/DOM 18 or 19 peers |

The token root JavaScript, CSS, declarations and serialized data remain compatible with 2.1.2. Canonical manifest and semantic agent references are additive; Figma elevation and semantic output are corrected. Web and React archive contents differ from 1.0.0 only in README and metadata. Four independent packaging runs were byte-identical. CI also compiled and rendered both free blocks with React 18 and 19. Fresh installs from npm using both React 18.3.1 and 19.3.1 also passed ESM, CommonJS, SSR, NodeNext/Bundler TypeScript, browser input/CSS, 27 React and 27 Web examples, 27 specifications, three quick-start imports, and the two free blocks.

## Published release: 2026-12-25

The source repository is public. The exact package release source is [597bb4b](https://github.com/yoonjonglyu/asharyu-design-public/tree/597bb4b41caaf681dffb676b4a756798f3b4f095); both matrix jobs passed [GitHub Actions](https://github.com/yoonjonglyu/asharyu-design-public/actions/runs/51733813834). Registry dist-tags and integrity values were verified against the approved archives:

| Package | Public version | Dependency |
| --- | --- | --- |
| [asharyu-design-token](https://www.npmjs.com/package/asharyu-design-token/v/2.1.2) | 2.1.2 | normalize.css |
| [asharyu-design-web](https://www.npmjs.com/package/asharyu-design-web/v/1.0.0) | 1.0.0 | asharyu-design-token 2.1.2 |
| [asharyu-design-react](https://www.npmjs.com/package/asharyu-design-react/v/1.0.0) | 1.0.0 | Web 1.0.0, token 2.1.2; React/DOM 18 or 19 peers |

Fresh `--registry-packages` consumers using React 18.3.1 and 19.3.1 installed the exact released versions from npm and passed ESM, CommonJS, SSR, TypeScript NodeNext/Bundler and browser input/CSS checks. The token's CSS, JSON, declarations and exported data also matched 2.1.1 (line endings normalized only for declarations). No package contents, prior package versions, or hosting settings are changed by this documentation update.

## Repeat the checks

Use Node 22.17.1, pnpm 10.34.10 and Python 3.9 or later from the workspace root. Use pnpm.cmd on Windows. Set `STORYBOOK_DISABLE_TELEMETRY=1` and, for installed Edge, `ASHARYU_BROWSER_CHANNEL=msedge`. Otherwise provide the Playwright Chromium browser. Run builds in sequence. The local install used a populated store with the additional flags `--offline --package-import-method=copy`.

```sh
pnpm --version
pnpm install --frozen-lockfile --ignore-scripts
pnpm -r why lerna
pnpm -r why tar
pnpm run build:docs
pnpm --filter asharyu-design-token test
node packages/design-token/syncSkill.js --check
pnpm run type-check:components
pnpm --filter asharyu-design-docs exec tsc --noEmit
pnpm --filter asharyu-design-docs test
pnpm --filter asharyu-design-web test:primitives
pnpm --filter asharyu-design-web test:browser
pnpm --filter asharyu-design-react test:consumer
pnpm run test:docs-primitives
pnpm run test:docs --screenshots
pnpm --filter asharyu-design-web build-storybook --disable-telemetry
pnpm --filter asharyu-design-web exec vitest run --maxWorkers=1 --no-file-parallelism
pnpm run test:consumer --browser --react=18 --local-token --baseline-token=2.1.2
pnpm run test:consumer --browser --react=19 --local-token --baseline-token=2.1.2
pnpm run test:docs-samples --local-packages --react=18
pnpm run test:docs-samples --local-packages --react=19
python scripts/verify-archives.py <consumer-18-directory> <consumer-19-directory>
python scripts/scan-history.py
git diff --check
git status --short --branch
```

Use the temporary directories printed by the two consumer commands as the archive checker arguments. Each run uses pnpm pack for Web and React, then npm with strict peers, no lifecycle scripts and no audit submission. Before token publication, `--local-token` packs the exact token candidate and `--baseline-token=2.1.2` installs the previous public token under an isolated alias for API comparison. After publication, `--registry-packages` installs all three exact registry versions instead of local packs. React and React DOM remain peers at `^18.0.0 || ^19.0.0`. Compare generated token CSS, Figma JSON files, root declarations, JS export names and serializable data with the installed registry package. Root declarations are compared with only platform-native CRLF/LF normalized; CSS and JSON remain byte-exact. Browser checks cover both resting and hover button contrast in light and dark themes. Function implementation equivalence is outside this comparison.

## Dependency review

The pnpm workspace no longer requires Lerna or its tar dependency. There is no tar override or advisory exclusion. To repeat the broad check, download the public [OSV npm database](https://storage.googleapis.com/osv-vulnerabilities/npm/all.zip) separately and run `python scripts/check-advisories.py <downloaded-zip>` locally after installing dependencies. It reads the root lockfile's package versions and compares listed versions and OSV ranges locally. It reports matches or unclassified ranges with a nonzero exit. No repository, dependency list or lockfile is submitted.

The 2026-12-24 database (SHA-256 `c71baf8b7ec6be20922ab091747a6e6460feaba1023767bc69f88745a4a438cb`) originally matched 101 advisory/version pairs across 80 IDs and 26 package names. After the targeted changes below, the same database matched 81 advisory/version pairs (61 unique IDs, 19 names; 47 high, 29 moderate, 4 low and 1 critical pair) in 1,147 locked versions; zero unclassified ranges. The current frozen lockfile is the review boundary. This is a version screen, not proof of exploitability or absence of vulnerability.

### Targeted remediation

- Docs use declarative `BrowserRouter`, `useRoutes`, static navigation targets and client-side rendering. Router 6.30.6 was susceptible to path matching ReDoS even without SSR or data loaders. Router 7.18.8 supersedes the fixed 7.18.3 release, removing GHSA-337j-9hxr-rhxg, GHSA-7m2v-44vx-v55w, GHSA-wrjc-x8rr-h8h6 and GHSA-x8j4-g9rr-8j87 from the lockfile screen. React peer support is unchanged.
- The docs CSS loader is now 7.1.5 (webpack 5, Node 18.12+). Preserve default CSS Module exports with `namedExport: false`. This removes PostCSS 7 and leaves 8.5.35, avoiding prior source-map file-read findings GHSA-6g55-p6wh-862q and GHSA-r28c-9q8g-f849. Docs production builds disable source maps. The build invokes the actual workspace webpack JS entry using Node instead of a nested Windows command shim, avoiding an observed pnpm `MODULE_NOT_FOUND` while preserving the production environment and webpack arguments.
- Narrow, semver-compatible lock overrides in `pnpm-workspace.yaml` replace only vulnerable `cross-spawn@7.0.6`, `proxy-addr@2.0.7`, `shell-quote@1.8.4`, `ws@7.5.11` and `ws@8.21.0`, with fixes respectively 7.1.1, 2.0.8, 1.11.0, 7.5.14 and 8.23.0. These are temporary until upstream dependency resolutions select patched releases; they are not advisory exclusions. Review on future upgrades.

### Residual risk boundaries

- Follow the lockfile importers' `dependencies` and transitive `snapshots` (including optional dependencies, then workspace links separately). The token package has one external runtime dependency (`normalize.css`); Web and React have only workspace runtime links plus React peers. The docs app has 70 external resolved runtime nodes. No remaining matched package version occurs in these runtime graphs. The bundled isa-util helper is also outside the matched set. This does not certify generated sites or all dependency code.
- `websocket-driver@0.7.5` is a critical and high severity dev-server dependency via `sockjs` and `faye-websocket`. The stock `sockjs` range is `^0.7.4`; forcing incompatible 0.8.x would bypass dependency compatibility. Keep dev servers on localhost (webpack config and Storybook script), never expose them to the Internet, and deploy static built files only. Upgrade the dev-server stack when upstream supports a compatible fixed driver; do not host its live endpoint.
- Other server/network findings (body parser, compression, HTTP proxy, redirect handling, editor integration, URL/schema validation) are development/build tooling, not a request-handling service shipped by this project. The docs app has no proxy backend or SSR server. Keep development builds local, do not pass secrets or private network URLs into third-party tooling, and do not host Storybook dev or webpack dev server.
- Build-time parser/DoS findings (brace expansion, glob/minimatch, YAML, Browserslist, HTML/CSS selectors, source maps, semver and similar helpers) are confined to tooling with repository-controlled inputs. Public pull requests can still intentionally consume runner resources or execute arbitrary project code. CI uses GitHub-hosted Ubuntu, no `pull_request_target`, no deployment or registry credentials, read-only repository contents, no persisted checkout credential, and install scripts disabled. Never run arbitrary forks on a trusted self-hosted runner or attach release secrets to this test workflow. Treat resource exhaustion as a residual availability risk; review dependency updates before changing CI exposure.

No claim of a clean zero-advisory lockfile is made. Keep the final advisory results, re-run the local screen on dependency changes, and revisit the above dispositions before public hosting, credentialed builds or publishing. Do not publish while rights, ownership, artifacts or serious reachable risks are unresolved.

## Package names and migration

The first unscoped releases were `asharyu-design-web@1.0.0` and `asharyu-design-react@1.0.0`; both targeted the public npm registry. This does not rename or remove the older scoped Web package in GitHub Packages. Consumers migrating to the new npm series must install the new package names and update JS/CSS imports. `asharyu-design-token@2.1.2` updates public repository metadata and skill recipes without changing the token API; docs remain private. The GitHub owner and source repository URL are not part of the npm name change.

## Authorization gates

- Review [source provenance and notices](THIRD_PARTY.md), final staged content, credentials, contributor and branding authority. Pattern scans can miss secrets. Verify the intended destination, access, visibility, identity, CI permissions and provenance separately. Local tests alone are not evidence of a remote CI run. Verify the exact source commit in CI before changing visibility; do not infer package publication or site hosting from source publication.
- Review the exact archives and hashes in the release environment. Verify npm scope, registry, versions, access, dist-tags and provenance. Require separate approval for source publication, package publication and hosting.
- After CI passes on the exact public 1.1.0 commit, confirm the existing token 2.1.3 registry integrity (do not republish unchanged token). Publish the reviewed Web 1.1.0 archive, verify its integrity and latest dist-tag, then publish React 1.1.0 and verify its exact Web 1.1.0/token 2.1.3 dependencies. Repeat both React versions with `test:consumer --registry-packages --browser` and `test:docs-samples` without the local flags. Deploy only the verified public documentation and Storybook artifacts; do not deploy paid or checkout source.

### Token 2.1.3 manifest and parity

The token manifest adds a JSON subpath export without changing existing root JavaScript/types or CSS. Legacy comparison preserves exact CSS/JS/types and all existing Figma values/types except intentionally corrected global elevation colors/order (now derived from the same source as CSS). Explicit light/dark elevation and formerly omitted semantic Variables are additive. The packed candidate comparisons include exact manifest and Figma JSON bytes. Use `--local-token` until a new registry version is published; repeat `--registry-packages` only once actual package versions and lock/dependencies are aligned. Live Figma drift is outside CI: independently normalized variable snapshots can be checked offline using `node packages/design-token/checkFigma.js ./snapshot.json`.
