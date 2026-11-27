import translationsJson from '@content/tafsir-translations.json';
import type { TafsirRendering, TranslationStatus, VerseId } from '../types/content';
import type { LocaleId } from '../types/locale';
import { getVerseById } from './verses';

interface RawLocaleBundle {
  status: TranslationStatus;
  verses: Record<string, { paragraphs: string[] }>;
}

const RAW_LOCALES = translationsJson.locales as Record<string, RawLocaleBundle>;

export const APPROVAL_SCOPE_NOTE = translationsJson.approvalScope;

export function getTafsirRendering(locale: LocaleId, verseId: VerseId): TafsirRendering {
  const sourceVerse = getVerseById(verseId);
  const sourceParagraphCount = sourceVerse.tafsirParagraphsAr.length;

  if (locale === 'ar') {
    return {
      locale: 'ar',
      verseId,
      paragraphs: sourceVerse.tafsirParagraphsAr,
      status: 'source_original',
      sourceParagraphCount,
      approvalNote: 'النص العربي المصدر المقدم من مالك المشروع للنسخة التجريبية.',
    };
  }

  const localeBundle = RAW_LOCALES[locale];
  const entry = localeBundle?.verses?.[verseId];

  if (!localeBundle || !entry || !Array.isArray(entry.paragraphs) || entry.paragraphs.length === 0) {
    return {
      locale,
      verseId,
      paragraphs: [],
      status: 'pending_review',
      sourceParagraphCount,
      approvalNote: APPROVAL_SCOPE_NOTE,
    };
  }

  return {
    locale,
    verseId,
    paragraphs: entry.paragraphs,
    status: localeBundle.status,
    sourceParagraphCount,
    approvalNote: APPROVAL_SCOPE_NOTE,
  };
}
