/* Four of the 19 styles on the Saudi Architecture map (launched March 2025).
   The style names are the map's own. The traits below are a plain description
   of each region's traditional building, not the text of the official design
   guidelines, which a real office must read for the plot in hand. */
import type { Localized } from '@/lib/i18n';

export const styleKeys = ['najd', 'hejaz', 'abha', 'ahsa'] as const;
export type StyleKey = (typeof styleKeys)[number];

export interface Palette {
  wall: string;
  side: string;
  roof: string;
  trim: string;
  wood: string;
  dark: string;
  accent: string;
}

export interface RegionStyle {
  key: StyleKey;
  /** Value of the matching option in the consultation request. */
  city: string;
  cityName: Localized;
  name: Localized;
  traits: Localized<string[]>;
  palette: Palette;
}

export const regionStyles: RegionStyle[] = [
  {
    key: 'najd',
    city: 'riyadh',
    cityName: { ar: 'الرياض', en: 'Riyadh' },
    name: { ar: 'العمارة النجدية', en: 'Najdi architecture' },
    traits: {
      ar: ['شُرَف مثلثة تتوّج السطح', 'فتحات مثلثة صغيرة للتهوية', 'جدران طينية اللون وأبواب خشب ملوّنة'],
      en: ['Stepped triangular parapets', 'Small triangular vents', 'Earth-toned walls and painted timber doors'],
    },
    palette: { wall: '#cf9563', side: '#9c6a42', roof: '#e0b184', trim: '#f6ead6', wood: '#6a3d20', dark: '#3a2314', accent: '#2f7377' },
  },
  {
    key: 'hejaz',
    city: 'jeddah',
    cityName: { ar: 'جدة', en: 'Jeddah' },
    name: { ar: 'العمارة الحجازية الساحلية', en: 'Coastal Hejazi architecture' },
    traits: {
      ar: ['رواشين خشبية بارزة', 'واجهات فاتحة تعكس الشمس', 'فتحات تمرّر هواء البحر'],
      en: ['Projecting timber rawasheen', 'Pale walls that throw back the sun', 'Screens that let the sea breeze through'],
    },
    palette: { wall: '#f5efe3', side: '#cfc3ab', roof: '#fbf8f0', trim: '#ffffff', wood: '#237f7a', dark: '#12403d', accent: '#8a5431' },
  },
  {
    key: 'abha',
    city: 'abha',
    cityName: { ar: 'أبها', en: 'Abha' },
    name: { ar: 'عمارة مرتفعات أبها', en: 'Abha highlands architecture' },
    traits: {
      ar: ['رَقَف حجرية بارزة تقي الجدار المطر', 'زخارف القَط العسيري الملوّنة', 'أطر بيضاء حول الفتحات'],
      en: ['Projecting stone slates that shed rain', 'Colourful Al-Qatt Al-Asiri patterns', 'White frames around openings'],
    },
    palette: { wall: '#d8bd92', side: '#a98c63', roof: '#e6d2ae', trim: '#fdf9ef', wood: '#7a4526', dark: '#333a40', accent: '#d2432f' },
  },
  {
    key: 'ahsa',
    city: 'ahsa',
    cityName: { ar: 'الأحساء', en: 'Al-Ahsa' },
    name: { ar: 'عمارة واحات الأحساء', en: 'Al-Ahsa oases architecture' },
    traits: {
      ar: ['أقواس مدببة في الفتحات والمداخل', 'أُطر جصية منقوشة', 'جدران سميكة فاتحة تحفظ البرودة'],
      en: ['Pointed arches at openings and entrances', 'Carved gypsum frames', 'Thick pale walls that stay cool'],
    },
    palette: { wall: '#eadfc4', side: '#bfae87', roof: '#f4ecd8', trim: '#fffaee', wood: '#74492c', dark: '#43301f', accent: '#9a7440' },
  },
];

export const getStyle = (key: StyleKey) => regionStyles.find((style) => style.key === key)!;
