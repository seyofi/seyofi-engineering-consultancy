import '@fontsource/alexandria/600.css';
import '@fontsource/alexandria/800.css';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import '../globals.css';

import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { ui } from '@/content/ui';
import { dirOf, isLocale, locales } from '@/lib/i18n';
import { SITE_URL } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const metadata: Metadata = { metadataBase: new URL(SITE_URL) };
export const viewport: Viewport = { themeColor: '#12302b' };

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = ui[lang];

  return (
    <html lang={lang} dir={dirOf(lang)} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="absolute start-2 -top-20 z-50 bg-pine px-3.5 py-2 text-surface focus:top-2">
          {t.skip}
        </a>
        <Header lang={lang} />
        <main id="main" tabIndex={-1} className="focus:outline-none">
          {children}
        </main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
