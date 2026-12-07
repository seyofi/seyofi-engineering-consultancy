// Renders the social sharing images and the touch icon from the brand files.
// Run after changing the logo or the headline: node scripts/og.mjs
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const font = (file) => readFileSync(require.resolve(`@fontsource/ibm-plex-sans-arabic/files/${file}`)).toString('base64');
const brand = (file) => `data:image/svg+xml;base64,${readFileSync(path.join(ROOT, 'public', 'brand', file)).toString('base64')}`;

const faces = ['arabic', 'latin']
  .map((subset) => `@font-face{font-family:plex;font-weight:700;src:url(data:font/woff2;base64,${font(`ibm-plex-sans-arabic-${subset}-700-normal.woff2`)})}`)
  .join('');

const cards = {
  ar: { title: 'نصمّم مبناك، ونبقى معه حتى التسليم', note: 'موقع توضيحي لمنشأة غير حقيقية' },
  en: { title: 'We design your building and stay until handover', note: 'Concept website for a fictional firm' },
};

const browser = await chromium.launch({ channel: 'chrome' });

for (const [lang, card] of Object.entries(cards)) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(`<!doctype html><html dir="${lang === 'ar' ? 'rtl' : 'ltr'}" lang="${lang}"><style>${faces}
    body{margin:0;width:1200px;height:630px;box-sizing:border-box;padding:72px;display:flex;flex-direction:column;justify-content:space-between;
      font-family:plex;color:#12302b;background-color:#fff;background-size:40px 40px;border-bottom:18px solid #c4302b;
      background-image:linear-gradient(rgba(201,207,205,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(201,207,205,.5) 1px,transparent 1px)}
    img{height:104px;align-self:flex-start} h1{margin:0;font-size:70px;line-height:1.35;max-width:900px;text-wrap:balance} p{margin:0;font-size:28px;color:#4c5f5a}
  </style><img src="${brand(`logo-${lang}.svg`)}" alt=""><h1>${card.title}</h1><p>${card.note}</p></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(ROOT, 'public', 'og', `og-${lang}.png`) });
  await page.close();
}

const icon = await browser.newPage({ viewport: { width: 180, height: 180 } });
const svg = readFileSync(path.join(ROOT, 'src', 'app', 'icon.svg'), 'utf8').replace('rx="22"', 'rx="0"').replace('<svg ', '<svg width="180" height="180" ');
await icon.setContent(`<!doctype html><style>body{margin:0}</style>${svg}`);
await icon.screenshot({ path: path.join(ROOT, 'src', 'app', 'apple-icon.png') });

await browser.close();
console.log('wrote public/og/og-ar.png, public/og/og-en.png and src/app/apple-icon.png');
