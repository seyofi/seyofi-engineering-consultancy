import type { Localized } from '@/lib/i18n';

export const serviceKeys = ['soil', 'arch', 'structure', 'mep', 'roof', 'supervision'] as const;
export type ServiceKey = (typeof serviceKeys)[number];

export interface Service {
  key: ServiceKey;
  /** Elevation shown in the building section; supervision spans all of them. */
  level: string;
  name: Localized;
  summary: Localized;
  deliverables: Localized<string[]>;
  /** Slug of an illustrative project that used this service. */
  example: string;
  needed: Localized;
  from: Localized;
}

/** Ordered from the ground up, as the services list reads. */
export const services: Service[] = [
  {
    key: 'soil',
    example: 'roof-extension',
    level: '−3.00',
    name: { ar: 'التربة والأساسات', en: 'Soil and foundations' },
    summary: {
      ar: 'نبدأ بجسّات التربة، ونحدد نوع الأساس المناسب قبل أي رسم.',
      en: 'We start with soil borings and settle the foundation type before any drawing.',
    },
    deliverables: {
      ar: ['تقرير فحص التربة', 'توصية نوع الأساس'],
      en: ['Soil investigation report', 'Foundation recommendation'],
    },
    needed: {
      ar: 'قبل التصميم، وعند شراء أرض لا تعرف طبيعة تربتها، أو قبل إضافة دور فوق مبنى قائم.',
      en: 'Before design, when buying a plot with unknown ground, or before adding a floor to an existing building.',
    },
    from: {
      ar: 'كروكي الأرض وموقعها، وإمكانية دخول معدة الحفر.',
      en: 'The plot sketch and location, and access for the drilling rig.',
    },
  },
  {
    key: 'arch',
    example: 'twin-houses',
    level: '±0.00',
    name: { ar: 'التصميم المعماري', en: 'Architecture' },
    summary: {
      ar: 'توزيع الفراغات والواجهات حسب أسلوب سكنك وعملك واشتراطات الحي.',
      en: 'Layouts and façades shaped around how you live or work, and the district rules.',
    },
    deliverables: {
      ar: ['مخططات الأدوار والواجهات', 'منظور ثلاثي الأبعاد', 'ملف رخصة البناء'],
      en: ['Floor plans and elevations', '3D views', 'Building permit set'],
    },
    needed: {
      ar: 'عند بناء جديد، أو تغيير استخدام مبنى، أو إعادة توزيع فراغاته.',
      en: 'For a new building, a change of use, or a new interior layout.',
    },
    from: {
      ar: 'صورة الصك أو الكروكي، وعدد أفراد الأسرة أو الموظفين، وأمثلة تعجبك.',
      en: 'The deed or plot sketch, how many people will use it, and examples you like.',
    },
  },
  {
    key: 'structure',
    example: 'office-building',
    level: '+4.00',
    name: { ar: 'الهيكل الإنشائي', en: 'Structure' },
    summary: {
      ar: 'حساب الأحمال ورسومات الحديد والخرسانة، مع جدول كميات.',
      en: 'Load calculations, reinforcement drawings and a bill of quantities.',
    },
    deliverables: {
      ar: ['المخططات الإنشائية', 'المذكرة الحسابية', 'جدول الكميات'],
      en: ['Structural drawings', 'Calculation note', 'Bill of quantities'],
    },
    needed: {
      ar: 'مع كل تصميم جديد، وعند إزالة جدار أو إضافة دور أو ظهور تشققات.',
      en: 'With every new design, and before removing a wall, adding a floor, or when cracks appear.',
    },
    from: {
      ar: 'المخططات المعمارية، وتقرير التربة، ومخططات المبنى القائم إن وجدت.',
      en: 'Architectural drawings, the soil report, and existing drawings if any.',
    },
  },
  {
    key: 'mep',
    example: 'courtyard-villa',
    level: '+8.00',
    name: { ar: 'الكهرباء والميكانيكا', en: 'Electrical and mechanical' },
    summary: {
      ar: 'الأحمال الكهربائية والتكييف والسباكة منسقة مع الهيكل قبل التنفيذ.',
      en: 'Power, cooling and plumbing coordinated with the structure before site work.',
    },
    deliverables: {
      ar: ['مخططات الكهرباء والسباكة', 'حساب أحمال التكييف'],
      en: ['Electrical and plumbing drawings', 'Cooling load calculation'],
    },
    needed: {
      ar: 'قبل صب أول سقف، حتى لا تُكسر الخرسانة لتمرير ما نُسي.',
      en: 'Before the first slab is poured, so nothing has to be drilled through later.',
    },
    from: {
      ar: 'المخططات المعمارية، والأجهزة الكبيرة التي تنوي تركيبها.',
      en: 'Architectural drawings and the large equipment you plan to install.',
    },
  },
  {
    key: 'roof',
    example: 'cold-store',
    level: '+12.00',
    name: { ar: 'السطح والغلاف الخارجي', en: 'Roof and envelope' },
    summary: {
      ar: 'العزل المائي والحراري وتصريف الأمطار وتفاصيل الواجهة.',
      en: 'Waterproofing, insulation, drainage and façade details.',
    },
    deliverables: {
      ar: ['تفاصيل العزل', 'جدول مواد الواجهة'],
      en: ['Insulation details', 'Façade material schedule'],
    },
    needed: {
      ar: 'مع التصميم التفصيلي، أو عند تسرب الماء وارتفاع فاتورة التكييف.',
      en: 'During detailed design, or when there are leaks and high cooling bills.',
    },
    from: {
      ar: 'المخططات، وصور السطح والواجهات للمباني القائمة.',
      en: 'The drawings, plus roof and façade photos for existing buildings.',
    },
  },
  {
    key: 'supervision',
    example: 'street-shops',
    level: '−3.00 → +12.00',
    name: { ar: 'الإشراف على التنفيذ', en: 'Site supervision' },
    summary: {
      ar: 'زيارات موثقة بالصور، واستلام كل مرحلة قبل أن تبدأ التي بعدها.',
      en: 'Photo-logged visits, with each stage accepted before the next one starts.',
    },
    deliverables: {
      ar: ['تقرير لكل زيارة بالصور', 'قوائم الملاحظات ومتابعتها', 'محضر تسليم'],
      en: ['A photo report for every visit', 'Snag lists and follow-up', 'Handover record'],
    },
    needed: {
      ar: 'طوال التنفيذ، من الحفر حتى استلام المفتاح.',
      en: 'Throughout construction, from excavation to handover.',
    },
    from: {
      ar: 'المخططات المعتمدة، وعقد المقاول، والجدول الزمني.',
      en: 'Approved drawings, the contractor’s agreement and the programme.',
    },
  },
];

export const getService = (key: ServiceKey) => services.find((service) => service.key === key)!;
