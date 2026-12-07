# Test results

Recorded on 2026-12-07 on Windows 11 with Node.js 24.22.3, against the production build served locally. Severity is the effect a failure would have.

## Summary

| Test | Expected | Actual | Result | Severity | Status |
|---|---|---|---|---|---|
| ESLint | No findings | No findings | Pass | Medium | Closed |
| TypeScript, strict | No errors | No errors | Pass | High | Closed |
| Unit tests (validation, content) | All pass | 30 of 30 | Pass | High | Closed |
| Browser tests | All pass | 221 passed, 24 skipped by design, 0 failed | Pass | High | Closed |
| Dependency audit | No known vulnerabilities | `npm audit`: 0 | Pass | High | Closed |
| Firefox | All pass | Not run locally (the Playwright Firefox build does not start on this machine). In CI on Linux: 44 passed, 5 skipped | Pass in CI | Medium | Closed |
| Continuous integration | All steps pass | GitHub Actions run 47823540732 on `main`: lint, types, unit, build, 245 browser tests (221 passed, 24 skipped), audit | Pass | High | Closed |
| Screen reader | Usable | Not tested | Not tested | Medium | Open |
| Real phones and tablets | Usable | Not tested (emulated sizes only) | Not tested | Medium | Open |

## Browser tests by setup (local run)

In CI the same suite runs on Chromium, Firefox and WebKit, without Edge.

| Setup | Engine | Passed | Skipped |
|---|---|---|---|
| Desktop | Chrome | 49 | 0 |
| Desktop | Edge | 44 | 5 |
| Phone | Chrome | 44 | 5 |
| Tablet | WebKit | 42 | 7 |
| Phone | WebKit | 42 | 7 |

Skipped on purpose: search and security checks run once, on desktop Chrome; two keyboard checks are skipped on WebKit, which only tabs to links when a system setting asks for it.

## What the browser tests check

| Area | Checks |
|---|---|
| All 32 pages | Language and direction, one `h1`, heading order, no sideways scroll, axe rules for WCAG 2.x A and AA including 2.2 |
| Narrow screens | No sideways scroll at 320px |
| Journeys | Menu, language switch, building section, project filters, three forms, the full consultation request, browser Back, keyboard focus and its contrast, skip link |
| Errors | The 404 page, the root redirect |
| Search | Titles, descriptions, canonical, `hreflang`, no-index by default, structured data, sitemap |
| Security and privacy | Content security policy, an injected script is blocked, no cookies or storage |
| Every test | Fails on any script error, console error, external request, request that sends data, or error response |

Automated accessibility rules find only part of the problems. A manual pass is still needed.

## Lighthouse 13.7.0

Local server, build with `SITE_INDEXABLE=true`. Scores are performance, accessibility, best practices and SEO.

| Page | Device | Scores | LCP (ms) | CLS | TBT (ms) | Transfer (KB) |
|---|---|---|---|---|---|---|
| `/ar/` | Mobile | 100 / 100 / 100 / 100 | 908 | 0.058 | 35 | 464 |
| `/en/` | Mobile | 100 / 100 / 100 / 100 | 905 | 0.001 | 22 | 332 |
| `/ar/services/` | Mobile | 100 / 100 / 100 / 100 | 904 | 0.058 | 41 | 450 |
| `/ar/projects/` | Mobile | 100 / 100 / 100 / 100 | 905 | 0.036 | 23 | 446 |
| `/ar/projects/courtyard-villa/` | Mobile | 100 / 100 / 100 / 100 | 904 | 0 | 50 | 380 |
| `/ar/consultation/` | Mobile | 100 / 100 / 100 / 100 | 904 | 0.036 | 46 | 377 |
| `/ar/` | Desktop | 100 / 100 / 100 / 100 | 245 | 0.003 | 0 | 493 |
| `/en/` | Desktop | 100 / 100 / 100 / 100 | 244 | 0.001 | 0 | 360 |
| `/ar/services/` | Desktop | 100 / 100 / 100 / 100 | 243 | 0.005 | 0 | 504 |
| `/ar/projects/` | Desktop | 100 / 100 / 100 / 100 | 244 | 0.001 | 0 | 506 |
| `/ar/projects/courtyard-villa/` | Desktop | 100 / 100 / 100 / 100 | 244 | 0.002 | 0 | 500 |
| `/ar/consultation/` | Desktop | 100 / 100 / 100 / 100 | 245 | 0.001 | 0 | 487 |

These are lab numbers from one machine. They do not describe load times for visitors in Saudi Arabia, which can only be measured after deployment.
