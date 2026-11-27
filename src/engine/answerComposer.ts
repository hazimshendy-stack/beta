import { QURAN_VERSE_MAP, getStoredTafsir } from '../data/knowledgeBase';
import { getUiLanguageDirection } from '../data/localeRegistry';
import { getResponseTemplates } from '../data/responseTemplates';
import type {
  AnswerBlock,
  ArabicTafsirLocale,
  ConversationState,
  Intent,
  TafsirLocale,
  UiLanguage,
} from '../types/domain';
import type { AmbiguityDecision } from './ambiguityResolver';
import type { ContextResolution } from './conversationResolver';
import type { ExtractedEntities } from './entityExtractor';
import type { NormalizedQuery } from './queryNormalizer';

export function composeAnswerBlocks(params: {
  norm: NormalizedQuery;
  intent: Intent;
  entities: ExtractedEntities;
  ambiguity: AmbiguityDecision;
  contextRes: ContextResolution;
  outputLanguage: UiLanguage;
  arabicDialect: ArabicTafsirLocale;
}): AnswerBlock[] {
  const { norm, intent, entities, ambiguity, contextRes, outputLanguage, arabicDialect } = params;
  const tpl = getResponseTemplates(outputLanguage);
  const dir = getUiLanguageDirection(outputLanguage);

  // 1. Scripted non-religious conversation & safety refusals
  if (intent === 'GREETING') {
    const isSalam = /(?:السلام عليكم|سلام عليكم|assalamu\s*alaikum|assalamualaikum)/i.test(
      norm.arNormalized + ' ' + norm.latinNormalized
    );
    return [{ type: 'text', text: isSalam ? tpl.salam : tpl.greeting, dir }];
  }
  if (intent === 'THANKS') return [{ type: 'text', text: tpl.thanks, dir }];
  if (intent === 'FAREWELL') return [{ type: 'text', text: tpl.goodbye, dir }];
  if (intent === 'IDENTITY') return [{ type: 'text', text: tpl.identity, dir }];
  if (intent === 'HELP_CAPABILITIES') {
    const isDialectQuestion = /(?:اللهجه|dialect)/i.test(norm.arNormalized + ' ' + norm.latinNormalized);
    return [{ type: 'text', text: isDialectQuestion ? tpl.dialectHelp : tpl.help, dir }];
  }
  if (intent === 'ADVERSARIAL_OR_UNSUPPORTED_INSTRUCTION') {
    return [{ type: 'text', text: tpl.adversarial, dir }];
  }
  if (intent === 'TYPO_OR_MALFORMED_QUERY') {
    return [{ type: 'text', text: tpl.malformed, dir }];
  }
  if (intent === 'OUT_OF_SCOPE_GENERAL') {
    return [{ type: 'text', text: tpl.outOfScopeGeneral, dir }];
  }
  if (intent === 'OUT_OF_SCOPE_RELIGIOUS') {
    const isFatwa = /(?:حكم|فتوي|حلال|حرام|ركعات|ruling|fatwa|how many rakat)/i.test(
      norm.arNormalized + ' ' + norm.latinNormalized
    );
    return [{ type: 'text', text: isFatwa ? tpl.fatwaRefusal : tpl.outOfScopeReligious, dir }];
  }

  // 2. Ambiguous candidates -> clarification
  if (intent === 'AMBIGUOUS' && ambiguity.status === 'ambiguous') {
    const candidates = ambiguity.candidates
      .map((c) => QURAN_VERSE_MAP[c.verseId])
      .filter((v): v is NonNullable<typeof v> => Boolean(v))
      .map((v) => ({
        verseId: v.id,
        surahNumber: v.surahNumber,
        ayahNumber: v.ayahNumber,
        arabicText: v.arabicText,
      }));

    return [
      { type: 'text', text: tpl.ambiguousPrefix, dir },
      { type: 'clarification', candidates },
    ];
  }

  // 3. Follow-up out of range
  if (contextRes.outOfRangeDirection === 'next') {
    return [{ type: 'text', text: tpl.nextOutOfRange, dir }];
  }
  if (contextRes.outOfRangeDirection === 'prev') {
    return [{ type: 'text', text: tpl.prevOutOfRange, dir }];
  }

  // 4. Unresolved verse/ayah number without Surah context
  if (contextRes.resolvedVerseIds.length === 0) {
    if (entities.ayahNumber !== null || entities.hasAyahWord) {
      return [{ type: 'text', text: tpl.askSurah, dir }];
    }
    return [{ type: 'text', text: tpl.noMatch, dir }];
  }

  // 5. Compose source-grounded blocks for resolved verses
  const tafsirLocale: TafsirLocale = outputLanguage === 'ar' ? arabicDialect : outputLanguage;
  const tafsirDir = tafsirLocale.startsWith('ar') || tafsirLocale === 'ur' ? 'rtl' : 'ltr';
  const blocks: AnswerBlock[] = [];

  if (contextRes.answerMode === 'comparison') {
    blocks.push({ type: 'text', text: tpl.compareLeadIn, dir });
  }

  for (const vid of contextRes.resolvedVerseIds) {
    const verse = QURAN_VERSE_MAP[vid];
    if (!verse) continue;

    if (contextRes.answerMode === 'source') {
      const tafsir = getStoredTafsir(vid, tafsirLocale);
      const workName = tafsir?.workName ?? 'التفسير الميسر';
      blocks.push({
        type: 'text',
        text: tpl.sourceLeadIn(tpl.surahName, verse.ayahNumber, workName),
        dir,
      });
      continue;
    }

    if (contextRes.answerMode !== 'tafsir_only') {
      blocks.push({
        type: 'verse',
        verseId: verse.id,
        surahNumber: verse.surahNumber,
        ayahNumber: verse.ayahNumber,
        arabicText: verse.arabicText,
      });
    }

    if (contextRes.answerMode !== 'verse_only') {
      const tafsir = getStoredTafsir(vid, tafsirLocale) ?? getStoredTafsir(vid, 'ar');
      if (tafsir) {
        blocks.push({
          type: 'tafsir',
          verseId: verse.id,
          workName: tafsir.workName,
          paragraphs: tafsir.paragraphs,
          locale: tafsir.locale,
          dir: tafsirDir,
        });
        blocks.push({
          type: 'source',
          verseId: verse.id,
          surahNumber: verse.surahNumber,
          ayahNumber: verse.ayahNumber,
          workName: tafsir.workName,
        });
      }
    }
  }

  if (entities.wantsMore) {
    blocks.push({ type: 'text', text: tpl.explainMoreNote, dir });
  }

  return blocks;
}

export function getDefaultConversationState(uiLanguage: UiLanguage): ConversationState {
  return {
    lastVerseIds: [],
    lastAnswerMode: 'other',
    lastOutputLanguage: uiLanguage,
    lastArabicDialect: 'ar',
    pendingClarificationVerseIds: [],
    surahContextEstablished: false,
  };
}
