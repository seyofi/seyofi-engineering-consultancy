import type { Localized } from '@/lib/i18n';

export interface Option {
  value: string;
  label: Localized;
}

export const projectKinds: Option[] = [
  { value: 'villa', label: { ar: 'فيلا سكنية', en: 'Villa' } },
  { value: 'commercial', label: { ar: 'مبنى تجاري', en: 'Commercial building' } },
  { value: 'industrial', label: { ar: 'مستودع أو منشأة صناعية', en: 'Warehouse or industrial' } },
  { value: 'renovation', label: { ar: 'ترميم أو إضافة', en: 'Renovation or extension' } },
];

export const siteStates: Option[] = [
  { value: 'land', label: { ar: 'لدي أرض فقط', en: 'I have a plot only' } },
  { value: 'drawings', label: { ar: 'لدي مخططات', en: 'I have drawings' } },
  { value: 'building', label: { ar: 'لدي مبنى قائم', en: 'I have an existing building' } },
  { value: 'looking', label: { ar: 'أبحث عن أرض', en: 'I am still looking for a plot' } },
];

export const cities: Option[] = [
  { value: 'riyadh', label: { ar: 'الرياض', en: 'Riyadh' } },
  { value: 'jeddah', label: { ar: 'جدة', en: 'Jeddah' } },
  { value: 'makkah', label: { ar: 'مكة المكرمة', en: 'Makkah' } },
  { value: 'madinah', label: { ar: 'المدينة المنورة', en: 'Madinah' } },
  { value: 'dammam', label: { ar: 'الدمام', en: 'Dammam' } },
  { value: 'khobar', label: { ar: 'الخبر', en: 'Khobar' } },
  { value: 'ahsa', label: { ar: 'الأحساء', en: 'Al-Ahsa' } },
  { value: 'buraydah', label: { ar: 'بريدة', en: 'Buraydah' } },
  { value: 'abha', label: { ar: 'أبها', en: 'Abha' } },
  { value: 'tabuk', label: { ar: 'تبوك', en: 'Tabuk' } },
  { value: 'other', label: { ar: 'مدينة أخرى', en: 'Another city' } },
];

export const timings: Option[] = [
  { value: 'month', label: { ar: 'خلال شهر', en: 'Within a month' } },
  { value: 'quarter', label: { ar: 'خلال ثلاثة أشهر', en: 'Within three months' } },
  { value: 'later', label: { ar: 'لاحقًا، أستكشف الآن', en: 'Later, I am exploring' } },
];

export const topics: Option[] = [
  { value: 'general', label: { ar: 'سؤال عام', en: 'General question' } },
  { value: 'quote', label: { ar: 'عرض سعر', en: 'Fee proposal' } },
  { value: 'contractor', label: { ar: 'أنا مقاول وأريد التعاون', en: 'I am a contractor' } },
  { value: 'job', label: { ar: 'التوظيف', en: 'Careers' } },
];
