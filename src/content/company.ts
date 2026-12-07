/** The company is fictional. Roles are shown instead of invented people. */
import type { Localized } from '@/lib/i18n';

export type RoleKey = 'lead' | 'structural' | 'mep' | 'site';

export const team: { key: RoleKey; role: Localized; summary: Localized; owns: Localized<string[]> }[] = [
  {
    key: 'lead',
    role: { ar: 'مدير المشروع', en: 'Project lead' },
    summary: {
      ar: 'مهندس معماري، وهو نقطة تواصلك الوحيدة من أول زيارة.',
      en: 'An architect, your single contact from the first visit.',
    },
    owns: { ar: ['برنامج المساحات', 'المخططات المعمارية', 'مواعيد التسليم'], en: ['Space programme', 'Architectural drawings', 'Delivery dates'] },
  },
  {
    key: 'structural',
    role: { ar: 'المهندس الإنشائي', en: 'Structural engineer' },
    summary: {
      ar: 'يصمم الأساسات والهيكل ويراجع الحديد قبل الصب.',
      en: 'Designs foundations and frame, checks rebar before pours.',
    },
    owns: { ar: ['تقرير التربة', 'المذكرة الحسابية', 'استلام الحديد'], en: ['Soil report', 'Calculation note', 'Rebar inspection'] },
  },
  {
    key: 'mep',
    role: { ar: 'مهندس الكهروميكانيكا', en: 'MEP engineer' },
    summary: {
      ar: 'ينسق الكهرباء والتكييف والسباكة مع الإنشائي.',
      en: 'Coordinates power, cooling and plumbing with structure.',
    },
    owns: { ar: ['أحمال الكهرباء والتكييف', 'مسارات التمديدات'], en: ['Power and cooling loads', 'Service routes'] },
  },
  {
    key: 'site',
    role: { ar: 'مهندس الموقع', en: 'Site engineer' },
    summary: {
      ar: 'يزور الموقع ويكتب تقرير كل زيارة بالصور.',
      en: 'Visits the site and reports each visit with photos.',
    },
    owns: { ar: ['تقارير الزيارات', 'قائمة الملاحظات', 'محضر التسليم'], en: ['Visit reports', 'Snag list', 'Handover record'] },
  },
];

export const commitments: { title: Localized; body: Localized }[] = [
  {
    title: { ar: 'عرض مكتوب قبل أي رسوم', en: 'A written offer before any fee' },
    body: {
      ar: 'النطاق والرسوم ومواعيد التسليم في ورقة واحدة توافق عليها أو ترفضها.',
      en: 'Scope, fee and delivery dates on one page that you accept or decline.',
    },
  },
  {
    title: { ar: 'اعتمادك بين كل مرحلتين', en: 'Your approval between stages' },
    body: {
      ar: 'لا ننتقل إلى مرحلة قبل أن تعتمد التي قبلها.',
      en: 'We don’t start a stage until you have approved the one before.',
    },
  },
  {
    title: { ar: 'مستنداتك تبقى معك', en: 'The documents are yours' },
    body: {
      ar: 'كل خدمة تنتهي بملفات تستلمها وتقدر تعرضها على غيرنا.',
      en: 'Every service ends in files you keep and can show to anyone else.',
    },
  },
  {
    title: { ar: 'نقول لا حين يلزم', en: 'We say no when we should' },
    body: {
      ar: 'إن كان الطلب غير آمن إنشائيًا نشرح السبب ونقترح بديلًا.',
      en: 'If a request is structurally unsafe, we explain why and offer another way.',
    },
  },
];
