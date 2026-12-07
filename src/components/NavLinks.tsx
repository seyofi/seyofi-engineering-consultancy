'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navItems, ui } from '@/content/ui';
import { type Locale, localePath } from '@/lib/i18n';

export function NavLinks({ lang, itemClass = '' }: { lang: Locale; itemClass?: string }) {
  const pathname = usePathname();
  const t = ui[lang];

  return navItems.map((item) => {
    const href = localePath(lang, item);
    const current = `${pathname.replace(/\/$/, '')}/`.startsWith(href);
    return (
      <li key={item}>
        <Link
          href={href}
          aria-current={current ? 'page' : undefined}
          className={`block border-b-2 border-transparent py-1.5 whitespace-nowrap hover:border-survey aria-[current=page]:border-survey ${itemClass}`}
        >
          {t[item]}
        </Link>
      </li>
    );
  });
}
