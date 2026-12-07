/**
 * Every project here is invented to demonstrate the site. None is a real
 * client or building, and no results or savings are claimed.
 */
import type { Localized } from '@/lib/i18n';
import type { ServiceKey } from './services';

export const projectTypes = ['residential', 'commercial', 'industrial', 'renovation'] as const;
export type ProjectType = (typeof projectTypes)[number];

export const projectCities = ['riyadh', 'jeddah', 'dammam', 'khobar', 'abha'] as const;
export type ProjectCity = (typeof projectCities)[number];

export const typeLabels: Record<ProjectType, Localized> = {
  residential: { ar: 'سكني', en: 'Residential' },
  commercial: { ar: 'تجاري', en: 'Commercial' },
  industrial: { ar: 'صناعي', en: 'Industrial' },
  renovation: { ar: 'ترميم وإضافة', en: 'Renovation and extension' },
};

export const cityLabels: Record<ProjectCity, Localized> = {
  riyadh: { ar: 'الرياض', en: 'Riyadh' },
  jeddah: { ar: 'جدة', en: 'Jeddah' },
  dammam: { ar: 'الدمام', en: 'Dammam' },
  khobar: { ar: 'الخبر', en: 'Khobar' },
  abha: { ar: 'أبها', en: 'Abha' },
};

/** Plan background per city: Najd clay, Hejaz blue, east-coast green, highland red. */
export const cityTile: Record<ProjectCity, string> = { riyadh: '#8f5a32', jeddah: '#22647a', dammam: '#24604f', khobar: '#24604f', abha: '#8c3a2c' };

export type PlanKey = 'villa' | 'office' | 'store' | 'extension' | 'shops' | 'duplex';

export interface Project {
  slug: string;
  plan: PlanKey;
  type: ProjectType;
  city: ProjectCity;
  /** Built area in square metres. */
  area: number;
  services: ServiceKey[];
  name: Localized;
  scope: Localized;
  brief: Localized;
  challenge: Localized;
  work: Localized<string[]>;
  handover: Localized<string[]>;
}

export const projects: Project[] = [
  {
    slug: 'courtyard-villa',
    plan: 'villa',
    type: 'residential',
    city: 'riyadh',
    area: 420,
    services: ['soil', 'arch', 'structure', 'mep', 'supervision'],
    name: { ar: 'فيلا الفناء', en: 'Courtyard villa' },
    scope: { ar: 'تصميم وإشراف', en: 'Design and supervision' },
    brief: {
      ar: 'أسرة تريد بيتًا يطل على الداخل، بخصوصية كاملة ومجلس مستقل المدخل.',
      en: 'A family wanted a house that looks inwards, fully private, with a separate entrance to the majlis.',
    },
    challenge: {
      ar: 'أرض محاطة بالجيران من ثلاث جهات، فلا نوافذ كبيرة نحو الخارج.',
      en: 'Neighbours on three sides ruled out large outward-facing windows.',
    },
    work: {
      ar: [
        'فناء مظلل في الوسط تفتح عليه غرف المعيشة.',
        'مدخلان منفصلان للأسرة والضيوف.',
        'تنسيق مجاري التكييف مع الأسقف قبل الصب.',
        'استلام كل مرحلة في الموقع بتقرير مصور.',
      ],
      en: [
        'A shaded central courtyard that the living spaces open onto.',
        'Separate entrances for family and guests.',
        'Ducts coordinated with the slabs before pouring.',
        'Each stage accepted on site with a photo report.',
      ],
    },
    handover: {
      ar: ['المخططات المعتمدة', 'تقارير الزيارات', 'محضر التسليم'],
      en: ['Approved drawings', 'Visit reports', 'Handover record'],
    },
  },
  {
    slug: 'office-building',
    plan: 'office',
    type: 'commercial',
    city: 'dammam',
    area: 1850,
    services: ['soil', 'arch', 'structure', 'mep', 'roof'],
    name: { ar: 'مبنى مكاتب صغير', en: 'Small office building' },
    scope: { ar: 'تصميم تفصيلي', en: 'Detailed design' },
    brief: {
      ar: 'مالك يريد مكاتب يؤجرها كاملة أو مقسمة دون هدم.',
      en: 'The owner wanted floors that can be let whole or split without demolition.',
    },
    challenge: {
      ar: 'تربة قريبة من البحر، ومرونة التقسيم تعني أعمدة قليلة داخل المساحة.',
      en: 'Coastal ground, and flexible floors meant very few internal columns.',
    },
    work: {
      ar: [
        'توصية أساسات مبنية على تقرير التربة.',
        'شبكة أعمدة تترك المساحة المكتبية مفتوحة.',
        'أنظمة كهرباء وتكييف مقسمة لكل مستأجر محتمل.',
        'تفاصيل عزل وواجهة تناسب الرطوبة العالية.',
      ],
      en: [
        'A foundation recommendation based on the soil report.',
        'A column grid that keeps the office floor open.',
        'Power and cooling split per possible tenant.',
        'Insulation and façade details for high humidity.',
      ],
    },
    handover: {
      ar: ['مخططات الرخصة', 'المذكرة الحسابية', 'جدول الكميات'],
      en: ['Permit drawings', 'Calculation note', 'Bill of quantities'],
    },
  },
  {
    slug: 'cold-store',
    plan: 'store',
    type: 'industrial',
    city: 'jeddah',
    area: 2400,
    services: ['supervision', 'roof'],
    name: { ar: 'مستودع مبرد', en: 'Cold storage warehouse' },
    scope: { ar: 'إشراف على التنفيذ', en: 'Site supervision' },
    brief: {
      ar: 'منشأة لديها مخططات جاهزة وتريد من يراقب المقاول نيابة عنها.',
      en: 'A business with finished drawings wanted someone to watch the contractor on its behalf.',
    },
    challenge: {
      ar: 'أي فجوة في العزل تعني فقدان البرودة وارتفاع كلفة التشغيل.',
      en: 'Any gap in the insulation means lost cooling and higher running costs.',
    },
    work: {
      ar: [
        'مراجعة المخططات قبل بدء المقاول وتسجيل التعارضات.',
        'فحص وصلات الألواح العازلة قبل تغطيتها.',
        'مطابقة المواد الموردة مع المواصفات.',
        'قائمة ملاحظات تُغلق قبل التسليم.',
      ],
      en: [
        'A drawing review before work started, with clashes logged.',
        'Insulated panel joints checked before being covered.',
        'Delivered materials checked against the specification.',
        'A snag list closed before handover.',
      ],
    },
    handover: {
      ar: ['تقارير الزيارات', 'سجل الملاحظات', 'محضر التسليم'],
      en: ['Visit reports', 'Snag log', 'Handover record'],
    },
  },
  {
    slug: 'roof-extension',
    plan: 'extension',
    type: 'renovation',
    city: 'riyadh',
    area: 160,
    services: ['soil', 'structure', 'arch', 'roof'],
    name: { ar: 'إضافة دور علوي', en: 'Rooftop extension' },
    scope: { ar: 'دراسة إنشائية وتصميم', en: 'Structural study and design' },
    brief: {
      ar: 'ملحق علوي لابن متزوج فوق بيت قائم، والأسرة تبقى ساكنة أثناء العمل.',
      en: 'An upper flat for a married son on top of an occupied family house.',
    },
    challenge: {
      ar: 'لا مخططات إنشائية للمبنى القديم، ولا يُعرف ما يتحمله.',
      en: 'No structural drawings survived, so the existing capacity was unknown.',
    },
    work: {
      ar: [
        'رفع المبنى القائم وفحص الأعمدة والأساسات.',
        'حساب الأحمال الإضافية قبل رسم أي غرفة.',
        'جدران خفيفة ودرج خارجي مستقل.',
        'إعادة عزل السطح الجديد وتصريف مياهه.',
      ],
      en: [
        'A measured survey, with columns and footings inspected.',
        'Extra loads checked before any room was drawn.',
        'Lightweight walls and an independent external stair.',
        'New roof waterproofing and drainage.',
      ],
    },
    handover: {
      ar: ['تقرير تقييم المبنى القائم', 'المخططات', 'تفاصيل العزل'],
      en: ['Existing building assessment', 'Drawings', 'Insulation details'],
    },
  },
  {
    slug: 'street-shops',
    plan: 'shops',
    type: 'commercial',
    city: 'abha',
    area: 640,
    services: ['soil', 'arch', 'structure', 'mep', 'supervision'],
    name: { ar: 'محلات على شارع الحي', en: 'Neighbourhood shop row' },
    scope: { ar: 'تصميم وإشراف', en: 'Design and supervision' },
    brief: {
      ar: 'خمسة محلات صغيرة للإيجار بمواقف أمامية وواجهة موحدة.',
      en: 'Five small shops to let, with front parking and one consistent façade.',
    },
    challenge: {
      ar: 'أرض مائلة وأمطار غزيرة، فلا بد من منع الماء عن المحلات.',
      en: 'A sloping site with heavy rain, so water had to be kept out of the shops.',
    },
    work: {
      ar: [
        'مناسيب أرضية متدرجة تتبع ميل الشارع.',
        'تصريف أمطار للمواقف قبل الأرصفة.',
        'عداد ومدخل خدمة مستقل لكل محل.',
        'زيارات إشراف في مراحل الأساس والسقف والعزل.',
      ],
      en: [
        'Stepped floor levels that follow the street.',
        'Parking drainage that catches water before the pavement.',
        'A separate meter and service entry for each shop.',
        'Site visits at footing, slab and waterproofing stages.',
      ],
    },
    handover: {
      ar: ['المخططات المعتمدة', 'تقارير الزيارات', 'محضر التسليم'],
      en: ['Approved drawings', 'Visit reports', 'Handover record'],
    },
  },
  {
    slug: 'twin-houses',
    plan: 'duplex',
    type: 'residential',
    city: 'khobar',
    area: 560,
    services: ['arch', 'structure', 'mep'],
    name: { ar: 'بيتان متلاصقان', en: 'Pair of attached houses' },
    scope: { ar: 'تصميم', en: 'Design' },
    brief: {
      ar: 'أخوان يبنيان معًا على أرض واحدة، ويريد كل منهما بيتًا مستقلًا تمامًا.',
      en: 'Two brothers building on one plot, each wanting a fully independent home.',
    },
    challenge: {
      ar: 'الفصل الصوتي والخدمي بين البيتين دون خسارة مساحة.',
      en: 'Separating sound and services between the homes without losing floor area.',
    },
    work: {
      ar: [
        'توزيع متناظر يضع الأدراج على الجدار المشترك.',
        'جدار فاصل مزدوج.',
        'عدادات وتمديدات منفصلة بالكامل.',
        'واجهة واحدة بمدخلين متباعدين.',
      ],
      en: [
        'A mirrored plan that puts both stairs on the party wall.',
        'A double separating wall.',
        'Completely separate meters and services.',
        'One façade with two well-spaced entrances.',
      ],
    },
    handover: {
      ar: ['مخططات الرخصة', 'المخططات التنفيذية', 'جدول الكميات'],
      en: ['Permit drawings', 'Construction drawings', 'Bill of quantities'],
    },
  },
];

export const featuredProjects = projects.slice(0, 3);
export const getProject = (slug: string) => projects.find((project) => project.slug === slug);

export function filterProjects(list: Project[], type: ProjectType | 'all', city: ProjectCity | 'all') {
  return list.filter((project) => (type === 'all' || project.type === type) && (city === 'all' || project.city === city));
}
