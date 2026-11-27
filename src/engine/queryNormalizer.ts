const ARABIC_INDIC_ZERO = 0x0660; // ٠
const EASTERN_ARABIC_ZERO = 0x06f0; // ۰

export function normalizeDigits(input: string): string {
  let out = '';
  for (let i = 0; i < input.length; i += 1) {
    const code = input.charCodeAt(i);
    if (code >= ARABIC_INDIC_ZERO && code <= ARABIC_INDIC_ZERO + 9) {
      out += String(code - ARABIC_INDIC_ZERO);
    } else if (code >= EASTERN_ARABIC_ZERO && code <= EASTERN_ARABIC_ZERO + 9) {
      out += String(code - EASTERN_ARABIC_ZERO);
    } else {
      out += input[i];
    }
  }
  return out;
}

const ARABIC_DIACRITICS_REGEX =
  /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED\u08D3-\u08FF\uFD3E\uFD3F\uFD4E]/g;
const TATWEEL_REGEX = /\u0640/g;
const PUNCTUATION_REGEX = /[﴿﴾()[\]{}«»"'`’‘.,;:!?؟،؛\-_/\\|]/g;

/**
 * Search-only Arabic normalizer. Never used for displayed Qur'anic or Tafsir text.
 */
export function normalizeArabicForSearch(input: string): string {
  return normalizeDigits(input)
    .replace(ARABIC_DIACRITICS_REGEX, '')
    .replace(TATWEEL_REGEX, '')
    .replace(/[\u0622\u0623\u0625\u0671]/g, 'ا') // آ أ إ ٱ -> ا
    .replace(/\u0649/g, 'ي') // ى -> ي
    .replace(/\u0629/g, 'ه') // ة -> ه
    .replace(/\u06CC/g, 'ي') // Urdu/Persian yeh -> ي
    .replace(/\u06A9/g, 'ك') // Urdu/Persian kaf -> ك
    .replace(/\u06C1/g, 'ه') // Urdu heh goal -> ه
    .replace(PUNCTUATION_REGEX, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function normalizeLatinForSearch(input: string): string {
  return normalizeDigits(input)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[’'`.,;:!?¿¡()[\]{}"\-_/\\|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export interface NormalizedQuery {
  raw: string;
  digitsNormalized: string;
  arNormalized: string;
  latinNormalized: string;
  tokensAr: string[];
  tokensLatin: string[];
}

export function normalizeQuery(raw: string): NormalizedQuery {
  const digitsNormalized = normalizeDigits(raw);
  const arNormalized = normalizeArabicForSearch(raw);
  const latinNormalized = normalizeLatinForSearch(raw);
  return {
    raw,
    digitsNormalized,
    arNormalized,
    latinNormalized,
    tokensAr: arNormalized ? arNormalized.split(' ') : [],
    tokensLatin: latinNormalized ? latinNormalized.split(' ') : [],
  };
}
