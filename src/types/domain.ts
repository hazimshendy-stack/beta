export type UiLanguage = 'ar' | 'en' | 'fr' | 'es' | 'tr' | 'ur' | 'id' | 'ms';

export type ArabicTafsirLocale =
  | 'ar'
  | 'ar-EG'
  | 'ar-LB'
  | 'ar-SA'
  | 'ar-IQ'
  | 'ar-MA'
  | 'ar-SD';

export type TafsirLocale = ArabicTafsirLocale | Exclude<UiLanguage, 'ar'>;

export type TextDirection = 'rtl' | 'ltr';

export type VerseId = `quran:${number}:${number}`;

export type Intent =
  | 'GREETING'
  | 'FAREWELL'
  | 'THANKS'
  | 'IDENTITY'
  | 'HELP_CAPABILITIES'
  | 'VERSE_LOOKUP'
  | 'VERSE_TEXT_REQUEST'
  | 'TAFSIR_REQUEST'
  | 'VERSE_AND_TAFSIR'
  | 'TOPIC_LOOKUP'
  | 'MEANING_LOOKUP'
  | 'SOURCE_REQUEST'
  | 'LANGUAGE_REQUEST'
  | 'DIALECT_REQUEST'
  | 'FOLLOW_UP'
  | 'CLARIFICATION_RESPONSE'
  | 'OUT_OF_SCOPE_RELIGIOUS'
  | 'OUT_OF_SCOPE_GENERAL'
  | 'AMBIGUOUS'
  | 'TYPO_OR_MALFORMED_QUERY'
  | 'ADVERSARIAL_OR_UNSUPPORTED_INSTRUCTION'
  | 'UNKNOWN';

export interface QuranVerse {
  id: VerseId;
  surahNumber: number;
  surahNameAr: string;
  surahNameEn: string;
  ayahNumber: number;
  arabicText: string; // immutable exact source
  searchText: string; // derived, search-only
  aliases: string[];
  sourceLabel: string;
}

export interface TafsirRendering {
  verseId: VerseId;
  locale: TafsirLocale;
  workName: string;
  paragraphs: readonly string[]; // immutable exact source strings
  status: 'source_original' | 'owner_approved';
}

export type AnswerMode = 'verse_only' | 'tafsir_only' | 'verse_and_tafsir' | 'source' | 'comparison' | 'other';

export interface ConversationState {
  lastVerseIds: VerseId[];
  lastAnswerMode: AnswerMode;
  lastOutputLanguage: UiLanguage;
  lastArabicDialect: ArabicTafsirLocale;
  pendingClarificationVerseIds: VerseId[];
  surahContextEstablished: boolean;
}

export type AnswerBlock =
  | { type: 'text'; text: string; dir?: TextDirection }
  | {
      type: 'verse';
      verseId: VerseId;
      surahNumber: number;
      ayahNumber: number;
      arabicText: string;
    }
  | {
      type: 'tafsir';
      verseId: VerseId;
      workName: string;
      paragraphs: readonly string[];
      locale: TafsirLocale;
      dir: TextDirection;
    }
  | {
      type: 'source';
      verseId: VerseId;
      surahNumber: number;
      ayahNumber: number;
      workName: string;
    }
  | {
      type: 'clarification';
      candidates: {
        verseId: VerseId;
        surahNumber: number;
        ayahNumber: number;
        arabicText: string;
      }[];
    };

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  createdAt: number;
  text?: string;
  answerBlocks?: AnswerBlock[];
}

export interface Conversation {
  id: string;
  title: string;
  createdAt: number;
  updatedAt: number;
  pinned?: boolean;
  messages: ChatMessage[];
  state: ConversationState;
}

// Future-ready data contracts (schema only; no fake records)
export interface HadithRecord {
  id: string;
  collection: string;
  reference: string;
  arabicText: string;
  grade: string;
  provenance: string;
}

export interface ScholarlyStatement {
  id: string;
  scholar: string;
  work: string;
  topic: string;
  text: string;
}

export interface FiqhIssue {
  id: string;
  topic: string;
  evidenceRefs: string[];
  summary: string;
}
