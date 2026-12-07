import type { Localized } from '@/lib/i18n';

export interface Stage {
  name: Localized;
  summary: Localized;
  yours: Localized;
  receive: Localized;
  approve: Localized;
}

export const stages: Stage[] = [
  {
    name: { ar: 'دراسة الموقع', en: 'Site study' },
    summary: {
      ar: 'زيارة الأرض ومراجعة الصك والاشتراطات وفحص التربة.',
      en: 'Site visit, deed and zoning review, soil test.',
    },
    yours: { ar: 'صورة الصك أو الكروكي، وما تتوقع من المبنى.', en: 'The deed or plot sketch and what you expect from the building.' },
    receive: { ar: 'ملخص الاشتراطات وتقرير التربة وبرنامج المساحات.', en: 'A zoning summary, the soil report and a space programme.' },
    approve: { ar: 'برنامج المساحات', en: 'The space programme' },
  },
  {
    name: { ar: 'الفكرة التصميمية', en: 'Concept' },
    summary: {
      ar: 'بديلان لتوزيع الفراغات مع تقدير أولي للتكلفة.',
      en: 'Two layout options with a first cost estimate.',
    },
    yours: { ar: 'ملاحظاتك على البديلين.', en: 'Your comments on both options.' },
    receive: { ar: 'مخططات أولية وتقدير تكلفة تقريبي بافتراضاته.', en: 'Sketch plans and a rough cost estimate with its assumptions.' },
    approve: { ar: 'أحد البديلين', en: 'One option' },
  },
  {
    name: { ar: 'التصميم التفصيلي', en: 'Detailed design' },
    summary: {
      ar: 'المخططات المعمارية والإنشائية والكهروميكانيكية منسقة.',
      en: 'Coordinated architectural, structural and MEP drawings.',
    },
    yours: { ar: 'اختيار التشطيبات الأساسية.', en: 'Your choice of the main finishes.' },
    receive: { ar: 'المخططات الكاملة وملف رخصة البناء.', en: 'Full drawing set and building permit file.' },
    approve: { ar: 'مخططات الرخصة', en: 'The permit drawings' },
  },
  {
    name: { ar: 'اختيار المقاول', en: 'Tender' },
    summary: {
      ar: 'جدول كميات موحد ومقارنة العروض على أساس واحد.',
      en: 'One bill of quantities, offers compared like for like.',
    },
    yours: { ar: 'أسماء المقاولين الذين تثق بهم إن وجدوا.', en: 'Any contractors you already trust.' },
    receive: { ar: 'جدول مقارنة يوضح ما يشمله كل عرض وما لا يشمله.', en: 'A comparison showing what each offer includes and leaves out.' },
    approve: { ar: 'المقاول والعقد', en: 'Contractor and contract' },
  },
  {
    name: { ar: 'الإشراف والتسليم', en: 'Supervision' },
    summary: {
      ar: 'زيارات موثقة بالصور، واستلام كل مرحلة قبل التالية.',
      en: 'Photo-logged visits; each stage accepted before the next.',
    },
    yours: { ar: 'قرارك في أي تغيير قبل تنفيذه.', en: 'Your decision on any change before it is built.' },
    receive: { ar: 'تقرير بعد كل زيارة، وقائمة ملاحظات محدثة.', en: 'A report after each visit and an updated snag list.' },
    approve: { ar: 'محضر التسليم', en: 'The handover record' },
  },
];

export const questions: { q: Localized; a: Localized }[] = [
  {
    q: { ar: 'هل أقدر أطلب خدمة واحدة فقط؟', en: 'Can I ask for just one service?' },
    a: {
      ar: 'نعم. فحص تربة أو دراسة إنشائية أو إشراف وحده، ولكل خدمة مخرجاتها المكتوبة.',
      en: 'Yes. A soil test, a structural study or supervision alone, each with its own written outputs.',
    },
  },
  {
    q: { ar: 'متى أعرف التكلفة؟', en: 'When will I know the fee?' },
    a: {
      ar: 'بعد أن نفهم المشروع نرسل عرضًا مكتوبًا بالنطاق والرسوم ومواعيد التسليم. لا رسوم قبل موافقتك عليه.',
      en: 'Once we understand the project we send a written offer with scope, fee and delivery dates. Nothing is charged before you accept it.',
    },
  },
  {
    q: { ar: 'ماذا لو غيّرت رأيي بعد الاعتماد؟', en: 'What if I change my mind after approving?' },
    a: {
      ar: 'نوضح لك أثر التغيير على الرسوم والمدة كتابةً، ثم تقرر.',
      en: 'We set out the effect on fee and programme in writing, and you decide.',
    },
  },
  {
    q: { ar: 'لدي مخططات من مكتب آخر، هل تشرفون عليها؟', en: 'I have drawings from another office. Can you supervise them?' },
    a: {
      ar: 'نراجعها أولًا ونسجل ما فيها من تعارضات، ثم نتفق على نطاق الإشراف.',
      en: 'We review them first, log any clashes, then agree the supervision scope.',
    },
  },
];
