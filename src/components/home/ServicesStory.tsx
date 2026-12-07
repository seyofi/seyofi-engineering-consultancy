'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { type ServiceKey, services } from '@/content/services';
import { type Locale, localePath } from '@/lib/i18n';
import { ExplodedBuilding } from './ExplodedBuilding';

const copy = {
  ar: {
    drawing: 'مبنى مفكك إلى طبقات: التربة، التوزيع المعماري، الهيكل، التمديدات، السطح، وخط الإشراف',
    receive: 'ما تستلمه',
    more: 'تفاصيل الخدمة',
  },
  en: {
    drawing: 'A building taken apart in layers: ground, layout, structure, services, roof, and the supervision line',
    receive: 'What you receive',
    more: 'Service details',
  },
};

/** The list scrolls past; the drawing beside it lights the matching layer. */
export function ServicesStory({ lang }: { lang: Locale }) {
  const t = copy[lang];
  const [active, setActive] = useState<ServiceKey | null>(null);
  const [spread, setSpread] = useState(true);
  const figure = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    /* The layers start stacked and come apart the first time they are seen.
       With reduced motion they simply stay apart. */
    let seen = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    /* The scroll only drives the drawing where the drawing stays beside the list. */
    const beside = window.matchMedia('(min-width: 1001px)');
    const reveal = new IntersectionObserver(
      ([entry]) => {
        seen ||= entry!.isIntersecting;
        setSpread(seen);
      },
      { threshold: 0.35 },
    );
    const follow = new IntersectionObserver(
      (entries) => {
        if (!beside.matches) return;
        for (const entry of entries) if (entry.isIntersecting) setActive((entry.target as HTMLElement).dataset.service as ServiceKey);
      },
      { rootMargin: '-48% 0px -48% 0px' },
    );
    reveal.observe(figure.current!);
    for (const item of list.current!.children) follow.observe(item);
    return () => {
      reveal.disconnect();
      follow.disconnect();
    };
  }, []);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-14">
      <ol ref={list}>
        {services.map((service) => (
          <li
            key={service.key}
            data-service={service.key}
            onMouseEnter={() => setActive(service.key)}
            onFocus={() => setActive(service.key)}
            className={`border-s-4 py-6 ps-5 transition-colors lg:flex lg:min-h-[40vh] lg:flex-col lg:justify-center ${
              active === service.key ? 'border-survey' : 'border-pine-line'
            }`}
          >
            <h3 className="font-display flex flex-wrap items-baseline gap-x-4 text-[1.45rem] font-extrabold lg:text-[1.8rem]">
              {service.name[lang]}
              {service.key === 'supervision' ? null : <span className="ltr text-[0.95rem] font-semibold text-mist">{service.level}</span>}
            </h3>
            <p className="mt-2 max-w-[30em] text-[1.05rem] text-mist">{service.summary[lang]}</p>
            <ul aria-label={t.receive} className="mt-4 flex flex-wrap gap-2">
              {service.deliverables[lang].map((item) => (
                <li key={item} className="border border-pine-line px-3 py-1 text-[0.9rem]">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4">
              <Link href={localePath(lang, `services#${service.key}`)} className="font-semibold underline decoration-survey decoration-2 underline-offset-4">
                {t.more}
                <span className="sr-only">: {service.name[lang]}</span>
              </Link>
            </p>
          </li>
        ))}
      </ol>

      <div className="order-first lg:order-none">
        <div ref={figure} className="lg:sticky lg:top-6">
          <ExplodedBuilding active={active} spread={spread} label={t.drawing} />
        </div>
      </div>
    </div>
  );
}
