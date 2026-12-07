'use client';

import { type FormEvent, useState } from 'react';
import type { Locale } from '@/lib/i18n';
import { type Errors, type Inquiry, normalizeSaudiMobile, validateInquiry } from '@/lib/validation';
import { DemoResult, ErrorSummary } from './feedback';
import { SelectField, TextAreaField, TextField } from './Field';
import { useErrorFocus, useHydrated } from './hooks';
import { formCopy } from './messages';
import { topics } from './options';

const labels = {
  ar: { name: 'الاسم', email: 'البريد الإلكتروني', mobile: 'رقم الجوال', topic: 'الموضوع', message: 'رسالتك' },
  en: { name: 'Name', email: 'Email', mobile: 'Mobile number', topic: 'Topic', message: 'Your message' },
};

const empty: Inquiry = { name: '', email: '', mobile: '', topic: 'general', message: '' };

export function InquiryForm({ lang }: { lang: Locale }) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors<Inquiry>>({});
  const [sent, setSent] = useState(false);
  const [summaryRef, focusSummary] = useErrorFocus();
  const hydrated = useHydrated();
  const t = labels[lang];
  const form = 'inquiry';

  const bind = (name: keyof Inquiry) => ({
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
    const found = validateInquiry(values);
    setErrors(found);
    if (Object.keys(found).length > 0) focusSummary();
    else setSent(true);
  }

  if (sent) {
    return (
      <DemoResult
        lang={lang}
        rows={[
          [t.name, values.name],
          [t.email, values.email],
          [t.mobile, normalizeSaudiMobile(values.mobile) ?? ''],
          [t.topic, topics.find((topic) => topic.value === values.topic)!.label[lang]],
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
    <form onSubmit={submit} noValidate method="post" className="grid grid-cols-1 content-start gap-4 border-2 border-pine bg-surface p-5 sm:grid-cols-2 sm:p-7">
      <ErrorSummary ref={summaryRef} lang={lang} form={form} errors={errors} labels={t} />
      <TextField {...bind('name')} autoComplete="name" maxLength={80} />
      <TextField {...bind('email')} type="email" autoComplete="email" dir="ltr" maxLength={120} />
      <TextField {...bind('mobile')} optional type="tel" inputMode="tel" autoComplete="tel" placeholder="05XXXXXXXX" dir="ltr" maxLength={20} />
      <SelectField {...bind('topic')}>
        {topics.map((topic) => (
          <option key={topic.value} value={topic.value}>
            {topic.label[lang]}
          </option>
        ))}
      </SelectField>
      <TextAreaField {...bind('message')} className="col-span-full" maxLength={1000} />
      <div className="col-span-full">
        <button type="submit" className="btn btn-primary" disabled={!hydrated}>
          {formCopy[lang].send}
        </button>
      </div>
      <noscript className="col-span-full">{formCopy[lang].noscript}</noscript>
    </form>
  );
}
