import type { AnswerBlock, ConversationState, Intent, UiLanguage } from '../types/domain';
import { resolveAmbiguity } from './ambiguityResolver';
import { composeAnswerBlocks } from './answerComposer';
import { validateAnswerBlocks } from './answerValidator';
import { rankCandidates } from './candidateRanker';
import { retrieveCandidates } from './candidateRetriever';
import { resolveConversationContext } from './conversationResolver';
import { detectArabicDialect } from './dialectDetector';
import { extractEntities } from './entityExtractor';
import { classifyIntent } from './intentClassifier';
import { detectLanguage } from './languageDetector';
import { normalizeQuery } from './queryNormalizer';

export interface EngineOutput {
  intent: Intent;
  answerBlocks: AnswerBlock[];
  nextState: ConversationState;
  outputLanguage: UiLanguage;
}

/**
 * Main deterministic pipeline:
 * message -> normalize -> language/dialect -> entities -> retrieve -> rank
 * -> ambiguity -> intent -> conversation context -> compose -> source validate
 */
export function processUserMessage(
  rawMessage: string,
  state: ConversationState,
  savedUiLanguage: UiLanguage
): EngineOutput {
  const norm = normalizeQuery(rawMessage);
  const langRes = detectLanguage(norm, savedUiLanguage);
  const outputLanguage = langRes.effectiveOutputLanguage;

  const dialectRes =
    outputLanguage === 'ar'
      ? detectArabicDialect(norm, state.lastArabicDialect)
      : { locale: 'ar' as const, isExplicit: false, confidence: 0.5 };

  const entities = extractEntities(norm);
  const rawCandidates = retrieveCandidates(norm, entities, state.surahContextEstablished);
  const ranked = rankCandidates(rawCandidates);
  const ambiguity = resolveAmbiguity(ranked);

  const intent = classifyIntent(norm, entities, ambiguity, langRes, dialectRes, state);
  const contextRes = resolveConversationContext(intent, entities, ambiguity, state);

  const composed = composeAnswerBlocks({
    norm,
    intent,
    entities,
    ambiguity,
    contextRes,
    outputLanguage,
    arabicDialect: dialectRes.locale,
  });

  const validated = validateAnswerBlocks(composed);
  const finalBlocks: AnswerBlock[] = validated.valid
    ? validated.blocks
    : [{ type: 'text', text: 'Source validation failed.' }];

  const nextState: ConversationState = {
    lastVerseIds:
      contextRes.resolvedVerseIds.length > 0 ? contextRes.resolvedVerseIds : state.lastVerseIds,
    lastAnswerMode:
      contextRes.resolvedVerseIds.length > 0 ? contextRes.answerMode : state.lastAnswerMode,
    lastOutputLanguage: outputLanguage,
    lastArabicDialect: outputLanguage === 'ar' ? dialectRes.locale : state.lastArabicDialect,
    pendingClarificationVerseIds:
      intent === 'AMBIGUOUS' && ambiguity.status === 'ambiguous'
        ? ambiguity.candidates.map((c) => c.verseId)
        : [],
    surahContextEstablished:
      state.surahContextEstablished ||
      entities.hasSurahFatihaAlias ||
      contextRes.resolvedVerseIds.length > 0,
  };

  return {
    intent,
    answerBlocks: finalBlocks,
    nextState,
    outputLanguage,
  };
}
