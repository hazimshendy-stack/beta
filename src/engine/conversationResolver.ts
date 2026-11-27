import { QURAN_VERSE_MAP } from '../data/knowledgeBase';
import type { AnswerMode, ConversationState, Intent, VerseId } from '../types/domain';
import type { AmbiguityDecision } from './ambiguityResolver';
import type { ExtractedEntities } from './entityExtractor';

export interface ContextResolution {
  resolvedVerseIds: VerseId[];
  answerMode: AnswerMode;
  outOfRangeDirection?: 'next' | 'prev';
  isClarificationPick?: boolean;
  clarificationInvalid?: boolean;
}

export function resolveConversationContext(
  intent: Intent,
  entities: ExtractedEntities,
  ambiguity: AmbiguityDecision,
  state: ConversationState
): ContextResolution {
  // Pending clarification selection (e.g., "الأولى")
  if (intent === 'CLARIFICATION_RESPONSE' && state.pendingClarificationVerseIds.length > 0) {
    const pick = entities.ayahNumber;
    if (pick !== null) {
      const targetId = `quran:1:${pick}` as VerseId;
      if (state.pendingClarificationVerseIds.includes(targetId)) {
        return {
          resolvedVerseIds: [targetId],
          answerMode: 'verse_and_tafsir',
          isClarificationPick: true,
        };
      }
      // Or ordinal index into pending list (1st, 2nd...)
      const indexed = state.pendingClarificationVerseIds[pick - 1];
      if (indexed) {
        return {
          resolvedVerseIds: [indexed],
          answerMode: 'verse_and_tafsir',
          isClarificationPick: true,
        };
      }
    }
    return {
      resolvedVerseIds: [],
      answerMode: 'other',
      clarificationInvalid: true,
    };
  }

  // Follow-ups on active verses
  if (intent === 'FOLLOW_UP' || intent === 'DIALECT_REQUEST' || intent === 'LANGUAGE_REQUEST' || intent === 'SOURCE_REQUEST') {
    const lastId = state.lastVerseIds[state.lastVerseIds.length - 1];
    if (!lastId || !QURAN_VERSE_MAP[lastId]) {
      return { resolvedVerseIds: [], answerMode: 'other' };
    }

    const currentAyah = QURAN_VERSE_MAP[lastId].ayahNumber;

    if (entities.wantsNext) {
      const nextAyah = currentAyah + 1;
      if (nextAyah <= 5) {
        return { resolvedVerseIds: [`quran:1:${nextAyah}`], answerMode: 'verse_and_tafsir' };
      }
      return { resolvedVerseIds: [], answerMode: 'other', outOfRangeDirection: 'next' };
    }

    if (entities.wantsPrev) {
      const prevAyah = currentAyah - 1;
      if (prevAyah >= 1) {
        return { resolvedVerseIds: [`quran:1:${prevAyah}`], answerMode: 'verse_and_tafsir' };
      }
      return { resolvedVerseIds: [], answerMode: 'other', outOfRangeDirection: 'prev' };
    }

    if (entities.wantsComparison && state.lastVerseIds.length >= 2) {
      return { resolvedVerseIds: state.lastVerseIds.slice(0, 2), answerMode: 'comparison' };
    }

    if (entities.wantsSource) {
      return { resolvedVerseIds: [lastId], answerMode: 'source' };
    }

    if (entities.wantsVerseText && !entities.wantsTafsir) {
      return { resolvedVerseIds: [lastId], answerMode: 'verse_only' };
    }

    if (entities.wantsTafsir && !entities.wantsVerseText) {
      return { resolvedVerseIds: [lastId], answerMode: 'tafsir_only' };
    }

    if (entities.wantsMore) {
      return { resolvedVerseIds: [lastId], answerMode: 'tafsir_only' };
    }

    return { resolvedVerseIds: [lastId], answerMode: 'verse_and_tafsir' };
  }

  // Direct match from current query: default to verse + full Tafsir unless user explicitly asked for verse-only or tafsir-only
  if (ambiguity.status === 'resolved') {
    const mode: AnswerMode =
      intent === 'VERSE_TEXT_REQUEST'
        ? 'verse_only'
        : 'verse_and_tafsir';

    return {
      resolvedVerseIds: [ambiguity.winner.verseId],
      answerMode: mode,
    };
  }

  return { resolvedVerseIds: [], answerMode: 'other' };
}
