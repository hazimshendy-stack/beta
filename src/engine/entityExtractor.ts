import {
  AYAH_WORD_ALIASES_AR,
  AYAH_WORD_ALIASES_LATIN,
  ORDINAL_MAP,
  SURAH_FATIHA_ALIASES_AR,
  SURAH_FATIHA_ALIASES_LATIN,
} from './aliases';
import type { NormalizedQuery } from './queryNormalizer';

export interface ExtractedEntities {
  explicitRef: { surah: number; ayah: number } | null;
  malformedRef: boolean;
  hasSurahFatihaAlias: boolean;
  hasOtherSurahMention: boolean;
  hasAyahWord: boolean;
  ayahNumber: number | null;
  hasZeroAyahWord: boolean;
  wantsTafsir: boolean;
  wantsVerseText: boolean;
  wantsSource: boolean;
  wantsNext: boolean;
  wantsPrev: boolean;
  wantsMore: boolean;
  wantsComparison: boolean;
  hasFollowUpPronoun: boolean;
}

const OTHER_SURAH_PATTERNS: RegExp[] = [
  /(?:^|\s)(?:الاخلاص|الكوثر|الناس|الفلق|البقره|ال عمران|يس|الكهف|الملك|الرحمن سوره|سوره\s+(?!الفاتح))/,
  /(?:^|\s)ايه الكرسي(?:\s|$)/,
  /\b(al-ikhlas|ikhlas|ayat al-kursi|ayatul kursi|baqarah|al-baqarah|yasin|kahf)\b/i,
];

export function extractEntities(norm: NormalizedQuery): ExtractedEntities {
  const { digitsNormalized, arNormalized, latinNormalized, tokensAr, tokensLatin } = norm;

  // 1. Explicit S:A reference
  let explicitRef: { surah: number; ayah: number } | null = null;
  let malformedRef = false;

  if (/^(?:quran[:/\s-]*)?\d+\s*[:/]\s*$/i.test(digitsNormalized.trim()) || /^[:/]\s*\d+$/.test(digitsNormalized.trim())) {
    malformedRef = true;
  } else {
    const m = digitsNormalized.match(/(?:quran\s*[:/\-]\s*)?(\d{1,3})\s*[:/\-]\s*(\d{1,3})/i);
    if (m) {
      const surah = Number(m[1]);
      const ayah = Number(m[2]);
      if (surah === 0 || ayah === 0) {
        malformedRef = true;
      } else {
        explicitRef = { surah, ayah };
      }
    }
  }

  // 2. Surah alias check
  const hasSurahFatihaAlias =
    SURAH_FATIHA_ALIASES_AR.some((a) => arNormalized.includes(a)) ||
    SURAH_FATIHA_ALIASES_LATIN.some((a) => latinNormalized.includes(a)) ||
    /[\u0627\u0644]*فاتح[هةا]/u.test(arNormalized);

  const hasOtherSurahMention = OTHER_SURAH_PATTERNS.some(
    (p) => p.test(arNormalized) || p.test(latinNormalized)
  );

  // 3. Ayah word check
  const hasAyahWord =
    AYAH_WORD_ALIASES_AR.some((w) => tokensAr.includes(w)) ||
    AYAH_WORD_ALIASES_LATIN.some((w) => tokensLatin.includes(w));

  // 4. Ayah number (digits or ordinals)
  let ayahNumber: number | null = null;
  const hasZeroAyahWord = /(?:^|\s)(?:صفر|zero)(?:\s|$)/i.test(arNormalized) || /\bzero\b/i.test(latinNormalized);

  if (!explicitRef) {
    const numMatch = digitsNormalized.match(/\b(\d{1,3})\b/);
    if (numMatch) {
      const n = Number(numMatch[1]);
      if (n === 0) {
        malformedRef = true;
      } else {
        ayahNumber = n;
      }
    } else {
      for (const token of [...tokensAr, ...tokensLatin]) {
        const mapped = ORDINAL_MAP[token];
        if (mapped !== undefined) {
          ayahNumber = mapped;
          break;
        }
      }
    }
  }

  // 5. Intent/mode flags
  const wantsTafsir =
    /(?:^|\s)(?:تفسير|تفسيرها|تفسيره|التفسير|الميسر|ميسر|اشرح|اشرحلي|شرح|فسر|فسرلي|معني|المقصود|توضيح|تشريح|تفسیر)(?:\s|$)/.test(
      arNormalized
    ) ||
    /\b(tafsir|tefsir|tefsiri|explain|explique|explica|meaning|explanation|jelaskan|huraian|maksud|significa)\b/i.test(
      latinNormalized
    );

  const wantsVerseText =
    /(?:^|\s)(?:نص الايه|اكتب الايه|اعرض الايه|هات الايه كامله|كرر الايه|الايه كامله|الايه بس)(?:\s|$)/.test(
      arNormalized
    ) || /\b(full verse|verse text|repeat the verse|just the verse)\b/i.test(latinNormalized);

  const wantsSource =
    /(?:^|\s)(?:مصدر|المصدر|منين|جاي منين)(?:\s|$)/.test(arNormalized) ||
    /\b(source|where did this come from|attribution)\b/i.test(latinNormalized);

  const wantsNext =
    /(?:^|\s)(?:واللي بعدها|اللي بعدها|التاليه|بعدها)(?:\s|$)/.test(arNormalized) ||
    /\b(next ayah|next verse|what comes next)\b/i.test(latinNormalized);

  const wantsPrev =
    /(?:^|\s)(?:واللي قبلها|اللي قبلها|السابقه|قبلها)(?:\s|$)/.test(arNormalized) ||
    /\b(previous ayah|previous verse|before it)\b/i.test(latinNormalized);

  const wantsMore =
    /(?:^|\s)(?:اشرح اكتر|اشرح اكثر|كمل|تفصيل اكتر|توضيح اكتر)(?:\s|$)/.test(arNormalized) ||
    /\b(explain more|more detail|continue)\b/i.test(latinNormalized);

  const wantsComparison =
    /(?:^|\s)(?:قارن|قارن بينهم|الفرق بينهم)(?:\s|$)/.test(arNormalized) ||
    /\b(compare|comparison)\b/i.test(latinNormalized);

  const hasFollowUpPronoun =
    /(?:^|\s)(?:دي|ده|هذه|هادي|الايه دي|بتاع الايه دي|نفس الايه|تفسيرها|معناها)(?:\s|$)/.test(arNormalized) ||
    /\b(that|it|this verse|the previous one)\b/i.test(latinNormalized);

  return {
    explicitRef,
    malformedRef,
    hasSurahFatihaAlias,
    hasOtherSurahMention,
    hasAyahWord,
    ayahNumber,
    hasZeroAyahWord,
    wantsTafsir,
    wantsVerseText,
    wantsSource,
    wantsNext,
    wantsPrev,
    wantsMore,
    wantsComparison,
    hasFollowUpPronoun,
  };
}
