import { VERSES } from '../data/verses';
import { getTafsirRendering } from '../data/translations';
import { LOCALE_IDS } from '../data/locales';
import { TAFSIR_TERMS_NORMALIZED } from './aliases';
import { normalizeArabicForSearch } from './normalizeArabic';
import { normalizeDigits } from './normalizeDigits';
import { parseAliasReference, parseExplicitReference } from './parseReference';
import type { LookupOutcome } from './types';
import type { VerseRecord } from '../types/content';

interface IndexedVerse {
  verse: VerseRecord;
  normalizedAyahWithoutNumber: string;
  normalizedTafsirAr: string;
  normalizedTafsirAllLocales: string[];
}

const INDEXED_VERSES: readonly IndexedVerse[] = VERSES.map((verse) => {
  // Strip trailing ayah number e.g. (١) so both "بسم الله الرحمن الرحيم" and "بسم الله الرحمن الرحيم (١)" match
  const normAyah = normalizeArabicForSearch(verse.textUthmaniAr)
    .replace(/\s*\d+\s*$/, '')
    .trim();

  const normTafsirAr = normalizeArabicForSearch(verse.tafsirParagraphsAr.join(' '));

  const otherLocaleTexts = LOCALE_IDS.filter((id) => id !== 'ar').map((localeId) => {
    const rendering = getTafsirRendering(localeId, verse.id);
    const joined = rendering.paragraphs.join(' ');
    return localeId.startsWith('ar') || localeId === 'ur'
      ? normalizeArabicForSearch(joined)
      : joined.toLowerCase().replace(/\s+/g, ' ').trim();
  });

  return {
    verse,
    normalizedAyahWithoutNumber: normAyah,
    normalizedTafsirAr: normTafsirAr,
    normalizedTafsirAllLocales: otherLocaleTexts,
  };
});

function stripTafsirNoise(normalizedQuery: string): string {
  let cleaned = normalizedQuery;
  for (const term of TAFSIR_TERMS_NORMALIZED) {
    if (term.length >= 4) {
      cleaned = cleaned.replace(new RegExp(`\\b${term}\\b`, 'gi'), ' ');
    }
  }
  return cleaned.replace(/\s+/g, ' ').trim();
}

/**
 * Deterministic, non-generative local lookup across the 5 supplied Al-Fatiha verses.
 */
export function matchVerse(rawQuery: string): LookupOutcome {
  const trimmed = rawQuery.trim();
  if (!trimmed) {
    return { kind: 'no_match', matchedQuery: rawQuery };
  }

  // 1. Explicit Surah:Ayah reference (e.g., 1:1, 1/2, 1-5, quran:1:3)
  const explicit = parseExplicitReference(trimmed);
  if (explicit.kind === 'valid' && explicit.verseId) {
    const found = VERSES.find((v) => v.id === explicit.verseId);
    if (found) {
      return {
        kind: 'match',
        verse: found,
        reason: 'explicit_reference',
        matchedQuery: trimmed,
      };
    }
  }
  if (explicit.kind === 'outside_dataset') {
    return {
      kind: 'outside_dataset',
      matchedQuery: trimmed,
      detectedReference: { surah: explicit.surah, ayah: explicit.ayah },
    };
  }
  if (explicit.kind === 'malformed') {
    return {
      kind: 'malformed_reference',
      matchedQuery: trimmed,
    };
  }

  // 2. Multilingual Surah + Ayah alias / number / ordinal
  const aliasRef = parseAliasReference(trimmed);
  if (aliasRef.kind === 'valid' && aliasRef.verseId) {
    const found = VERSES.find((v) => v.id === aliasRef.verseId);
    if (found) {
      const reason = /^\d+$/.test(normalizeDigits(trimmed))
        ? 'ayah_number_only'
        : 'surah_ayah_alias';
      return {
        kind: 'match',
        verse: found,
        reason,
        matchedQuery: trimmed,
      };
    }
  }
  if (aliasRef.kind === 'outside_dataset') {
    return {
      kind: 'outside_dataset',
      matchedQuery: trimmed,
      detectedReference: { surah: aliasRef.surah, ayah: aliasRef.ayah },
    };
  }

  // 3. Exact normalized Arabic verse text
  const normArQuery = normalizeArabicForSearch(trimmed).replace(/\s*\d+\s*$/, '').trim();
  if (normArQuery.length >= 4) {
    const exactMatch = INDEXED_VERSES.find(
      (item) => item.normalizedAyahWithoutNumber === normArQuery
    );
    if (exactMatch) {
      return {
        kind: 'match',
        verse: exactMatch.verse,
        reason: 'exact_verse_text',
        matchedQuery: trimmed,
      };
    }
  }

  // 4. Distinctive substring in supplied Arabic verse text (must be >= 3 chars)
  const cleanedArQuery = stripTafsirNoise(normArQuery);
  if (cleanedArQuery.length >= 3) {
    const verseMatches = INDEXED_VERSES.filter((item) =>
      item.normalizedAyahWithoutNumber.includes(cleanedArQuery)
    );
    if (verseMatches.length === 1 && verseMatches[0]) {
      return {
        kind: 'match',
        verse: verseMatches[0].verse,
        reason: 'verse_substring',
        matchedQuery: trimmed,
      };
    }
    if (verseMatches.length > 1) {
      return {
        kind: 'ambiguous',
        candidates: verseMatches.map((m) => m.verse),
        matchedQuery: trimmed,
      };
    }
  }

  // 5. Known phrase in Tafsir text (Arabic or localized), only if unique
  const lowerQuery = normalizeDigits(trimmed).toLowerCase().replace(/\s+/g, ' ').trim();
  if (cleanedArQuery.length >= 5 || lowerQuery.length >= 6) {
    const tafsirMatches = INDEXED_VERSES.filter((item) => {
      if (cleanedArQuery.length >= 5 && item.normalizedTafsirAr.includes(cleanedArQuery)) {
        return true;
      }
      if (lowerQuery.length >= 6) {
        return item.normalizedTafsirAllLocales.some((text) => text.includes(lowerQuery));
      }
      return false;
    });

    if (tafsirMatches.length === 1 && tafsirMatches[0]) {
      return {
        kind: 'match',
        verse: tafsirMatches[0].verse,
        reason: 'tafsir_phrase',
        matchedQuery: trimmed,
      };
    }
    if (tafsirMatches.length > 1) {
      return {
        kind: 'ambiguous',
        candidates: tafsirMatches.map((m) => m.verse),
        matchedQuery: trimmed,
      };
    }
  }

  // 6. Question-like queries or general religious terms -> outside_dataset
  if (
    /[?؟]$/.test(trimmed) ||
    /^(what|how|why|when|who|is|are|can|do|does|ما|هل|كيف|لماذا|حكم|اركان|أركان)/i.test(trimmed)
  ) {
    return {
      kind: 'outside_dataset',
      matchedQuery: trimmed,
    };
  }

  return {
    kind: 'no_match',
    matchedQuery: trimmed,
  };
}
