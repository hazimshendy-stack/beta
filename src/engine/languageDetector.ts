import type { UiLanguage } from '../types/domain';
import type { NormalizedQuery } from './queryNormalizer';

export interface LanguageResolution {
  detectedInputLanguage: UiLanguage | 'unknown';
  explicitOneTurnOutputLanguage: UiLanguage | null;
  effectiveOutputLanguage: UiLanguage;
}

const EXPLICIT_LANG_PATTERNS: { lang: UiLanguage; patterns: RegExp[] }[] = [
  {
    lang: 'en',
    patterns: [
      /\b(answer|reply|explain|translate|show)?\s*(in|to)\s+english\b/i,
      /(?:^|\s)(?:بالانجليز(?:ي|يه)|انجليز(?:ي|يه))(?:\s|$)/,
    ],
  },
  {
    lang: 'ar',
    patterns: [
      /\b(answer|reply|explain|in)\s+(arabic|egyptian|levantine|gulf|iraqi|moroccan|darija|sudanese)\b/i,
      /(?:^|\s)(?:بالعرب(?:ي|يه)|عرب(?:ي|يه)|بالمصر(?:ي|يه)|بالشام(?:ي|يه)|بالخليج(?:ي|يه)|بالعراق(?:ي|يه)|بالمغرب(?:ي|يه)|بالدارج(?:ه|ة)|بالسودان(?:ي|يه)|بالفصح(?:ي|ى))(?:\s|$)/,
    ],
  },
  {
    lang: 'fr',
    patterns: [/\b(in french|en francais|en français)\b/i, /(?:^|\s)بالفرنس(?:ي|يه)(?:\s|$)/],
  },
  {
    lang: 'es',
    patterns: [/\b(in spanish|en espanol|en español)\b/i, /(?:^|\s)بالاسبان(?:ي|يه)(?:\s|$)/],
  },
  {
    lang: 'tr',
    patterns: [/\b(in turkish|turkce|türkçe)\b/i, /(?:^|\s)بالترك(?:ي|يه)(?:\s|$)/],
  },
  {
    lang: 'ur',
    patterns: [/\b(in urdu)\b/i, /(?:^|\s)(?:بالاردو|اردو میں)(?:\s|$)/],
  },
  {
    lang: 'id',
    patterns: [/\b(in indonesian|bahasa indonesia)\b/i],
  },
  {
    lang: 'ms',
    patterns: [/\b(in malay|bahasa melayu)\b/i],
  },
];

export function detectLanguage(
  norm: NormalizedQuery,
  savedUiLanguage: UiLanguage
): LanguageResolution {
  let explicitOneTurnOutputLanguage: UiLanguage | null = null;

  for (const item of EXPLICIT_LANG_PATTERNS) {
    if (item.patterns.some((p) => p.test(norm.raw) || p.test(norm.arNormalized) || p.test(norm.latinNormalized))) {
      explicitOneTurnOutputLanguage = item.lang;
      break;
    }
  }

  let detectedInputLanguage: UiLanguage | 'unknown' = 'unknown';
  if (/[\u0679\u067E\u0686\u0688\u0691\u0698\u06BA\u06BE\u06C1\u06D2]/.test(norm.raw)) {
    detectedInputLanguage = 'ur';
  } else if (/[\u0600-\u06FF]/.test(norm.raw)) {
    detectedInputLanguage = 'ar';
  } else if (/[çğıöşüÇĞİÖŞÜ]/.test(norm.raw) || /\b(suresi|ayet|tefsir|tefsiri)\b/i.test(norm.latinNormalized)) {
    detectedInputLanguage = 'tr';
  } else if (/\b(bonjour|sourate|verset|explique|donne)\b/i.test(norm.latinNormalized)) {
    detectedInputLanguage = 'fr';
  } else if (/\b(hola|sura|versiculo|explica|aleya|que significa)\b/i.test(norm.latinNormalized)) {
    detectedInputLanguage = 'es';
  } else if (/\b(huraian|maksud|nombor|apakah)\b/i.test(norm.latinNormalized)) {
    detectedInputLanguage = 'ms';
  } else if (/\b(jelaskan|kelima|penjelasan|nomor)\b/i.test(norm.latinNormalized)) {
    detectedInputLanguage = 'id';
  } else if (/[a-zA-Z]/.test(norm.raw)) {
    detectedInputLanguage = 'en';
  }

  return {
    detectedInputLanguage,
    explicitOneTurnOutputLanguage,
    effectiveOutputLanguage: explicitOneTurnOutputLanguage ?? savedUiLanguage,
  };
}
