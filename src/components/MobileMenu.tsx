'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { ui } from '@/content/ui';
import { type Locale, localePath } from '@/lib/i18n';
import { NavLinks } from './NavLinks';

/** A native disclosure, so it opens even before any script has loaded. */
export function MobileMenu({ lang }: { lang: Locale }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  const t = ui[lang];

  const close = () => ref.current?.removeAttribute('open');

  useEffect(close, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !ref.current?.open) return;
      close();
      ref.current.querySelector('summary')?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) close();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, []);

  return (
    <details ref={ref} className="relative lg:hidden">
      <summary className="list-none border-2 border-pine px-3.5 py-1.5 font-semibold whitespace-nowrap [&::-webkit-details-marker]:hidden">
        {t.menu}
      </summary>
      <nav aria-label={t.mainNav} className="absolute end-0 top-[calc(100%+8px)] z-30 min-w-[230px] border-2 border-pine bg-surface">
        <ul>
          <NavLinks lang={lang} itemClass="px-4 !py-3" />
          <li className="border-t-2 border-pine">
            <Link href={localePath(lang, 'consultation')} onClick={close} className="block px-4 py-3 font-semibold text-survey">
              {t.cta}
            </Link>
          </li>
        </ul>
      </nav>
    </details>
  );
}
