/** Set when the site is served from a folder, as on GitHub Pages. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const SITE_URL = (process.env.SITE_URL || 'https://mansoob.example').replace(/\/+$/, '');
export const SITE_INDEXABLE = process.env.SITE_INDEXABLE === 'true';
