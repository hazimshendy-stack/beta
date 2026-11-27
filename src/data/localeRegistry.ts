import type { TextDirection, UiLanguage } from '../types/domain';

export interface UiLanguageOption {
  id: UiLanguage;
  nativeLabel: string;
  direction: TextDirection;
}

export const UI_LANGUAGES: readonly UiLanguageOption[] = [
  { id: 'ar', nativeLabel: 'العربية', direction: 'rtl' },
  { id: 'en', nativeLabel: 'English', direction: 'ltr' },
  { id: 'fr', nativeLabel: 'Français', direction: 'ltr' },
  { id: 'es', nativeLabel: 'Español', direction: 'ltr' },
  { id: 'tr', nativeLabel: 'Türkçe', direction: 'ltr' },
  { id: 'ur', nativeLabel: 'اردو', direction: 'rtl' },
  { id: 'id', nativeLabel: 'Bahasa Indonesia', direction: 'ltr' },
  { id: 'ms', nativeLabel: 'Bahasa Melayu', direction: 'ltr' },
];

export const UI_LANGUAGE_MAP: Record<UiLanguage, UiLanguageOption> = UI_LANGUAGES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<UiLanguage, UiLanguageOption>
);

export function isValidUiLanguage(value: unknown): value is UiLanguage {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(UI_LANGUAGE_MAP, value);
}

export function getUiLanguageDirection(lang: UiLanguage): TextDirection {
  return UI_LANGUAGE_MAP[lang].direction;
}
