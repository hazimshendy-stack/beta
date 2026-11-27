import type { UiDictionary } from '../types';
import { arDictionary } from './ar';

type DialectOverrides = {
  nav?: Partial<UiDictionary['nav']>;
  home?: Partial<UiDictionary['home']>;
  verse?: Partial<UiDictionary['verse']>;
  status?: Partial<UiDictionary['status']>;
  emptyStates?: Partial<UiDictionary['emptyStates']>;
  about?: Partial<UiDictionary['about']>;
  notFound?: Partial<UiDictionary['notFound']>;
  footer?: Partial<UiDictionary['footer']>;
};

function makeDialectDictionary(overrides: DialectOverrides): UiDictionary {
  return {
    ...arDictionary,
    ...overrides,
    nav: { ...arDictionary.nav, ...overrides.nav },
    home: { ...arDictionary.home, ...overrides.home },
    verse: { ...arDictionary.verse, ...overrides.verse },
    status: { ...arDictionary.status, ...overrides.status },
    emptyStates: { ...arDictionary.emptyStates, ...overrides.emptyStates },
    about: { ...arDictionary.about, ...overrides.about },
    notFound: { ...arDictionary.notFound, ...overrides.notFound },
    footer: { ...arDictionary.footer, ...overrides.footer },
  };
}

export const arEgDictionary = makeDialectDictionary({
  home: {
    heroTitle: 'بحث قرآني موثوق بالمصدر',
    heroDescription:
      'الأرقم مساحة قراءة وبحث للقرآن الكريم والتفسير الموثق. الإصدار 0.01 بيقدم بحث محلي مباشر في أول خمس آيات من سورة الفاتحة.',
    scopeNotice:
      'نطاق الإصدار 0.01: بحث محلي في أول 5 آيات من سورة الفاتحة بس، من غير ذكاء اصطناعي توليدي أو فتاوى.',
    searchPlaceholder: 'اكتب رقم الآية أو جزء منها زي: 1:1 أو الفاتحة ٢ أو Al-Fatiha 5',
    searchButton: 'ابحث',
    clearButton: 'مسح',
    examplesHeading: 'أمثلة سريعة للآيات المتاحة',
    browseHeading: 'تصفح الآيات الخمس المتاحة',
    browseDescription: 'اختار أي آية علشان تفتح صفحتها الكاملة مع التفسير.',
  },
  verse: {
    dialectBadge: 'صياغة باللهجة المصرية',
    dialectNotice: 'ده عرض باللهجة المصرية لمعاني التفسير العربي المصدر، ومش نص تفسير مستقل.',
  },
});

export const arLbDictionary = makeDialectDictionary({
  home: {
    heroTitle: 'بحث قرآني منضبط بالمصدر',
    heroDescription:
      'الأرقم مساحة قراءة وبحث للقرآن الكريم والتفسير الموثّق. الإصدار 0.01 بيقدّم بحث محلي مباشر بأول خمس آيات من سورة الفاتحة.',
    scopeNotice:
      'نطاق الإصدار 0.01: بحث محلي بأول 5 آيات من سورة الفاتحة فقط، من دون ذكاء اصطناعي توليدي أو فتاوى.',
    searchPlaceholder: 'اكتب رقم الآية أو نص منها متل: 1:1 أو الفاتحة ٢ أو Al-Fatiha 5',
    searchButton: 'بحث',
  },
  verse: {
    dialectBadge: 'صياغة باللهجة الشامية',
    dialectNotice: 'هاد العرض صياغة باللهجة الشامية لمعاني النص العربي الفصيح المصدر، ومش نص مستقل.',
  },
});

export const arSaDictionary = makeDialectDictionary({
  home: {
    heroTitle: 'بحث قرآني منضبط بالمصدر',
    heroDescription:
      'الأرقم مساحة قراءة وبحث للقرآن الكريم والتفسير الموثق. الإصدار 0.01 يقدّم بحثاً محلياً مباشراً في أول خمس آيات من سورة الفاتحة.',
    scopeNotice:
      'نطاق الإصدار 0.01: بحث محلي في أول 5 آيات من سورة الفاتحة فقط، بدون ذكاء اصطناعي توليدي أو فتاوى.',
    searchPlaceholder: 'اكتب مرجع الآية أو نصها مثل: 1:1 أو الفاتحة ٢ أو Al-Fatiha 5',
  },
  verse: {
    dialectBadge: 'صياغة باللهجة الخليجية',
    dialectNotice: 'هذا العرض صياغة باللهجة الخليجية لمعاني النص العربي الفصيح المصدر، وليس نصاً مستقلاً.',
  },
});

export const arIqDictionary = makeDialectDictionary({
  home: {
    heroTitle: 'بحث قرآني منضبط بالمصدر',
    heroDescription:
      'الأرقم مساحة قراءة وبحث للقرآن الكريم والتفسير الموثق. الإصدار 0.01 يقدّم بحث محلي مباشر بأول خمس آيات من سورة الفاتحة.',
    scopeNotice:
      'نطاق الإصدار 0.01: بحث محلي بأول 5 آيات من سورة الفاتحة فقط، بدون ذكاء اصطناعي توليدي أو فتاوى.',
    searchPlaceholder: 'اكتب رقم الآية أو نص منها مثل: 1:1 أو الفاتحة ٢ أو Al-Fatiha 5',
  },
  verse: {
    dialectBadge: 'صياغة باللهجة العراقية',
    dialectNotice: 'هذا العرض صياغة باللهجة العراقية لمعاني النص العربي الفصيح المصدر، ومو نص مستقل.',
  },
});

export const arMaDictionary = makeDialectDictionary({
  home: {
    heroTitle: 'بحث قرآني منضبط بالمصدر',
    heroDescription:
      'الأرقم مساحة قراءة وبحث في القرآن الكريم والتفسير الموثق. الإصدار 0.01 كيقدّم بحث محلي مباشر في الآيات الخمس الأولى من سورة الفاتحة.',
    scopeNotice:
      'نطاق الإصدار 0.01: بحث محلي غير في 5 الآيات الأولى من سورة الفاتحة، بلا ذكاء اصطناعي توليدي أو فتاوى.',
    searchPlaceholder: 'كتب رقم الآية ولا نص منها بحال: 1:1 ولا الفاتحة ٢ ولا Al-Fatiha 5',
  },
  verse: {
    dialectBadge: 'صياغة بالدارجة المغربية',
    dialectNotice: 'هاد العرض صياغة بالدارجة المغربية لمعاني النص العربي الفصيح المصدر، وماشي نص مستقل.',
  },
});

export const arSdDictionary = makeDialectDictionary({
  home: {
    heroTitle: 'بحث قرآني منضبط بالمصدر',
    heroDescription:
      'الأرقم مساحة قراءة وبحث في القرآن الكريم والتفسير الموثق. الإصدار 0.01 بقدّم بحث محلي مباشر في أول خمس آيات من سورة الفاتحة.',
    scopeNotice:
      'نطاق الإصدار 0.01: بحث محلي في أول 5 آيات من سورة الفاتحة بس، بدون ذكاء اصطناعي توليدي أو فتاوى.',
    searchPlaceholder: 'اكتب رقم الآية أو جزء منها زي: 1:1 أو الفاتحة ٢ أو Al-Fatiha 5',
  },
  verse: {
    dialectBadge: 'صياغة باللهجة السودانية',
    dialectNotice: 'العرض ده صياغة باللهجة السودانية لمعاني النص العربي الفصيح المصدر، وما نص مستقل.',
  },
});
