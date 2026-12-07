import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/seo';
import { SITE_INDEXABLE } from '@/lib/site';

export const dynamic = 'force-static';

/* Crawling stays open either way: a crawler has to read a page to see its
   noindex tag. The sitemap is only advertised when indexing is wanted. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    ...(SITE_INDEXABLE ? { sitemap: absoluteUrl('/sitemap.xml') } : {}),
  };
}
