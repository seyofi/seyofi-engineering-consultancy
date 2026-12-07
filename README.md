# Mansoob · منسوب

A bilingual (Arabic RTL and English LTR) website concept for a small engineering consultancy in Saudi Arabia.

**«منسوب» is not a real company.** Its projects, services, team roles and office details are illustrative. The site offers no engineering services, and its forms send nothing.

> تصميم توضيحي لموقع مكتب استشارات هندسية، بالعربية والإنجليزية. المنشأة غير حقيقية، والنماذج لا ترسل شيئًا.

![Arabic home page](docs/screenshots/home-ar.png)

| English | Phone | Consultation request |
|---|---|---|
| ![English home page](docs/screenshots/home-en.png) | ![Arabic home on a phone](docs/screenshots/home-phone-ar.png) | ![Consultation request on a phone](docs/screenshots/consultation-phone-ar.png) |

## Features

- «Your city’s style»: pick Riyadh, Jeddah, Abha or Al-Ahsa and the villa changes; the consultation request opens with that city chosen. The drawings are illustrative.
- A building taken apart in layers, one per service, with a red dimension line for site supervision.
- Home, services, projects with type and city filters, a page per project, process and questions, about, contact, privacy and terms, in both languages.
- A five-step consultation request with validation, a review screen and working browser Back.
- Saudi mobile numbers accepted in Arabic or Latin digits and normalised to `+9665XXXXXXXX`.
- Metadata, `hreflang`, canonical URLs, sitemap, structured data and social images.
- A content security policy on every page, no cookies, no storage, no third-party requests.
- Self-hosted fonts.

## Stack

Next.js 16 (static export), React 19, TypeScript 6, Tailwind CSS 4. Tests: Vitest, Playwright, axe-core, Lighthouse. Exact versions are locked in `package-lock.json`.

## Run it

Requires Node.js 24 and npm.

```bash
npm ci
npm run dev        # http://localhost:3000/ar/
```

Production build and local preview:

```bash
npm run build
npm run preview    # http://127.0.0.1:4300/ar/
```

## Configuration

Set these before `npm run build` (see `.env.example`). Neither is a secret.

| Variable | Default | Meaning |
|---|---|---|
| `NEXT_PUBLIC_BASE_PATH` | empty | Folder the site is served from, such as `/seyofi-engineering-consultancy`. |
| `SITE_URL` | `https://mansoob.example` | Base address used in canonical links, the sitemap and social images. |
| `SITE_INDEXABLE` | off | Only the value `true` lets search engines index the site. Keep it off for a concept. |

## Checks

```bash
npm run lint
npm run typecheck
npm test                      # unit tests
npx playwright install        # once
npm run e2e                   # builds nothing: run `npm run build` first
npm run lighthouse            # needs Chrome; build with SITE_INDEXABLE=true to score SEO
```

The `edge-desktop` project and the Chrome channel need those browsers installed. Results of the last recorded run are in [docs/TEST_RESULTS.md](docs/TEST_RESULTS.md).

## Deployment

Live demonstration: <https://seyofi.github.io/seyofi-engineering-consultancy/>. Every push to `main` rebuilds it (`.github/workflows/pages.yml`). The output of `npm run build` is the `out/` folder, a static site.

On Cloudflare Pages: build command `npm run build`, output directory `out`. The build writes `out/_headers`, which Cloudflare and Netlify apply as security and caching headers. Hosts that ignore that file lose those headers; the script policy still applies because it is inside each page.

## Before a real firm could use it

- Connect the forms to a service that receives them, with spam protection.
- Replace the privacy and terms pages with texts reviewed against the Saudi Personal Data Protection Law.
- Have a licensed engineer review the service and process descriptions.
- Replace the illustrative projects, roles and drawings with the firm's own content, and add real contact details.
- Check the name for trademark conflicts.

## Known limitations

- No screen-reader or real-device testing yet.
- Performance has been measured on a local server only.
- Reloading the consultation page clears the answers; nothing is stored on purpose.
- Building on Windows needs the file-name repair in `scripts/postbuild.mjs`, which runs automatically.

## Documents

- [Design system](docs/DESIGN_SYSTEM.md)
- [Test results](docs/TEST_RESULTS.md)
- [Third-party licences](THIRD_PARTY_LICENSES.md)

## Licence

© 2026 Seyofi Intelligent Core. All Rights Reserved. See [LICENSE](LICENSE).
