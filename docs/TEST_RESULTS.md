# Test results

Recorded on 2026-12-07 on Windows 11 with Node.js 24.22.3, against the production build served locally. Severity is the effect a failure would have.

## Summary

| Test | Expected | Actual | Result | Severity | Status |
|---|---|---|---|---|---|
| ESLint | No findings | No findings | Pass | Medium | Closed |
| TypeScript, strict | No errors | No errors | Pass | High | Closed |
| Unit tests (validation, content) | All pass | 31 of 31 | Pass | High | Closed |
| Browser tests | All pass | 226 passed, 24 skipped by design, 0 failed | Pass | High | Closed |
| Dependency audit | No known vulnerabilities | `npm audit`: 0 | Pass | High | Closed |
| Firefox | All pass | Not run locally (the Playwright Firefox build does not start on this machine). Passed in CI on Linux | Pass in CI | Medium | Closed |
| Continuous integration | All steps pass | GitHub Actions run 47839086797 on `main`: lint, types, unit, build, 250 browser tests in five profiles including Firefox (226 passed, 24 skipped), audit | Pass | High | Closed |
| Published site | Every page loads under its folder address | 30 pages opened on GitHub Pages: no failed requests, script errors or broken images; root redirect, language switch and city link work | Pass | High | Closed |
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
| Journeys | Menu, language switch, city style picker, services drawing, project filters, three forms, the full consultation request, browser Back, keyboard focus and its contrast, skip link |
| Errors | The 404 page, the root redirect |
| Search | Titles, descriptions, canonical, `hreflang`, no-index by default, structured data, sitemap |
| Security and privacy | Content security policy, an injected script is blocked, no cookies or storage |
| Every test | Fails on any script error, console error, external request, request that sends data, or error response |

Automated accessibility rules find only part of the problems. A manual pass is still needed.

## Lighthouse 13.7.0

Local server, build with `SITE_INDEXABLE=true`. Scores are performance, accessibility, best practices and SEO.

| Page | Device | Scores | LCP (ms) | CLS | TBT (ms) | Transfer (KB) |
|---|---|---|---|---|---|---|
| `/ar/` | Mobile | 100 / 100 / 100 / 100 | 1057 | 0.036 | 39 | 530 |
| `/en/` | Mobile | 100 / 100 / 100 / 100 | 1055 | 0.034 | 28 | 372 |
| `/ar/services/` | Mobile | 100 / 100 / 100 / 100 | 1055 | 0.036 | 44 | 490 |
| `/ar/projects/` | Mobile | 100 / 100 / 100 / 100 | 905 | 0.036 | 23 | 418 |
| `/ar/projects/courtyard-villa/` | Mobile | 100 / 100 / 100 / 100 | 904 | 0.036 | 23 | 352 |
| `/ar/consultation/` | Mobile | 100 / 100 / 100 / 100 | 904 | 0.036 | 43 | 412 |
| `/ar/` | Desktop | 100 / 100 / 100 / 100 | 284 | 0.013 | 0 | 565 |
| `/en/` | Desktop | 100 / 100 / 100 / 100 | 283 | 0.001 | 0 | 405 |
| `/ar/services/` | Desktop | 100 / 100 / 100 / 100 | 283 | 0.004 | 0 | 549 |
| `/ar/projects/` | Desktop | 100 / 100 / 100 / 100 | 243 | 0.001 | 0 | 484 |
| `/ar/projects/courtyard-villa/` | Desktop | 100 / 100 / 100 / 100 | 243 | 0.002 | 0 | 465 |
| `/ar/consultation/` | Desktop | 100 / 100 / 100 / 100 | 243 | 0 | 0 | 527 |

These are lab numbers from one machine. They do not describe load times for visitors in Saudi Arabia, which can only be measured after deployment.
