'use client';

import { type FormEvent, useState } from 'react';
import type { Locale } from '@/lib/i18n';
import { type Errors, normalizeSaudiMobile, type QuickRequest, validateQuickRequest } from '@/lib/validation';
import { DemoResult, ErrorSummary } from './feedback';
import { SelectField, TextAreaField, TextField } from './Field';
import { useErrorFocus, useHydrated } from './hooks';
import { formCopy } from './messages';
import { projectKinds } from './options';

const labels = {
  ar: { name: 'الاسم', mobile: 'رقم الجوال', type: 'نوع المشروع', city: 'المدينة', message: 'ماذا تحتاج؟' },
  en: { name: 'Name', mobile: 'Mobile number', type: 'Project type', city: 'City', message: 'What do you need?' },
};

const empty: QuickRequest = { name: '', mobile: '', type: 'villa', city: '', message: '' };

/** The short request on the home page. */
export function QuickRequestForm({ lang }: { lang: Locale }) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors<QuickRequest>>({});
  const [sent, setSent] = useState(false);
  const [summaryRef, focusSummary] = useErrorFocus();
  const hydrated = useHydrated();
  const t = labels[lang];
  const form = 'quick';

  const bind = (name: keyof QuickRequest) => ({
    lang,
    form,
    name,
    label: t[name],
    error: errors[name],
    value: values[name],
    onChange: (event: { target: { value: string } }) => setValues((current) => ({ ...current, [name]: event.target.value })),
  });

  function submit(event: FormEvent) {
    event.preventDefault();
    const found = validateQuickRequest(values);
    setErrors(found);
    if (Object.keys(found).length > 0) focusSummary();
    else setSent(true);
  }

  if (sent) {
    const type = projectKinds.find((kind) => kind.value === values.type)!.label[lang];
    return (
      <DemoResult
        lang={lang}
        headingLevel={3}
        rows={[
          [t.name, values.name],
          [t.mobile, normalizeSaudiMobile(values.mobile) ?? ''],
          [t.type, type],
          [t.city, values.city],
          [t.message, values.message],
        ]}
        onReset={() => {
          setValues(empty);
          setSent(false);
        }}
      />
    );
  }

  return (
    <form onSubmit={submit} noValidate method="post" className="on-light grid grid-cols-1 content-start gap-4 bg-surface p-5 text-pine sm:grid-cols-2 sm:p-7">
      <ErrorSummary ref={summaryRef} lang={lang} form={form} errors={errors} labels={t} />
      <TextField {...bind('name')} autoComplete="name" maxLength={80} />
      <TextField {...bind('mobile')} type="tel" inputMode="tel" autoComplete="tel" placeholder="05XXXXXXXX" dir="ltr" maxLength={20} />
      <SelectField {...bind('type')}>
        {projectKinds.map((kind) => (
          <option key={kind.value} value={kind.value}>
            {kind.label[lang]}
          </option>
        ))}
      </SelectField>
      <TextField {...bind('city')} autoComplete="address-level2" maxLength={60} />
      <TextAreaField {...bind('message')} optional className="col-span-full" maxLength={600} />
      <div className="col-span-full">
        <button type="submit" className="btn btn-primary" disabled={!hydrated}>
          {formCopy[lang].send}
        </button>
      </div>
      <noscript className="col-span-full">{formCopy[lang].noscript}</noscript>
    </form>
  );
}
