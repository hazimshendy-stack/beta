import { LOCALES } from '../data/locales';
import { normalizeArabicForSearch } from './normalizeArabic';

export const SURAH_ALIASES_NORMALIZED: readonly string[] = Array.from(
  new Set(
    LOCALES.flatMap((loc) => loc.surahAliases).flatMap((alias) => [
      alias.toLowerCase().trim(),
      normalizeArabicForSearch(alias),
    ])
  )
).filter(Boolean);

export const AYAH_TERMS_NORMALIZED: readonly string[] = Array.from(
  new Set(
    LOCALES.flatMap((loc) => loc.ayahTerms).flatMap((term) => [
      term.toLowerCase().trim(),
      normalizeArabicForSearch(term),
    ])
  )
).filter(Boolean);

export const TAFSIR_TERMS_NORMALIZED: readonly string[] = Array.from(
  new Set(
    LOCALES.flatMap((loc) => loc.tafsirTerms).flatMap((term) => [
      term.toLowerCase().trim(),
      normalizeArabicForSearch(term),
    ])
  )
).filter(Boolean);

export const ORDINAL_TO_AYAH: Readonly<Record<string, number>> = {
  // Arabic feminine/masculine ordinals (normalized without hamza/ta-marbuta)
  'الاولي': 1,
  'اولي': 1,
  'الاول': 1,
  'اول': 1,
  'الثانيه': 2,
  'ثانيه': 2,
  'الثاني': 2,
  'ثاني': 2,
  'الثالثه': 3,
  'ثالثه': 3,
  'الثالث': 3,
  'ثالث': 3,
  'الرابعه': 4,
  'رابعه': 4,
  'الرابع': 4,
  'رابع': 4,
  'الخامسه': 5,
  'خامسه': 5,
  'الخامس': 5,
  'خامس': 5,
  // English ordinals
  first: 1,
  '1st': 1,
  one: 1,
  second: 2,
  '2nd': 2,
  two: 2,
  third: 3,
  '3rd': 3,
  three: 3,
  fourth: 4,
  '4th': 4,
  four: 4,
  fifth: 5,
  '5th': 5,
  five: 5,
  // French / Spanish / Indonesian / Malay / Turkish common ordinals
  premiere: 1,
  premier: 1,
  primera: 1,
  primero: 1,
  pertama: 1,
  deuxieme: 2,
  segunda: 2,
  segundo: 2,
  kedua: 2,
  troisieme: 3,
  tercera: 3,
  tercero: 3,
  ketiga: 3,
  quatrieme: 4,
  cuarta: 4,
  cuarto: 4,
  keempat: 4,
  cinquieme: 5,
  quinta: 5,
  quinto: 5,
  kelima: 5,
};
