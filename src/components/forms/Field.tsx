'use client';

import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import type { Locale } from '@/lib/i18n';
import type { ErrorKey } from '@/lib/validation';
import { errorMessages, formCopy } from './messages';

interface Common {
  lang: Locale;
  name: string;
  /** Prefix that keeps ids unique when a page holds more than one form. */
  form: string;
  label: string;
  error?: ErrorKey;
  optional?: boolean;
  className?: string;
}

export const fieldId = (form: string, name: string) => `${form}-${name}`;

function Wrapper({ lang, name, form, label, error, optional, className = '', children }: Common & { children: ReactNode }) {
  const id = fieldId(form, name);
  return (
    <div className={`grid content-start gap-1 ${className}`}>
      <label htmlFor={id} className="text-[0.93rem] font-medium">
        {label}
        {optional ? <span className="font-normal text-moss"> ({formCopy[lang].optional})</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-[0.85rem] font-semibold text-survey">
          {errorMessages[lang][error]}
        </p>
      ) : null}
    </div>
  );
}

const describe = (form: string, name: string, error?: ErrorKey) => ({
  id: fieldId(form, name),
  name,
  'aria-invalid': error ? true : undefined,
  'aria-describedby': error ? `${fieldId(form, name)}-error` : undefined,
});

type Native<T> = Omit<T, 'name' | 'form' | 'id' | 'className'>;

export function TextField({ lang, name, form, label, error, optional, className, ...input }: Common & Native<InputHTMLAttributes<HTMLInputElement>>) {
  return (
    <Wrapper {...{ lang, name, form, label, error, optional, className }}>
      <input className="field" aria-required={!optional} {...describe(form, name, error)} {...input} />
    </Wrapper>
  );
}

export function SelectField({ lang, name, form, label, error, optional, className, children, ...select }: Common & Native<SelectHTMLAttributes<HTMLSelectElement>>) {
  return (
    <Wrapper {...{ lang, name, form, label, error, optional, className }}>
      <select className="field" aria-required={!optional} {...describe(form, name, error)} {...select}>
        {children}
      </select>
    </Wrapper>
  );
}

export function TextAreaField({ lang, name, form, label, error, optional, className, ...area }: Common & Native<TextareaHTMLAttributes<HTMLTextAreaElement>>) {
  return (
    <Wrapper {...{ lang, name, form, label, error, optional, className }}>
      <textarea className="field min-h-[110px] resize-y" aria-required={!optional} {...describe(form, name, error)} {...area} />
    </Wrapper>
  );
}
