import type { LocaleId } from './locale';

export type AyahNumber = 1 | 2 | 3 | 4 | 5;

export type VerseId = `quran:1:${AyahNumber}`;

export type TranslationStatus =
  | 'source_original'
  | 'owner_approved'
  | 'pending_review';

export type SourceVerificationStatus = 'owner_supplied_unverified';

export interface SourceMetadata {
  surahNumber: 1;
  surahNameAr: 'الفاتحة';
  surahNameEn: 'Al-Fatiha';
  ayahRange: [1, 5];
  tafsirLabelAr: 'التفسير الميسر';
  tafsirLabelEn: 'Tafsir al-Muyassar';
  sourceLocale: 'ar';
  provenance: string;
  verificationStatus: SourceVerificationStatus;
}

export interface VerseRecord {
  id: VerseId;
  surahNumber: 1;
  surahNameAr: 'الفاتحة';
  surahNameEn: 'Al-Fatiha';
  ayahNumber: AyahNumber;
  textUthmaniAr: string;
  tafsirParagraphsAr: string[];
  tafsirStatus: 'source_original';
}

export interface TafsirRendering {
  locale: LocaleId;
  verseId: VerseId;
  paragraphs: string[];
  status: TranslationStatus;
  sourceParagraphCount: number;
  approvalNote: string;
}
