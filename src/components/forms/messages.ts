import type { Locale } from '@/lib/i18n';
import type { ErrorKey } from '@/lib/validation';

export const errorMessages: Record<Locale, Record<ErrorKey, string>> = {
  ar: {
    required: 'هذا الحقل مطلوب.',
    mobile: 'اكتب رقم جوال سعودي يبدأ بـ 05 ويتكون من 10 أرقام.',
    email: 'اكتب بريدًا صحيحًا مثل name@example.com.',
    area: 'اكتب المساحة بالأرقام فقط، مثل 450.',
    tooShort: 'اكتب 10 أحرف على الأقل.',
    pick: 'اختر إجابة.',
    consent: 'وافق على استخدام بياناتك للرد على الطلب.',
  },
  en: {
    required: 'This field is required.',
    mobile: 'Enter a Saudi mobile number: 10 digits starting with 05.',
    email: 'Enter a valid email, such as name@example.com.',
    area: 'Enter the area in numbers only, such as 450.',
    tooShort: 'Write at least 10 characters.',
    pick: 'Choose an answer.',
    consent: 'Agree to the use of your details to answer the request.',
  },
};

export const formCopy = {
  ar: {
    errorTitle: 'راجع هذه الحقول',
    optional: 'اختياري',
    noscript: 'يحتاج النموذج إلى تشغيل JavaScript في متصفحك.',
    demoTitle: 'عرض توضيحي: لم يُرسل طلبك',
    demoBody: 'لم تغادر بياناتك هذه الصفحة ولم تُحفظ. في موقع حقيقي يصلك هنا رقم متابعة، ويصل الطلب إلى المكتب.',
    sentWould: 'هذا ما كان سيصل إلى المكتب:',
    again: 'اكتب طلبًا جديدًا',
    send: 'أرسل الطلب',
  },
  en: {
    errorTitle: 'Check these fields',
    optional: 'optional',
    noscript: 'This form needs JavaScript to be enabled in your browser.',
    demoTitle: 'Demonstration: your request was not sent',
    demoBody: 'Your details never left this page and were not stored. On a real site you would get a reference number here and the office would receive the request.',
    sentWould: 'This is what the office would have received:',
    again: 'Write a new request',
    send: 'Send request',
  },
} as const;
