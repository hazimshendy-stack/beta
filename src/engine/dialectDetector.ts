import type { ArabicTafsirLocale } from '../types/domain';
import type { NormalizedQuery } from './queryNormalizer';

export interface DialectResolution {
  locale: ArabicTafsirLocale;
  isExplicit: boolean;
  confidence: number;
}

const EXPLICIT_DIALECT_RULES: { locale: ArabicTafsirLocale; patterns: RegExp[] }[] = [
  {
    locale: 'ar',
    patterns: [/(?:^|\s)(?:بالفصحي|فصحي|العربيه الفصحي)(?:\s|$)/, /\b(msa|modern standard arabic|classical arabic|fusha)\b/i],
  },
  {
    locale: 'ar-EG',
    patterns: [/(?:^|\s)(?:بالمصري|بالمصريه|مصري|العاميه المصريه)(?:\s|$)/, /\begyptian(\s+arabic)?\b/i],
  },
  {
    locale: 'ar-LB',
    patterns: [/(?:^|\s)(?:بالشامي|بالشاميه|باللبناني|بالسوري)(?:\s|$)/, /\blevantine(\s+arabic)?\b/i],
  },
  {
    locale: 'ar-SA',
    patterns: [/(?:^|\s)(?:بالخليجي|بالخليجيه|بالسعودي)(?:\s|$)/, /\bgulf(\s+arabic)?\b/i],
  },
  {
    locale: 'ar-IQ',
    patterns: [/(?:^|\s)(?:بالعراقي|بالعراقيه)(?:\s|$)/, /\biraqi(\s+arabic)?\b/i],
  },
  {
    locale: 'ar-MA',
    patterns: [/(?:^|\s)(?:بالمغربي|بالمغربيه|بالدارجه|الدارجه)(?:\s|$)/, /\b(moroccan|darija)\b/i],
  },
  {
    locale: 'ar-SD',
    patterns: [/(?:^|\s)(?:بالسوداني|بالسودانيه)(?:\s|$)/, /\bsudanese(\s+arabic)?\b/i],
  },
];

// Weighted lexical clues; overlapping words like "شنو" or "شلون" have low weight
// so they cannot trigger a dialect on their own without supporting evidence.
const DIALECT_LEXICONS: Record<Exclude<ArabicTafsirLocale, 'ar'>, Record<string, number>> = {
  'ar-EG': {
    ايه: 1.5,
    عايز: 2.5,
    عاوز: 2.5,
    مش: 1.5,
    كده: 2.5,
    ليه: 1.2,
    ازاي: 2.5,
    عشان: 2,
    علشان: 2,
    دي: 2,
    ده: 1.5,
    بتاع: 2.5,
    هاتلي: 2.5,
    تجيبلي: 2.5,
    اشرحلي: 2.2,
    فسرلي: 1.8,
    كمان: 1.5,
    بس: 1.2,
    لو: 0.4,
    التانيه: 1.5,
    التالته: 1.5,
    اللي: 1.2,
  },
  'ar-LB': {
    شو: 2.4,
    بدي: 2.5,
    هيك: 2.5,
    ليش: 1.5,
    كتير: 2.2,
    هلق: 2.5,
    منيح: 2.5,
    هاد: 1.5,
    مو: 1.0,
    التانيه: 1.0,
  },
  'ar-SA': {
    وش: 1.8,
    ابي: 2.2,
    كذا: 1.8,
    وايد: 2.2,
    هالحين: 2.5,
    شلون: 1.0,
    مو: 0.8,
  },
  'ar-IQ': {
    هوايه: 2.5,
    گول: 2.5,
    اريد: 2.0,
    شكو: 2.5,
    ماكو: 2.5,
    شنو: 1.0,
    شلون: 1.0,
    مو: 0.8,
  },
  'ar-MA': {
    بغيت: 2.8,
    ديال: 2.8,
    واش: 2.5,
    دابا: 2.8,
    مزيان: 2.8,
    كيفاش: 2.8,
    علاش: 2.5,
    شنو: 1.0,
  },
  'ar-SD': {
    داير: 2.8,
    زول: 2.8,
    هسي: 2.8,
    كيفن: 2.8,
    وريني: 2.0,
    شديد: 1.5,
    شنو: 1.0,
  },
};

const DIALECT_THRESHOLD = 2.2;
const MIN_MARGIN = 0.8;

export function detectArabicDialect(
  norm: NormalizedQuery,
  previousDialect: ArabicTafsirLocale = 'ar'
): DialectResolution {
  // 1. Explicit dialect request takes top priority
  for (const rule of EXPLICIT_DIALECT_RULES) {
    if (
      rule.patterns.some(
        (p) => p.test(norm.arNormalized) || p.test(norm.latinNormalized)
      )
    ) {
      return { locale: rule.locale, isExplicit: true, confidence: 1.0 };
    }
  }

  // 2. Score lexical signals in current Arabic message
  const scores: { locale: Exclude<ArabicTafsirLocale, 'ar'>; score: number }[] = [];
  const tokens = norm.tokensAr;

  for (const [locale, lexicon] of Object.entries(DIALECT_LEXICONS) as [
    Exclude<ArabicTafsirLocale, 'ar'>,
    Record<string, number>,
  ][]) {
    let score = 0;
    const seen = new Set<string>();
    for (const token of tokens) {
      if (seen.has(token)) continue;
      const weight = lexicon[token];
      if (weight) {
        score += weight;
        seen.add(token);
      }
    }
    // Check Egyptian/Levantine multi-word or prefix clues
    if (locale === 'ar-EG' && /(^|\s)(ممكن تجيبلي|عايز اعرف|عاوز اعرف|الآيه دي|الايه دي)/.test(norm.arNormalized)) {
      score += 1.5;
    }
    scores.push({ locale, score });
  }

  scores.sort((a, b) => b.score - a.score);
  const top = scores[0];
  const second = scores[1];

  if (top && top.score >= DIALECT_THRESHOLD && (!second || top.score - second.score >= MIN_MARGIN)) {
    return {
      locale: top.locale,
      isExplicit: false,
      confidence: Math.min(0.95, top.score / 5),
    };
  }

  // 3. Retain established conversation dialect if current message is neutral/follow-up
  if (previousDialect !== 'ar') {
    return {
      locale: previousDialect,
      isExplicit: false,
      confidence: 0.6,
    };
  }

  // 4. Default safely to Modern Standard Arabic (ar)
  return { locale: 'ar', isExplicit: false, confidence: 0.5 };
}
