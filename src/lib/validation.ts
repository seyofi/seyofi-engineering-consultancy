export type ErrorKey = 'required' | 'mobile' | 'email' | 'area' | 'tooShort' | 'pick' | 'consent';
export type Errors<T> = Partial<Record<keyof T, ErrorKey>>;

/** Converts Arabic-Indic and Persian digits so people can type with any keyboard. */
export function toAsciiDigits(value: string): string {
  return value
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0));
}

/** Returns a Saudi mobile as `+9665XXXXXXXX`, or null when it is not one. */
export function normalizeSaudiMobile(value: string): string | null {
  const compact = toAsciiDigits(value).replace(/[\s\-().‎‏]/g, '');
  const match = /^(?:(?:\+|00)?966)?0?(5\d{8})$/.exec(compact);
  return match ? `+966${match[1]}` : null;
}

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

/** Plot or built area in square metres. */
export function parseArea(value: string): number | null {
  const compact = toAsciiDigits(value).replace(/[\s,٬]/g, '').replace('٫', '.');
  if (!/^\d+(\.\d+)?$/.test(compact)) return null;
  const area = Number(compact);
  return area > 0 && area <= 1_000_000 ? area : null;
}

const blank = (value: string) => value.trim() === '';

export interface QuickRequest {
  name: string;
  mobile: string;
  type: string;
  city: string;
  message: string;
}

export function validateQuickRequest(values: QuickRequest): Errors<QuickRequest> {
  const errors: Errors<QuickRequest> = {};
  if (blank(values.name)) errors.name = 'required';
  if (blank(values.mobile)) errors.mobile = 'required';
  else if (!normalizeSaudiMobile(values.mobile)) errors.mobile = 'mobile';
  if (blank(values.city)) errors.city = 'required';
  return errors;
}

export interface Inquiry {
  name: string;
  email: string;
  mobile: string;
  topic: string;
  message: string;
}

export function validateInquiry(values: Inquiry): Errors<Inquiry> {
  const errors: Errors<Inquiry> = {};
  if (blank(values.name)) errors.name = 'required';
  if (blank(values.email)) errors.email = 'required';
  else if (!isEmail(values.email)) errors.email = 'email';
  if (!blank(values.mobile) && !normalizeSaudiMobile(values.mobile)) errors.mobile = 'mobile';
  if (blank(values.message)) errors.message = 'required';
  else if (values.message.trim().length < 10) errors.message = 'tooShort';
  return errors;
}

export interface Consultation {
  type: string;
  state: string;
  city: string;
  district: string;
  area: string;
  services: string[];
  timing: string;
  name: string;
  mobile: string;
  email: string;
  notes: string;
  consent: boolean;
}

export const consultationSteps = ['project', 'site', 'services', 'contact', 'review'] as const;
export type ConsultationStep = (typeof consultationSteps)[number];

export function validateConsultationStep(step: ConsultationStep, values: Consultation): Errors<Consultation> {
  const errors: Errors<Consultation> = {};
  if (step === 'project') {
    if (!values.type) errors.type = 'pick';
    if (!values.state) errors.state = 'pick';
  }
  if (step === 'site') {
    if (!values.city) errors.city = 'pick';
    if (!blank(values.area) && parseArea(values.area) === null) errors.area = 'area';
  }
  if (step === 'services') {
    if (values.services.length === 0) errors.services = 'pick';
    if (!values.timing) errors.timing = 'pick';
  }
  if (step === 'contact') {
    if (blank(values.name)) errors.name = 'required';
    if (blank(values.mobile)) errors.mobile = 'required';
    else if (!normalizeSaudiMobile(values.mobile)) errors.mobile = 'mobile';
    if (!blank(values.email) && !isEmail(values.email)) errors.email = 'email';
    if (!values.consent) errors.consent = 'consent';
  }
  return errors;
}
