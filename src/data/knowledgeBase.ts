import seedData from '@content/seed-tafsir-ar.json';
import translationsJson from '@content/tafsir-translations.json';
import { normalizeArabicForSearch } from '../engine/queryNormalizer';
import type { ArabicTafsirLocale, QuranVerse, TafsirLocale, TafsirRendering, VerseId } from '../types/domain';

export const QURAN_VERSES: readonly QuranVerse[] = seedData.verses.map((v) => ({
  id: v.id as VerseId,
  surahNumber: v.surahNumber,
  surahNameAr: v.surahNameAr,
  surahNameEn: v.surahNameEn,
  ayahNumber: v.ayahNumber,
  arabicText: v.textUthmaniAr,
  searchText: normalizeArabicForSearch(v.textUthmaniAr).replace(/\s*\d+\s*$/, '').trim(),
  aliases: [
    `1:${v.ayahNumber}`,
    `الفاتحة ${v.ayahNumber}`,
    `Al-Fatiha ${v.ayahNumber}`,
  ],
  sourceLabel: seedData.sourceMetadata.tafsirLabelAr,
}));

export const QURAN_VERSE_MAP: Record<VerseId, QuranVerse> = QURAN_VERSES.reduce(
  (acc, v) => {
    acc[v.id] = v;
    return acc;
  },
  {} as Record<VerseId, QuranVerse>
);

const ARABIC_SOURCE_PARAGRAPHS: Record<VerseId, readonly string[]> = seedData.verses.reduce(
  (acc, v) => {
    acc[v.id as VerseId] = v.tafsirParagraphsAr;
    return acc;
  },
  {} as Record<VerseId, readonly string[]>
);

interface RawLocaleData {
  status: 'owner_approved';
  verses: Record<string, { paragraphs: string[] }>;
}

const RAW_TRANSLATIONS = translationsJson.locales as Record<string, RawLocaleData>;

export const ARABIC_TAFSIR_LOCALES: readonly ArabicTafsirLocale[] = [
  'ar',
  'ar-EG',
  'ar-LB',
  'ar-SA',
  'ar-IQ',
  'ar-MA',
  'ar-SD',
];

export const ALL_TARGET_LOCALES: readonly Exclude<TafsirLocale, 'ar'>[] = [
  'ar-EG',
  'ar-LB',
  'ar-SA',
  'ar-IQ',
  'ar-MA',
  'ar-SD',
  'en',
  'fr',
  'es',
  'tr',
  'ur',
  'id',
  'ms',
];

export function getStoredTafsir(verseId: VerseId, locale: TafsirLocale): TafsirRendering | null {
  if (!QURAN_VERSE_MAP[verseId]) return null;

  if (locale === 'ar') {
    const paragraphs = ARABIC_SOURCE_PARAGRAPHS[verseId] ?? [];
    return {
      verseId,
      locale: 'ar',
      workName: 'التفسير الميسر',
      paragraphs,
      status: 'source_original',
    };
  }

  const bundle = RAW_TRANSLATIONS[locale];
  const entry = bundle?.verses?.[verseId];
  if (!bundle || !entry || !Array.isArray(entry.paragraphs) || entry.paragraphs.length === 0) {
    return null;
  }

  return {
    verseId,
    locale,
    workName: locale.startsWith('ar') ? 'التفسير الميسر' : 'Tafsir al-Muyassar',
    paragraphs: entry.paragraphs,
    status: bundle.status,
  };
}

export function validateKnowledgeIntegrity(): { ok: boolean; errors: string[] } {
  const errors: string[] = [];

  if (QURAN_VERSES.length !== 5) {
    errors.push(`Expected 5 Quran verses, found ${QURAN_VERSES.length}`);
  }

  const expectedIds: VerseId[] = ['quran:1:1', 'quran:1:2', 'quran:1:3', 'quran:1:4', 'quran:1:5'];
  for (const id of expectedIds) {
    const verse = QURAN_VERSE_MAP[id];
    if (!verse) {
      errors.push(`Missing source verse ${id}`);
      continue;
    }
    if (!verse.arabicText.trim()) {
      errors.push(`Empty arabicText for ${id}`);
    }
    const arTafsir = getStoredTafsir(id, 'ar');
    if (!arTafsir || arTafsir.paragraphs.length === 0) {
      errors.push(`Empty Arabic source Tafsir for ${id}`);
    }
  }

  let targetCount = 0;
  for (const locale of ALL_TARGET_LOCALES) {
    for (const id of expectedIds) {
      const arTafsir = getStoredTafsir(id, 'ar');
      const rendering = getStoredTafsir(id, locale);
      if (!rendering) {
        errors.push(`Missing rendering for ${locale} / ${id}`);
        continue;
      }
      if (rendering.status !== 'owner_approved') {
        errors.push(`Invalid status for ${locale} / ${id}: ${rendering.status}`);
      }
      if (arTafsir && rendering.paragraphs.length !== arTafsir.paragraphs.length) {
        errors.push(
          `Paragraph count mismatch for ${locale} / ${id}: expected ${arTafsir.paragraphs.length}, got ${rendering.paragraphs.length}`
        );
      }
      if (rendering.paragraphs.some((p) => p.trim().length === 0)) {
        errors.push(`Empty paragraph in ${locale} / ${id}`);
      }
      targetCount += 1;
    }
  }

  if (targetCount !== 65) {
    errors.push(`Expected 65 target renderings, validated ${targetCount}`);
  }

  return { ok: errors.length === 0, errors };
}
