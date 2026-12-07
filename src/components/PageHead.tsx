import Link from 'next/link';
import type { ReactNode } from 'react';
import { ui } from '@/content/ui';
import { type Locale, localePath } from '@/lib/i18n';
import { absoluteUrl } from '@/lib/seo';
import { JsonLd } from './JsonLd';

export interface Crumb {
  name: string;
  path: string;
}

/** Title band of every inner page, with its breadcrumb. */
export function PageHead({
  lang,
  title,
  intro,
  crumbs,
  children,
}: {
  lang: Locale;
  title: string;
  intro: string;
  /** Pages between the home page and this one, ending with this one. */
  crumbs: Crumb[];
  children?: ReactNode;
}) {
  const trail = [{ name: ui[lang].home, path: '' }, ...crumbs];
  return (
    <div className="grid-paper border-b-2 border-pine">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: trail.map((crumb, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: crumb.name,
            item: absoluteUrl(localePath(lang, crumb.path)),
          })),
        }}
      />
      <div className="wrap py-10 sm:py-14">
        <nav aria-label={ui[lang].breadcrumb} className="mb-4 text-[0.88rem] text-moss">
          <ol className="flex flex-wrap items-center gap-x-2">
            {trail.map((crumb, index) => (
              <li key={crumb.path} className="flex items-center gap-2">
                {index > 0 ? <span aria-hidden="true">/</span> : null}
                {index === trail.length - 1 ? (
                  <span aria-current="page">{crumb.name}</span>
                ) : (
                  <Link href={localePath(lang, crumb.path)} className="inline-block py-1 underline underline-offset-4">
                    {crumb.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="max-w-[20em] text-[clamp(2rem,3.8vw,3rem)] font-bold">{title}</h1>
        <p className="mt-3 max-w-[40em] text-lg text-moss">{intro}</p>
        {children}
      </div>
    </div>
  );
}
