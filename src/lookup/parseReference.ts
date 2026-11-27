import type { AyahNumber, VerseId } from '../types/content';
import { AYAH_TERMS_NORMALIZED, ORDINAL_TO_AYAH, SURAH_ALIASES_NORMALIZED } from './aliases';
import { normalizeArabicForSearch } from './normalizeArabic';
import { normalizeDigits } from './normalizeDigits';
import type { ParsedReference } from './types';

function toValidVerseId(surah: number, ayah: number): ParsedReference {
  if (surah === 1 && ayah >= 1 && ayah <= 5 && Number.isInteger(ayah)) {
    return {
      kind: 'valid',
      surah: 1,
      ayah,
      verseId: `quran:1:${ayah as AyahNumber}` as VerseId,
    };
  }
  return {
    kind: 'outside_dataset',
    surah,
    ayah,
  };
}

/**
 * Parses explicit Surah:Ayah references such as `1:1`, `1/2`, `1-5`, `quran:1:3`.
 */
export function parseExplicitReference(rawQuery: string): ParsedReference {
  const normalized = normalizeDigits(rawQuery).trim();

  // Check malformed explicit reference like "1:" or ":2" or "1/abc"
  if (/^(?:quran[:/\s-]*)?\d+\s*[:/]\s*$/i.test(normalized) || /^[:/]\s*\d+$/.test(normalized)) {
    return { kind: 'malformed' };
  }

  const explicitMatch = normalized.match(/(?:quran\s*[:/\-]\s*)?(\d{1,3})\s*[:/\-]\s*(\d{1,3})/i);
  if (explicitMatch) {
    const surah = Number(explicitMatch[1]);
    const ayah = Number(explicitMatch[2]);
    return toValidVerseId(surah, ayah);
  }

  return { kind: 'none' };
}

/**
 * Parses multilingual Surah + Ayah alias queries such as:
 * "الفاتحة 2", "Al-Fatiha verse 5 tafsir al muyassar", "Surah Al-Fatihah ayat 3"
 */
export function parseAliasReference(rawQuery: string): ParsedReference {
  const digitsNormalized = normalizeDigits(rawQuery);
  const lower = digitsNormalized.toLowerCase().trim();
  const arNorm = normalizeArabicForSearch(digitsNormalized);

  const hasSurahAlias = SURAH_ALIASES_NORMALIZED.some(
    (alias) => lower.includes(alias) || arNorm.includes(alias)
  );

  const hasAyahTerm = AYAH_TERMS_NORMALIZED.some(
    (term) => lower.includes(term) || arNorm.includes(term)
  );

  // Extract numeric token if present
  const numberMatches = digitsNormalized.match(/\b(\d{1,3})\b/g);
  if (numberMatches && numberMatches.length === 1) {
    const num = Number(numberMatches[0]);
    if (hasSurahAlias || hasAyahTerm || digitsNormalized.trim() === String(num)) {
      return toValidVerseId(1, num);
    }
  }

  // Extract ordinal token if present alongside Surah or Ayah term
  if (hasSurahAlias || hasAyahTerm) {
    const tokens = arNorm.split(' ').concat(lower.replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/));
    for (const token of tokens) {
      const mapped = ORDINAL_TO_AYAH[token];
      if (mapped !== undefined) {
        return toValidVerseId(1, mapped);
      }
    }
  }

  return { kind: 'none' };
}
