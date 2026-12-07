# Third-party licences

## Included in the built site

| Component | Version | Licence | Used for |
|---|---|---|---|
| IBM Plex Sans Arabic (via `@fontsource/ibm-plex-sans-arabic`) | 5.3.1 | SIL Open Font License 1.1 | Body text. The licence is published at `/licenses/ibm-plex-sans-arabic-OFL.txt`. |
| Alexandria (via `@fontsource/alexandria`) | 5.3.1 | SIL Open Font License 1.1 | Headlines. The licence is published at `/licenses/alexandria-OFL.txt`. |
| Next.js | 16.5.0 | MIT | Page framework and client router |
| React and React DOM | 19.3.1 | MIT | Interface |
| Tailwind CSS | 4.3.5 | MIT | Generated styles |

## Used to build and test only, not shipped

| Component | Version | Licence |
|---|---|---|
| TypeScript | 6.0.3 | Apache-2.0 |
| ESLint | 9.39.5 | MIT |
| Vitest | 5.1.2 | MIT |
| Playwright | 1.65.2 | Apache-2.0 |
| `@axe-core/playwright` | 4.14.1 | MPL-2.0 |
| Lighthouse | 13.7.0 | Apache-2.0 |

Next.js installs `sharp` and `libvips` (Apache-2.0 and LGPL-3.0-or-later) as an optional image tool. Image optimisation is switched off here, so they are not part of the output.

The full dependency tree and versions are recorded in `package-lock.json`; each package carries its own licence in `node_modules`.

The logo, floor plans, villa and building drawings and symbols were drawn for this project. No photographs or stock artwork are used.
