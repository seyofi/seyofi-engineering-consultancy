// Runs Lighthouse on the built site and writes the real numbers to reports/.
// For a meaningful SEO score, build with SITE_INDEXABLE=true first.
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as chromeLauncher from 'chrome-launcher';
import lighthouse from 'lighthouse';
import desktopConfig from 'lighthouse/core/config/desktop-config.js';
import { serve } from './serve.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const PAGES = ['/ar/', '/en/', '/ar/services/', '/ar/projects/', '/ar/projects/courtyard-villa/', '/ar/consultation/'];
const CATEGORIES = ['performance', 'accessibility', 'best-practices', 'seo'];
const port = 4310;

mkdirSync(path.join(ROOT, 'reports'), { recursive: true });
const server = await serve(port);
const chrome = await chromeLauncher.launch({ chromeFlags: ['--headless=new'] });
const rows = [];

try {
  for (const device of ['mobile', 'desktop']) {
    for (const page of PAGES) {
      const { lhr } = await lighthouse(
        `http://127.0.0.1:${port}${page}`,
        { port: chrome.port, output: 'json', onlyCategories: CATEGORIES, logLevel: 'error' },
        device === 'desktop' ? desktopConfig : undefined,
      );
      const audit = (id) => lhr.audits[id]?.numericValue;
      rows.push({
        device,
        page,
        scores: Object.fromEntries(CATEGORIES.map((key) => [key, Math.round(lhr.categories[key].score * 100)])),
        lcpMs: Math.round(audit('largest-contentful-paint')),
        cls: Number(audit('cumulative-layout-shift').toFixed(3)),
        tbtMs: Math.round(audit('total-blocking-time')),
        kilobytes: Math.round(audit('total-byte-weight') / 1024),
        failed: CATEGORIES.flatMap((key) =>
          lhr.categories[key].auditRefs
            .filter((ref) => ref.weight > 0 && lhr.audits[ref.id].score !== null && lhr.audits[ref.id].score < 0.9)
            .map((ref) => `${key}: ${ref.id}`),
        ),
        version: lhr.lighthouseVersion,
      });
    }
  }
} finally {
  await chrome.kill();
  server.close();
}

writeFileSync(path.join(ROOT, 'reports', 'lighthouse.json'), JSON.stringify(rows, null, 2));
console.log('device  page                            perf a11y best  seo   LCP(ms)  CLS    TBT  KB');
for (const row of rows) {
  const s = row.scores;
  console.log(
    `${row.device.padEnd(8)}${row.page.padEnd(32)}${String(s.performance).padEnd(5)}${String(s.accessibility).padEnd(5)}${String(s['best-practices']).padEnd(6)}${String(s.seo).padEnd(6)}${String(row.lcpMs).padEnd(9)}${String(row.cls).padEnd(7)}${String(row.tbtMs).padEnd(5)}${row.kilobytes}`,
  );
}
const failed = [...new Set(rows.flatMap((row) => row.failed))];
if (failed.length) console.log(`\nbelow 0.9:\n  ${failed.join('\n  ')}`);
