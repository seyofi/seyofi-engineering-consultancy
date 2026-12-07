'use client';

import { type Ref, useEffect, useRef } from 'react';
import type { Locale } from '@/lib/i18n';
import type { ErrorKey } from '@/lib/validation';
import { fieldId } from './Field';
import { errorMessages, formCopy } from './messages';

/** Listed at the top of the form and focused after a failed submit. */
export function ErrorSummary({
  lang,
  form,
  errors,
  labels,
  ref,
}: {
  lang: Locale;
  form: string;
  errors: Record<string, ErrorKey | undefined>;
  labels: Record<string, string>;
  ref: Ref<HTMLDivElement>;
}) {
  const entries = Object.entries(errors).filter((entry): entry is [string, ErrorKey] => Boolean(entry[1]));
  if (entries.length === 0) return null;
  return (
    <div ref={ref} tabIndex={-1} role="alert" className="col-span-full border-2 border-survey bg-tint px-4 py-3">
      <p className="font-bold">{formCopy[lang].errorTitle}</p>
      <ul className="mt-1 text-[0.93rem]">
        {entries.map(([name, error]) => (
          <li key={name}>
            <a href={`#${fieldId(form, name)}`} className="underline underline-offset-4">
              {labels[name]}: {errorMessages[lang][error]}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Says plainly that nothing was sent, and shows what a real site would receive. */
export function DemoResult({
  lang,
  rows,
  onReset,
  headingLevel = 2,
}: {
  lang: Locale;
  rows: [string, string][];
  onReset: () => void;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const t = formCopy[lang];
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => heading.current?.focus(), []);

  return (
    <div className="on-light border-2 border-survey bg-surface p-6 text-pine">
      <Heading ref={heading} tabIndex={-1} className="text-xl font-bold">
        {t.demoTitle}
      </Heading>
      <p className="mt-2">{t.demoBody}</p>
      <p className="mt-4 font-semibold">{t.sentWould}</p>
      <dl className="mt-2 border-t border-concrete">
        {rows
          .filter(([, value]) => value.trim() !== '')
          .map(([label, value]) => (
            <div key={label} className="grid grid-cols-[minmax(90px,1fr)_minmax(0,2fr)] gap-3 border-b border-concrete py-2">
              <dt className="text-moss">{label}</dt>
              <dd className="font-semibold break-words">
                <bdi>{value}</bdi>
              </dd>
            </div>
          ))}
      </dl>
      <button type="button" onClick={onReset} className="btn btn-small mt-5">
        {t.again}
      </button>
    </div>
  );
}
