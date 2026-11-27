import seedData from '@content/seed-tafsir-ar.json';
import type { AyahNumber, SourceMetadata, VerseId, VerseRecord } from '../types/content';

export const SOURCE_METADATA: SourceMetadata = seedData.sourceMetadata as SourceMetadata;

export const VERSES: readonly VerseRecord[] = seedData.verses as VerseRecord[];

export const VERSE_MAP: Record<VerseId, VerseRecord> = VERSES.reduce(
  (acc, verse) => {
    acc[verse.id] = verse;
    return acc;
  },
  {} as Record<VerseId, VerseRecord>
);

export function getVerseById(id: VerseId): VerseRecord {
  return VERSE_MAP[id];
}

export function getVerseByAyah(ayah: number): VerseRecord | undefined {
  if (ayah < 1 || ayah > 5 || !Number.isInteger(ayah)) return undefined;
  return VERSE_MAP[`quran:1:${ayah as AyahNumber}`];
}
