// Two steps after `next build`:
// 1. repair the prefetch file names that a Windows build gets wrong;
// 2. give every exported page a Content Security Policy that allows only the
//    inline scripts that page was built with, identified by their hashes.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { headersFile } from './headers.mjs';

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'out');
const CHARSET = '<meta charSet="utf-8"/>';

// Next.js 16.5 builds these names with `path.relative` and then replaces only
// "/" with ".", so on Windows `__next.a/b/__PAGE__.txt` lands in folders while
// the browser asks for `__next.a.b.__PAGE__.txt`. Elsewhere this finds nothing.
const nested = readdirSync(OUT, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isDirectory() && entry.name.startsWith('__next.'))
  .map((entry) => path.join(entry.parentPath, entry.name));

for (const folder of nested) {
  for (const file of readdirSync(folder, { recursive: true })) {
    const source = path.join(folder, file);
    if (statSync(source).isDirectory()) continue;
    renameSync(source, `${folder}.${file.split(path.sep).join('.')}`);
  }
  rmSync(folder, { recursive: true });
}
if (nested.length > 0) console.log(`flattened ${nested.length} prefetch folders`);

const pages = readdirSync(OUT, { recursive: true })
  .filter((file) => file.endsWith('.html'))
  .map((file) => path.join(OUT, file));

for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  const hashes = new Set();
  for (const [, attributes, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    // External scripts are covered by 'self'; JSON-LD is data and never runs.
    if (/\ssrc=/.test(attributes) || /type="application\/ld\+json"/.test(attributes) || code === '') continue;
    hashes.add(`'sha256-${createHash('sha256').update(code, 'utf8').digest('base64')}'`);
  }
  const policy = [
    "default-src 'self'",
    `script-src 'self' ${[...hashes].join(' ')}`.trim(),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ');
  if (!html.includes(CHARSET)) throw new Error(`No charset tag to anchor the policy in ${file}`);
  writeFileSync(file, html.replace(CHARSET, `${CHARSET}<meta http-equiv="Content-Security-Policy" content="${policy}"/>`));
}

writeFileSync(path.join(OUT, '_headers'), headersFile());
console.log(`security policy added to ${pages.length} pages`);
