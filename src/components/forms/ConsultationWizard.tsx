'use client';

import Link from 'next/link';
import { type FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import { type ServiceKey, serviceKeys, services } from '@/content/services';
import { type Locale, localePath } from '@/lib/i18n';
import {
  type Consultation,
  type ConsultationStep,
  consultationSteps,
  type ErrorKey,
  type Errors,
  normalizeSaudiMobile,
  parseArea,
  validateConsultationStep,
} from '@/lib/validation';
import { DemoResult, ErrorSummary } from './feedback';
import { fieldId, SelectField, TextAreaField, TextField } from './Field';
import { useErrorFocus, useHydrated, useQuery } from './hooks';
import { errorMessages, formCopy } from './messages';
import { cities, type Option, projectKinds, siteStates, timings } from './options';

const form = 'consult';

const copy = {
  ar: {
    progress: (step: number, total: number) => `الخطوة ${step} من ${total}`,
    steps: { project: 'المشروع', site: 'الموقع', services: 'الخدمات', contact: 'التواصل', review: 'المراجعة' },
    titles: {
      project: 'ما المشروع؟',
      site: 'أين الموقع؟',
      services: 'ماذا تحتاج، ومتى؟',
      contact: 'كيف نرد عليك؟',
      review: 'راجع طلبك قبل الإرسال',
    },
    labels: {
      type: 'نوع المشروع',
      state: 'وضعك الآن',
      city: 'المدينة',
      district: 'الحي',
      area: 'مساحة الأرض أو المبنى (م²)',
      services: 'الخدمات المطلوبة',
      timing: 'متى تريد البدء؟',
      name: 'الاسم',
      mobile: 'رقم الجوال',
      email: 'البريد الإلكتروني',
      notes: 'ملاحظات',
      consent: 'الموافقة',
    },
    choose: 'اختر المدينة',
    consent: 'أوافق على استخدام بياناتي للرد على هذا الطلب فقط.',
    privacy: 'سياسة الخصوصية',
    newTab: '(تفتح في تبويب جديد)',
    next: 'التالي',
    back: 'السابق',
    toReview: 'ارجع إلى المراجعة',
    edit: 'عدّل',
    memory: 'تبقى إجاباتك في هذه الصفحة فقط، وتُمحى إن غادرتها أو حدّثتها.',
  },
  en: {
    progress: (step: number, total: number) => `Step ${step} of ${total}`,
    steps: { project: 'Project', site: 'Site', services: 'Services', contact: 'Contact', review: 'Review' },
    titles: {
      project: 'What is the project?',
      site: 'Where is it?',
      services: 'What do you need, and when?',
      contact: 'How do we reply?',
      review: 'Check your request before sending',
    },
    labels: {
      type: 'Project type',
      state: 'Where you are now',
      city: 'City',
      district: 'District',
      area: 'Plot or building area (m²)',
      services: 'Services needed',
      timing: 'When do you want to start?',
      name: 'Name',
      mobile: 'Mobile number',
      email: 'Email',
      notes: 'Notes',
      consent: 'Consent',
    },
    choose: 'Choose a city',
    consent: 'I agree to the use of my details to answer this request only.',
    privacy: 'Privacy policy',
    newTab: '(opens in a new tab)',
    next: 'Next',
    back: 'Back',
    toReview: 'Back to review',
    edit: 'Edit',
    memory: 'Your answers stay on this page and are cleared if you leave or reload it.',
  },
};

const empty: Consultation = {
  type: '',
  state: '',
  city: '',
  district: '',
  area: '',
  services: [],
  timing: '',
  name: '',
  mobile: '',
  email: '',
  notes: '',
  consent: false,
};

const labelOf = (options: Option[], value: string, lang: Locale) => options.find((option) => option.value === value)?.label[lang] ?? '';

/** A group of radios or checkboxes drawn as large selectable rows. */
function Choices({
  lang,
  name,
  legend,
  options,
  selected,
  error,
  multiple = false,
  onToggle,
}: {
  lang: Locale;
  name: string;
  legend: string;
  options: { value: string; label: string }[];
  selected: string[];
  error?: ErrorKey;
  multiple?: boolean;
  onToggle: (value: string) => void;
}) {
  const id = fieldId(form, name);
  return (
    <fieldset aria-describedby={error ? `${id}-error` : undefined}>
      <legend className="mb-2 font-bold">{legend}</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((option, index) => (
          <label key={option.value} className="flex min-h-12 cursor-pointer items-center gap-3 border-[1.5px] border-field px-3.5 py-2 has-checked:border-2 has-checked:border-pine has-checked:bg-paper">
            <input
              id={index === 0 ? id : undefined}
              type={multiple ? 'checkbox' : 'radio'}
              name={name}
              value={option.value}
              checked={selected.includes(option.value)}
              onChange={() => onToggle(option.value)}
              className="size-[18px] shrink-0"
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-[0.85rem] font-semibold text-survey">
          {errorMessages[lang][error]}
        </p>
      ) : null}
    </fieldset>
  );
}

export function ConsultationWizard({ lang }: { lang: Locale }) {
  const [values, setValues] = useState(empty);
  /* null until the visitor touches the list, so `?service=` can preselect one. */
  const [chosen, setChosen] = useState<string[] | null>(null);
  const [step, setStep] = useState<ConsultationStep>('project');
  const [cityTouched, setCityTouched] = useState(false);
  const [errors, setErrors] = useState<Errors<Consultation>>({});
  const [sent, setSent] = useState(false);
  /* True while one step is being corrected from the review. */
  const [editing, setEditing] = useState(false);
  const [summaryRef, focusSummary] = useErrorFocus();
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const hydrated = useHydrated();
  const query = useQuery();
  const t = copy[lang];

  const asked = new URLSearchParams(query).get('service');
  const preselected = asked && (serviceKeys as readonly string[]).includes(asked) ? [asked] : [];
  /* ?city= comes from the style picker on the home page. */
  const askedCity = new URLSearchParams(query).get('city');
  const fromQuery = !cityTouched && cities.some((city) => city.value === askedCity) ? askedCity! : null;
  const current: Consultation = { ...values, city: fromQuery ?? values.city, services: chosen ?? preselected };

  const index = consultationSteps.indexOf(step);

  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [step]);

  const show = useCallback((next: ConsultationStep) => {
    moved.current = true;
    setErrors({});
    setSent(false);
    setEditing(false);
    setStep(next);
  }, []);

  /* Each step is a history entry, so the browser's Back button (or the phone's
     back gesture) walks the steps instead of leaving and losing the answers. */
  useEffect(() => {
    const onPop = (event: PopStateEvent) => show(consultationSteps[Number(event.state?.consultStep ?? 0)] ?? 'project');
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [show]);

  const remember = (next: ConsultationStep) => window.history.pushState({ consultStep: consultationSteps.indexOf(next) }, '');

  function goTo(next: ConsultationStep) {
    remember(next);
    show(next);
  }

  const set = <K extends keyof Consultation>(name: K, value: Consultation[K]) => setValues((previous) => ({ ...previous, [name]: value }));

  const bind = (name: 'city' | 'district' | 'area' | 'name' | 'mobile' | 'email' | 'notes') => ({
    lang,
    form,
    name,
    label: t.labels[name],
    error: errors[name],
    value: values[name],
    onChange: (event: { target: { value: string } }) => set(name, event.target.value),
  });

  const toggleService = (value: string) =>
    setChosen(current.services.includes(value) ? current.services.filter((item) => item !== value) : [...current.services, value]);

  const serviceNames = (keys: string[]) =>
    keys.map((key) => services.find((service) => service.key === (key as ServiceKey))!.name[lang]).join(lang === 'ar' ? '، ' : ', ');

  /* What the office would receive, grouped by the step that collects it. */
  const summary: { step: ConsultationStep; rows: [string, string][] }[] = [
    {
      step: 'project',
      rows: [
        [t.labels.type, labelOf(projectKinds, current.type, lang)],
        [t.labels.state, labelOf(siteStates, current.state, lang)],
      ],
    },
    {
      step: 'site',
      rows: [
        [t.labels.city, labelOf(cities, current.city, lang)],
        [t.labels.district, current.district],
        [t.labels.area, current.area.trim() ? String(parseArea(current.area) ?? '') : ''],
      ],
    },
    {
      step: 'services',
      rows: [
        [t.labels.services, serviceNames(current.services)],
        [t.labels.timing, labelOf(timings, current.timing, lang)],
      ],
    },
    {
      step: 'contact',
      rows: [
        [t.labels.name, current.name],
        [t.labels.mobile, normalizeSaudiMobile(current.mobile) ?? ''],
        [t.labels.email, current.email],
        [t.labels.notes, current.notes],
      ],
    },
  ];

  function submit(event: FormEvent) {
    event.preventDefault();
    const found = validateConsultationStep(step, current);
    setErrors(found);
    if (Object.keys(found).length > 0) return focusSummary();
    if (editing) return window.history.back();
    if (step !== 'review') return goTo(consultationSteps[index + 1]!);
    // History navigation can reach the review without passing every check.
    const unfinished = consultationSteps.find((key) => Object.keys(validateConsultationStep(key, current)).length > 0);
    if (unfinished) return goTo(unfinished);
    remember('review');
    setSent(true);
  }

  if (sent) {
    return (
      <DemoResult
        lang={lang}
        rows={summary.flatMap((group) => group.rows)}
        onReset={() => {
          setValues(empty);
          setChosen([]);
          setCityTouched(true);
          goTo('project');
        }}
      />
    );
  }

  return (
    <div className="border-2 border-pine bg-surface">
      <ol aria-label={t.progress(index + 1, consultationSteps.length)} className="grid grid-cols-5 border-b-2 border-pine">
        {consultationSteps.map((key, position) => (
          <li
            key={key}
            aria-current={key === step ? 'step' : undefined}
            className={`border-e border-concrete px-1 py-2 text-center text-[0.78rem] leading-snug last:border-e-0 sm:text-[0.9rem] ${
              key === step ? 'bg-pine font-bold text-surface' : position < index ? 'bg-paper font-semibold' : 'text-moss'
            }`}
          >
            <span className="block">{position + 1}</span>
            <span className="max-sm:sr-only">{t.steps[key]}</span>
          </li>
        ))}
      </ol>

      <form onSubmit={submit} noValidate method="post" className="grid gap-5 p-5 sm:p-8">
        <div>
          <p className="text-[0.9rem] text-moss">{t.progress(index + 1, consultationSteps.length)}</p>
          <h2 ref={heading} tabIndex={-1} className="text-2xl font-bold">
            {t.titles[step]}
          </h2>
        </div>

        <ErrorSummary ref={summaryRef} lang={lang} form={form} errors={errors} labels={t.labels} />

        {step === 'project' ? (
          <>
            <Choices
              lang={lang}
              name="type"
              legend={t.labels.type}
              options={projectKinds.map((option) => ({ value: option.value, label: option.label[lang] }))}
              selected={[current.type]}
              error={errors.type}
              onToggle={(value) => set('type', value)}
            />
            <Choices
              lang={lang}
              name="state"
              legend={t.labels.state}
              options={siteStates.map((option) => ({ value: option.value, label: option.label[lang] }))}
              selected={[current.state]}
              error={errors.state}
              onToggle={(value) => set('state', value)}
            />
          </>
        ) : null}

        {step === 'site' ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField
              {...bind('city')}
              value={current.city}
              onChange={(event) => {
                setCityTouched(true);
                set('city', event.target.value);
              }}
            >
              <option value="">{t.choose}</option>
              {cities.map((city) => (
                <option key={city.value} value={city.value}>
                  {city.label[lang]}
                </option>
              ))}
            </SelectField>
            <TextField {...bind('district')} optional maxLength={60} />
            <TextField {...bind('area')} optional inputMode="decimal" dir="ltr" maxLength={12} />
          </div>
        ) : null}

        {step === 'services' ? (
          <>
            <Choices
              lang={lang}
              name="services"
              legend={t.labels.services}
              multiple
              options={services.map((service) => ({ value: service.key, label: service.name[lang] }))}
              selected={current.services}
              error={errors.services}
              onToggle={toggleService}
            />
            <Choices
              lang={lang}
              name="timing"
              legend={t.labels.timing}
              options={timings.map((option) => ({ value: option.value, label: option.label[lang] }))}
              selected={[current.timing]}
              error={errors.timing}
              onToggle={(value) => set('timing', value)}
            />
          </>
        ) : null}

        {step === 'contact' ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField {...bind('name')} autoComplete="name" maxLength={80} />
              <TextField {...bind('mobile')} type="tel" inputMode="tel" autoComplete="tel" placeholder="05XXXXXXXX" dir="ltr" maxLength={20} />
              <TextField {...bind('email')} optional type="email" autoComplete="email" dir="ltr" maxLength={120} />
              <TextAreaField {...bind('notes')} optional className="col-span-full" maxLength={600} />
            </div>
            <div>
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  id={fieldId(form, 'consent')}
                  type="checkbox"
                  checked={values.consent}
                  onChange={(event) => set('consent', event.target.checked)}
                  aria-invalid={errors.consent ? true : undefined}
                  aria-describedby={errors.consent ? `${fieldId(form, 'consent')}-error` : undefined}
                  className="mt-1.5 size-[18px] shrink-0"
                />
                <span>{t.consent}</span>
              </label>
              <p className="ms-[30px] text-[0.9rem]">
                <Link href={localePath(lang, 'privacy')} target="_blank" className="link">
                  {t.privacy}
                  <span className="sr-only"> {t.newTab}</span>
                </Link>
              </p>
              {errors.consent ? (
                <p id={`${fieldId(form, 'consent')}-error`} className="ms-[30px] text-[0.85rem] font-semibold text-survey">
                  {errorMessages[lang].consent}
                </p>
              ) : null}
            </div>
          </>
        ) : null}

        {step === 'review' ? (
          <div className="grid gap-4">
            {summary.map((group) => (
              <section key={group.step} className="border-[1.5px] border-pine">
                <div className="flex items-center justify-between gap-3 border-b-[1.5px] border-pine bg-paper px-4 py-1.5">
                  <h3 className="font-bold">{t.steps[group.step]}</h3>
                  <button
                    type="button"
                    onClick={() => {
                      goTo(group.step);
                      setEditing(true);
                    }}
                    className="link min-h-11 px-2"
                  >
                    {t.edit}
                    <span className="sr-only"> {t.steps[group.step]}</span>
                  </button>
                </div>
                <dl className="px-4">
                  {group.rows
                    .filter(([, value]) => value !== '')
                    .map(([label, value]) => (
                      <div key={label} className="grid grid-cols-[minmax(90px,1fr)_minmax(0,2fr)] gap-3 border-b border-concrete py-2 last:border-b-0">
                        <dt className="text-moss">{label}</dt>
                        <dd className="font-semibold break-words">
                          <bdi>{value}</bdi>
                        </dd>
                      </div>
                    ))}
                </dl>
              </section>
            ))}
          </div>
        ) : null}

        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className="btn btn-primary" disabled={!hydrated}>
            {editing ? t.toReview : step === 'review' ? formCopy[lang].send : t.next}
          </button>
          {index > 0 && !editing ? (
            <button type="button" className="btn" onClick={() => window.history.back()}>
              {t.back}
            </button>
          ) : null}
        </div>
        <p className="text-[0.88rem] text-moss">{t.memory}</p>
        <noscript>{formCopy[lang].noscript}</noscript>
      </form>
    </div>
  );
}
