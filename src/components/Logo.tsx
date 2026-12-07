import Image from 'next/image';
import { ui } from '@/content/ui';
import type { Locale } from '@/lib/i18n';
import { BASE_PATH } from '@/lib/site';

/* Aspect ratios of the outlined lockups in public/brand. */
const ratio: Record<Locale, number> = { ar: 315.56 / 104, en: 388.4 / 104 };

export function Logo({ lang, height = 42 }: { lang: Locale; height?: number }) {
  return (
    <Image
      src={`${BASE_PATH}/brand/logo-${lang}.svg`}
      alt={ui[lang].brandFull}
      width={Math.round(height * ratio[lang])}
      height={height}
      loading="eager"
    />
  );
}
