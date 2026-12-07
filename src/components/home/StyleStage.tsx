'use client';

import Link from 'next/link';
import { type ReactNode, useState } from 'react';
import { getStyle, regionStyles, type StyleKey } from '@/content/styles';
import { type Locale, localePath } from '@/lib/i18n';
import { Villa } from './Villa';

const copy = {
  ar: {
    choose: 'اختر مدينتك وشاهد طرازها',
    drawing: (style: string) => `رسم لفيلا من دورين وملحق بسمات ${style}`,
    caption: 'رسم توضيحي بنمط انتقالي، مستوحى من الطراز.',
    note: 'وصف مبسط. الاشتراطات الملزمة لأرضك تُراجع في أدلة العمارة السعودية الرسمية.',
    cta: 'اطلب تصميمًا بهذا الطراز',
    count: 'من 19 طرازًا في خريطة العمارة السعودية',
  },
  en: {
    choose: 'Choose your city to see its style',
    drawing: (style: string) => `Drawing of a two-storey villa with a roof room, in ${style}`,
    caption: 'Illustrative drawing in a transitional manner, inspired by the style.',
    note: 'A plain description. The binding rules for your plot are in the official Saudi Architecture guides.',
    cta: 'Request a design in this style',
    count: 'One of the 19 styles on the Saudi Architecture map',
  },
};

/** The hero: the visitor picks a city and the same villa changes its dress. */
export function StyleStage({ lang, children }: { lang: Locale; children: ReactNode }) {
  const [key, setKey] = useState<StyleKey>('najd');
  const [switched, setSwitched] = useState(false);
  const t = copy[lang];
  const style = getStyle(key);

  return (
    <div className="sky on-dark overflow-hidden text-surface">
      <div className="wrap grid gap-x-8 gap-y-6 pt-8 pb-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:grid-rows-[auto_1fr] lg:pt-10">
        <div className="lg:col-start-1 lg:row-start-1">{children}</div>

        <div className="self-end lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <figure>
            <div className="-mx-3 sm:mx-0">
              <Villa style={style} switched={switched} label={t.drawing(style.name[lang])} />
            </div>
            <figcaption className="mx-auto mt-1.5 w-fit bg-surface/90 px-3 py-0.5 text-center text-[0.8rem] text-pine">{t.caption}</figcaption>
          </figure>

          <fieldset className="on-light mt-3 border-t-4 border-survey bg-surface px-3 pt-1 pb-3 text-pine">
            <legend className="float-start mb-2 w-full pt-2 font-semibold">{t.choose}</legend>
            <div className="clear-both grid grid-cols-4 gap-1.5">
              {regionStyles.map((option) => (
                <label
                  key={option.key}
                  className="grid min-h-13 cursor-pointer place-items-center gap-1 border-[1.5px] border-field px-1 py-2 text-center text-[0.95rem] font-semibold has-checked:border-pine has-checked:bg-pine has-checked:text-surface has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-pine"
                >
                  <input
                    type="radio"
                    name="city-style"
                    value={option.key}
                    checked={option.key === key}
                    onChange={() => {
                      setSwitched(true);
                      setKey(option.key);
                    }}
                    className="sr-only"
                  />
                  <span aria-hidden="true" className="h-1.5 w-10" style={{ background: option.key === 'hejaz' ? option.palette.wood : option.palette.wall }} />
                  {option.cityName[lang]}
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div aria-live="polite" className="on-light self-start bg-surface px-5 pt-4 pb-5 text-pine lg:col-start-1 lg:row-start-2">
          <h2 className="font-display text-[1.3rem] font-extrabold">{style.name[lang]}</h2>
          <p className="text-[0.85rem] text-moss">{t.count}</p>
          <ul className="mt-3 grid gap-1.5 text-[0.96rem]">
            {style.traits[lang].map((trait) => (
              <li key={trait} className="flex items-baseline gap-2.5">
                <span aria-hidden="true" className="size-2 shrink-0 rotate-45" style={{ background: style.palette.accent }} />
                {trait}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[0.82rem] leading-relaxed text-moss">{t.note}</p>
          <Link href={`${localePath(lang, 'consultation')}?city=${style.city}`} className="link mt-2 inline-block">
            {t.cta}
          </Link>
        </div>
      </div>
    </div>
  );
}
