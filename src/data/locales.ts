import localesJson from '@content/locales.json';
import type { LocaleDefinition, LocaleId } from '../types/locale';

export const LOCALES: readonly LocaleDefinition[] = localesJson.locales as LocaleDefinition[];

export const LOCALE_MAP: Record<LocaleId, LocaleDefinition> = LOCALES.reduce(
  (acc, loc) => {
    acc[loc.id] = loc;
    return acc;
  },
  {} as Record<LocaleId, LocaleDefinition>
);

export const LOCALE_IDS: readonly LocaleId[] = LOCALES.map((l) => l.id);

export const NON_ORIGINAL_LOCALE_IDS: readonly LocaleId[] = LOCALE_IDS.filter((id) => id !== 'ar');

export function isValidLocale(value: string | undefined): value is LocaleId {
  if (!value) return false;
  return Object.prototype.hasOwnProperty.call(LOCALE_MAP, value);
}

export function getLocaleDefinition(id: LocaleId): LocaleDefinition {
  return LOCALE_MAP[id];
}
