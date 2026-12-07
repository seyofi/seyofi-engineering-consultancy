// Security headers, written to out/_headers (Cloudflare and Netlify read it)
// and applied by the local preview server so tests see the same behaviour.
export const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  // Browsers ignore this over plain http, so local preview is unaffected.
  'Strict-Transport-Security': 'max-age=31536000',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  // The script rules live in a <meta> tag per page (see postbuild.mjs);
  // frame-ancestors only works as a header.
  'Content-Security-Policy': "frame-ancestors 'none'",
};

export const cacheRules = {
  '/_next/static/*': 'public, max-age=31536000, immutable',
};

export function headersFile() {
  const lines = ['/*', ...Object.entries(securityHeaders).map(([name, value]) => `  ${name}: ${value}`)];
  for (const [route, value] of Object.entries(cacheRules)) lines.push('', route, `  Cache-Control: ${value}`);
  return `${lines.join('\n')}\n`;
}
