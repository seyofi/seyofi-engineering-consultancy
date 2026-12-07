import type { Metadata } from 'next';
import Link from 'next/link';
import { absoluteUrl } from '@/lib/seo';
import { BASE_PATH } from '@/lib/site';

export const metadata: Metadata = {
  title: 'منسوب | Mansoob',
  robots: { index: false, follow: true },
  alternates: { canonical: absoluteUrl('/ar/') },
};

/* A static host cannot redirect from HTML alone, so the page refreshes to the
   Arabic home and also offers both links. */
export default function RootRedirect() {
  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: '3rem 1.5rem', textAlign: 'center' }}>
      <meta httpEquiv="refresh" content={`0; url=${BASE_PATH}/ar/`} />
      <h1>منسوب</h1>
      <p>
        <Link href="/ar/">العربية</Link> {' / '}
        <Link href="/en/" lang="en">
          English
        </Link>
      </p>
    </main>
  );
}
