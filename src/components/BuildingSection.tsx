'use client';

import Link from 'next/link';
import { type CSSProperties, useState } from 'react';
import { getService, type ServiceKey } from '@/content/services';
import { type Locale, localePath } from '@/lib/i18n';
import { BuildingDrawing, levels, VIEW_HEIGHT } from './BuildingDrawing';

const copy = {
  ar: {
    caption: 'مقطع في مبنى، وكل منسوب فيه خدمة من خدمات المكتب',
    line: 'خط الإشراف الأحمر',
    lineText: 'إشرافنا يمتد على كل المناسيب، من الحفر حتى التسليم.',
    more: 'تفاصيل الخدمة',
  },
  en: {
    caption: 'A building section where each level is one of our services',
    line: 'The red dimension line',
    lineText: 'is supervision: it spans every level, from excavation to handover.',
    more: 'Service details',
  },
};

const percent = (value: number) => `${(value / VIEW_HEIGHT) * 100}%`;

export function BuildingSection({ lang }: { lang: Locale }) {
  const [active, setActive] = useState<ServiceKey>('structure');
  const t = copy[lang];
  const service = getService(active);

  return (
    <figure className="grid grid-cols-1 items-stretch border-2 border-pine bg-surface p-2.5 sm:grid-cols-[minmax(150px,200px)_minmax(0,1fr)] sm:p-3.5">
      <figcaption className="sr-only">{t.caption}</figcaption>

      {/* On phones the drawing comes first and the levels become a list under it. */}
      <div className="order-2 sm:relative sm:order-none">
        {levels.map(({ key, y, height }) => {
          const level = getService(key);
          return (
            <button
              key={key}
              type="button"
              aria-pressed={active === key}
              aria-describedby="level-note"
              onClick={() => setActive(key)}
              onFocus={() => setActive(key)}
              onPointerEnter={() => setActive(key)}
              style={{ '--top': percent(y), '--h': percent(height) } as CSSProperties}
              className="group flex min-h-11 w-full items-center justify-between gap-2 border-b border-concrete pe-1.5 text-start leading-normal aria-pressed:border-b-[3px] aria-pressed:border-survey sm:absolute sm:inset-x-0 sm:top-(--top) sm:h-(--h) sm:min-h-0 sm:flex-col sm:items-start sm:justify-center sm:gap-0 sm:border-b-[1.5px] sm:border-pine sm:after:absolute sm:after:end-0.5 sm:after:bottom-px sm:after:border-x-[6px] sm:after:border-t-[9px] sm:after:border-x-transparent sm:after:border-t-pine sm:aria-pressed:border-b-[3px] sm:aria-pressed:border-survey sm:aria-pressed:after:border-t-survey sm:after:content-['']"
            >
              <b className="text-[0.95rem] font-semibold group-aria-pressed:text-survey">{level.name[lang]}</b>
              <span className="ltr text-[0.8rem] text-moss">{level.level}</span>
            </button>
          );
        })}
      </div>

      <div className="order-1 sm:order-none">
        <BuildingDrawing active={active} />
      </div>

      <p id="level-note" aria-live="polite" className="order-3 min-h-[5.2em] pt-2.5 text-[0.95rem] sm:col-span-2 sm:order-none sm:min-h-[3.6em]">
        {service.summary[lang]}{' '}
        <Link href={localePath(lang, `services#${active}`)} className="link whitespace-nowrap">
          {t.more}
        </Link>
      </p>
      <p className="order-4 mt-1.5 flex flex-wrap items-baseline gap-x-2.5 border-t-[1.5px] border-pine pt-2.5 text-[0.92rem] sm:col-span-2 sm:order-none">
        <b className="whitespace-nowrap text-survey">{t.line}</b>
        <span>{t.lineText}</span>
      </p>
    </figure>
  );
}
