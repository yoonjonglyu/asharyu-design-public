# Source and third-party notices

## What this candidate includes

The project owner supplied the Asharyu implementation, documentation, examples and skill for this snapshot. [Apache 2.0](LICENSE) covers the workspace and the token, Web and React libraries. Each library retains its LICENSE. The [docs application](packages/docs/LICENSE) retains the MIT notice. Retain copyright and permission notices in redistributions. Git author fields and package metadata alone do not establish rights.

The three standalone SVGs in the docs public directory were drawn for this candidate with paths, circles and rectangles using color values from the token palette. The icon depicts a mountain and sun. The avatar examples use ridges and reeds. The Web Card story draws its own landscape inline. CSS provides the paper texture. No photo, social preview raster, font file, externally loaded reset, badge image or Storybook starter artwork is required. Font names select installed fonts with fallbacks. The skill bundles are generated from eight local text files and verified against them.

## Dependencies and generated output

| Material | Handling |
| --- | --- |
| isa-util 1.1.1 | Both library bundles include the class helper from the format entry. The build copies its upstream MIT license verbatim to `dist/isa-util.LICENSE.txt` in each archive. |
| React and React DOM | MIT dependencies of the docs app. External peers of the React library, with both 18 and 19 supported. |
| React Router DOM and React Router 7.18.8, Emotion | MIT docs dependencies. Preserve their upstream notices and those of their transitive dependencies when distributing the built site. |
| normalize.css 8.0.1 | MIT dependency of the token package. The visualizer uses local token CSS and does not load a remote copy. |
| Storybook, Vitest and Playwright | Storybook and Vitest declare MIT, Playwright declares Apache-2.0. Used for development and local validation. The Storybook, preview and Vitest configuration was written for this workspace. The 31 suites exercise Asharyu components and demos. No upstream starter Button, Page, Header, starter CSS or MDX fixtures are included. |
| Build tools | The lockfile identifies versions, including TypeScript, Vite, webpack and Babel. Installed dependencies, generated docs, Storybook output and source maps are outside this source snapshot. |

The table covers principal dependencies. It is not a complete distribution notice for a hosted site or Storybook. Before hosting, inventory the exact generated chunks, fonts, assets and transitive components, retain applicable license and NOTICE files and check requests and source maps. Separately confirm contributor permissions, project name and branding authority, intended repository and registry access. Hold distribution for any unverified third-party material.

## Free catalog screenshots (1.1.0 documentation)

The two images in `packages/docs/public/blocks/images/` are self-rendered screenshots of the existing Apache-2.0 Still Hero and Clear Pricing free blocks. Still Hero uses the existing original SVG artwork; Clear Pricing has no sample price amounts in the catalog image. No external photographs, assets or third-party source were imported. Existing dependency and artwork notices remain applicable.
