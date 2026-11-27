import type { VerseId, VerseRecord } from '../types/content';

export type MatchReason =
  | 'explicit_reference'
  | 'surah_ayah_alias'
  | 'ayah_number_only'
  | 'exact_verse_text'
  | 'verse_substring'
  | 'tafsir_phrase';

export type LookupOutcome =
  | {
      kind: 'match';
      verse: VerseRecord;
      reason: MatchReason;
      matchedQuery: string;
    }
  | {
      kind: 'ambiguous';
      candidates: VerseRecord[];
      matchedQuery: string;
    }
  | {
      kind: 'outside_dataset';
      matchedQuery: string;
      detectedReference?: { surah?: number; ayah?: number };
    }
  | {
      kind: 'malformed_reference';
      matchedQuery: string;
    }
  | {
      kind: 'no_match';
      matchedQuery: string;
    };

export interface ParsedReference {
  kind: 'valid' | 'outside_dataset' | 'malformed' | 'none';
  surah?: number;
  ayah?: number;
  verseId?: VerseId;
}
