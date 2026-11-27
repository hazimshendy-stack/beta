export type LocaleId =
  | 'ar'
  | 'ar-EG'
  | 'ar-LB'
  | 'ar-SA'
  | 'ar-IQ'
  | 'ar-MA'
  | 'ar-SD'
  | 'en'
  | 'fr'
  | 'es'
  | 'tr'
  | 'ur'
  | 'id'
  | 'ms';

export type TextDirection = 'rtl' | 'ltr';

export type LocaleGroup = 'arabic_standard' | 'arabic_dialect' | 'international';

export interface LocaleDefinition {
  id: LocaleId;
  label: string;
  nativeLabel: string;
  englishName: string;
  direction: TextDirection;
  group: LocaleGroup;
  isDialect: boolean;
  surahAliases: string[];
  ayahTerms: string[];
  tafsirTerms: string[];
}
