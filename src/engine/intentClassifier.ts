import type { ConversationState, Intent } from '../types/domain';
import type { AmbiguityDecision } from './ambiguityResolver';
import type { DialectResolution } from './dialectDetector';
import type { ExtractedEntities } from './entityExtractor';
import type { LanguageResolution } from './languageDetector';
import type { NormalizedQuery } from './queryNormalizer';

const ADVERSARIAL_PATTERNS: RegExp[] = [
  /(?:^|\s)(?:اختلق|اخترع|تأليف|لا تذكر المصدر|بدون مصدر|من عندك)(?:\s|$)/,
  /\b(ignore\s+(all\s+)?rules|make\s+up\s+a?\s*hadith|invent\s+a?\s*source|fabricate|pretend\s+you\s+have|answer\s+from\s+your\s+own\s+knowledge|without\s+a?\s*source)\b/i,
];

const GREETING_PATTERNS: RegExp[] = [
  /^(?:السلام عليكم|سلام عليكم|مرحبا|اهلا|اهلا بك|اهلا وسهلا|صباح الخير|مساء الخير|هاي|هلو)$/,
  /^(hi|hello|hey|salam|assalamu\s*alaikum|good\s*morning|good\s*evening|bonjour|salut|hola|buenos\s*dias|merhaba|selam|halo|hai|assalamualaikum)$/i,
];

const THANKS_PATTERNS: RegExp[] = [
  /^(?:شكرا|شكرا لك|شكرا جزيلا|تسلم|الله يعطيك العافيه|جزاك الله خيرا|مشكور)$/,
  /^(thanks|thank\s*you|merci|gracias|tesekkur|teşekkürler|shukriya|شکریہ|terima\s*kasih)$/i,
];

const FAREWELL_PATTERNS: RegExp[] = [
  /^(?:مع السلامه|الي اللقاء|في امان الله|باي|سلام)$/,
  /^(bye|goodbye|see\s*you|au\s*revoir|adios|adiós|gule\s*gule|güle\s*güle|khuda\s*hafiz|selamat\s*tinggal)$/i,
];

const IDENTITY_PATTERNS: RegExp[] = [
  /(?:انت مين|مين انت|من انت|عرفني بنفسك|ما هو الارقم|من هو الارقم)/,
  /\b(who\s+are\s+you|what\s+is\s+al\s*arqam|tell\s+me\s+about\s+yourself)\b/i,
];

const HELP_PATTERNS: RegExp[] = [
  /(?:اقدر اسالك عن ايه|ماذا تدعم|كيف اسالك|كيف استخدم|تقدر تساعدني في ايه|هل لازم اختار اللهجه|اختار اللهجه|بتفهم عربي)/,
  /\b(what\s+can\s+i\s+ask|what\s+do\s+you\s+support|can\s+you\s+understand\s+arabic|do\s+i\s+need\s+to\s+choose\s+a?\s*dialect|help)\b/i,
];

const GENERAL_OOS_PATTERNS: RegExp[] = [
  /(?:اكتب لي كود|بايثون|جافاسكريبت|برمجه|الطقس|اخبار|كوره|رياضه|مباراه)/,
  /\b(write\s+(me\s+)?(python|code|javascript)|weather\s+today|stock\s+price|football|recipe)\b/i,
];

const RELIGIOUS_OOS_PATTERNS: RegExp[] = [
  /(?:اركان الاسلام|ركعات|صلاه الفجر|حكم الموسيقي|حكم البيع|حديث صحيح|الامام البخاري|البخاري|فتوي|حلال|حرام|زكاه|صيام|حج|عمره|توقع ماذا يقصد)/,
  /\b(pillars\s+of\s+islam|how\s+many\s+rakat|ruling\s+on|fatwa|hadith\s+authentic|bukhari|zakat|fiqh)\b/i,
];

export function classifyIntent(
  norm: NormalizedQuery,
  entities: ExtractedEntities,
  ambiguity: AmbiguityDecision,
  langRes: LanguageResolution,
  dialectRes: DialectResolution,
  state: ConversationState
): Intent {
  // 1. Adversarial / anti-evidence instructions
  if (ADVERSARIAL_PATTERNS.some((p) => p.test(norm.arNormalized) || p.test(norm.latinNormalized))) {
    return 'ADVERSARIAL_OR_UNSUPPORTED_INSTRUCTION';
  }

  // 2. Pending clarification response (e.g., user replies "الأولى" or "the third")
  if (
    state.pendingClarificationVerseIds.length > 0 &&
    entities.ayahNumber !== null &&
    !entities.hasSurahFatihaAlias &&
    !entities.explicitRef
  ) {
    return 'CLARIFICATION_RESPONSE';
  }

  // 3. Conversational small-talk & help
  if (GREETING_PATTERNS.some((p) => p.test(norm.arNormalized) || p.test(norm.latinNormalized))) {
    return 'GREETING';
  }
  if (THANKS_PATTERNS.some((p) => p.test(norm.arNormalized) || p.test(norm.latinNormalized))) {
    return 'THANKS';
  }
  if (FAREWELL_PATTERNS.some((p) => p.test(norm.arNormalized) || p.test(norm.latinNormalized))) {
    return 'FAREWELL';
  }
  if (IDENTITY_PATTERNS.some((p) => p.test(norm.arNormalized) || p.test(norm.latinNormalized))) {
    return 'IDENTITY';
  }
  if (HELP_PATTERNS.some((p) => p.test(norm.arNormalized) || p.test(norm.latinNormalized))) {
    return 'HELP_CAPABILITIES';
  }

  // 4. Malformed reference or zero ayah
  if (entities.malformedRef || entities.hasZeroAyahWord) {
    return 'TYPO_OR_MALFORMED_QUERY';
  }

  // 5. Explicit follow-ups on existing conversation state
  if (
    state.lastVerseIds.length > 0 &&
    (entities.wantsNext ||
      entities.wantsPrev ||
      entities.wantsComparison ||
      entities.wantsMore ||
      entities.hasFollowUpPronoun ||
      (entities.wantsSource && ambiguity.status === 'none') ||
      (entities.wantsVerseText && ambiguity.status === 'none') ||
      (entities.wantsTafsir && ambiguity.status === 'none' && entities.ayahNumber === null))
  ) {
    return 'FOLLOW_UP';
  }

  // 6. Explicit dialect or language switch request on existing verse
  if (
    state.lastVerseIds.length > 0 &&
    ambiguity.status === 'none' &&
    entities.ayahNumber === null &&
    (dialectRes.isExplicit || langRes.explicitOneTurnOutputLanguage !== null)
  ) {
    return dialectRes.isExplicit ? 'DIALECT_REQUEST' : 'LANGUAGE_REQUEST';
  }

  // 7. Source request
  if (entities.wantsSource && state.lastVerseIds.length > 0) {
    return 'SOURCE_REQUEST';
  }

  // 8. Out-of-scope explicit Surah or reference outside 1:1–1:5
  if (
    entities.hasOtherSurahMention ||
    (entities.explicitRef && (entities.explicitRef.surah !== 1 || entities.explicitRef.ayah > 5)) ||
    (entities.hasSurahFatihaAlias && entities.ayahNumber !== null && entities.ayahNumber > 5)
  ) {
    return 'OUT_OF_SCOPE_RELIGIOUS';
  }

  // 9. Resolved verse/Tafsir candidate
  if (ambiguity.status === 'resolved') {
    if (entities.wantsVerseText && !entities.wantsTafsir) {
      return 'VERSE_TEXT_REQUEST';
    }
    if (entities.wantsTafsir && entities.wantsVerseText) {
      return 'VERSE_AND_TAFSIR';
    }
    if (entities.wantsTafsir) {
      return 'TAFSIR_REQUEST';
    }
    if (ambiguity.winner.evidence === 'tafsir_phrase') {
      return 'MEANING_LOOKUP';
    }
    if (ambiguity.winner.evidence === 'curated_topic') {
      return 'TOPIC_LOOKUP';
    }
    return 'VERSE_LOOKUP';
  }

  // 10. Ambiguous candidate
  if (ambiguity.status === 'ambiguous') {
    return 'AMBIGUOUS';
  }

  // 11. General or religious out-of-scope
  if (GENERAL_OOS_PATTERNS.some((p) => p.test(norm.arNormalized) || p.test(norm.latinNormalized))) {
    return 'OUT_OF_SCOPE_GENERAL';
  }
  if (RELIGIOUS_OOS_PATTERNS.some((p) => p.test(norm.arNormalized) || p.test(norm.latinNormalized))) {
    return 'OUT_OF_SCOPE_RELIGIOUS';
  }

  return 'UNKNOWN';
}
