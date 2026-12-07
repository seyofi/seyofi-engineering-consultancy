// A small static server for the exported site, used for local preview and tests.
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import { brotliCompress, constants, gzip } from 'node:zlib';
import { cacheRules, securityHeaders } from './headers.mjs';

// Compression runs off the main thread and each result is kept, so many test
// workers can load pages at once.
const brotli = promisify(brotliCompress);
const zip = promisify(gzip);
const compressed = new Map();

function compress(file, encoding, body) {
  const key = `${encoding}:${file}`;
  if (!compressed.has(key)) {
    compressed.set(key, encoding === 'br' ? brotli(body, { params: { [constants.BROTLI_PARAM_QUALITY]: 5 } }) : zip(body));
  }
  return compressed.get(key);
}

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'out');

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};

async function resolve(pathname) {
  const target = path.join(OUT, path.normalize(decodeURIComponent(pathname)));
  if (target !== OUT && !target.startsWith(OUT + path.sep)) return null;
  const info = await stat(target).catch(() => null);
  if (info?.isFile()) return target;
  if (info?.isDirectory()) {
    const index = path.join(target, 'index.html');
    return (await stat(index).catch(() => null))?.isFile() ? index : null;
  }
  return null;
}

export function serve(port = 4300) {
  const server = createServer(async (request, response) => {
    const { pathname } = new URL(request.url, 'http://localhost');
    const found = await resolve(pathname).catch(() => null);
    const file = found ?? path.join(OUT, '404.html');
    const type = types[path.extname(file)] ?? 'application/octet-stream';
    let body = await readFile(file);

    const headers = { ...securityHeaders, 'Content-Type': type };
    if (pathname.startsWith('/_next/static/')) headers['Cache-Control'] = cacheRules['/_next/static/*'];

    // Static hosts compress text, so measurements here should too.
    if (/text|javascript|json|xml|svg/.test(type)) {
      const accepts = request.headers['accept-encoding'] ?? '';
      const encoding = accepts.includes('br') ? 'br' : accepts.includes('gzip') ? 'gzip' : null;
      if (encoding) {
        body = await compress(file, encoding, body);
        headers['Content-Encoding'] = encoding;
        headers.Vary = 'Accept-Encoding';
      }
    }
    response.writeHead(found ? 200 : 404, headers);
    response.end(body);
  });
  return new Promise((done) => server.listen(port, '127.0.0.1', () => done(server)));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT) || 4300;
  await serve(port);
  console.log(`http://127.0.0.1:${port}/ar/`);
}
