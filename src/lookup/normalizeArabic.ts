import { normalizeDigits } from './normalizeDigits';

// Arabic diacritics (harakat, shadda, sukun, maddah, dagger alif, Quranic annotation marks)
const ARABIC_DIACRITICS_REGEX =
  /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED\u08D3-\u08FF\uFD3E\uFD3F\uFD4E]/g;

const TATWEEL_REGEX = /\u0640/g;

// Quranic ornate parentheses, brackets, and common punctuation
const PUNCTUATION_REGEX = /[﴿﴾()[\]{}«»"'`.,;:!?؟،؛\-_/\\|]/g;

/**
 * Search-only normalizer for Arabic text.
 * Never used for display; the stored Uthmani source text remains immutable.
 */
export function normalizeArabicForSearch(input: string): string {
  const digitsNormalized = normalizeDigits(input);

  return digitsNormalized
    .replace(ARABIC_DIACRITICS_REGEX, '')
    .replace(TATWEEL_REGEX, '')
    .replace(/[\u0622\u0623\u0625\u0671]/g, 'ا') // آ أ إ ٱ -> ا
    .replace(/\u0649/g, 'ي') // ى -> ي
    .replace(/\u0629/g, 'ه') // ة -> ه (for search tolerance only)
    .replace(/\u06CC/g, 'ي') // Farsi/Urdu yeh -> ي
    .replace(/\u06A9/g, 'ك') // Farsi/Urdu kaf -> ك
    .replace(PUNCTUATION_REGEX, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
