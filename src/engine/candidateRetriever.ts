import { QURAN_VERSES, getStoredTafsir } from '../data/knowledgeBase';
import type { VerseId } from '../types/domain';
import { CURATED_TOPIC_PHRASES_AR, CURATED_TRANSLITERATION_ALIASES } from './aliases';
import type { ExtractedEntities } from './entityExtractor';
import { normalizeArabicForSearch, type NormalizedQuery } from './queryNormalizer';

export interface CandidateMatch {
  verseId: VerseId;
  score: number;
  evidence: string;
}

const STOPWORDS_AR = new Set([
  'ما', 'ايه', 'الايه', 'سوره', 'الفاتحه', 'تفسير', 'معني', 'شرح', 'اشرح', 'اشرحلي',
  'فسر', 'فسرلي', 'هات', 'هاتلي', 'اعرض', 'من', 'في', 'عن', 'على', 'الي', 'هو', 'هي',
  'الميسر', 'التفسير', 'بالمصري', 'بالفصحي', 'بالشامي', 'بالخليجي', 'بالعراقي', 'بالمغربي',
  'بالدارجه', 'بالسوداني', 'بالانجليزي', 'ممكن', 'عايز', 'عاوز', 'اريد', 'بدي', 'ابغي',
  'بغيت', 'داير', 'وش', 'شو', 'شنو', 'شلون', 'ليش', 'ليه', 'كده', 'هيك', 'تجيبلي',
  'اعرف', 'افهم', 'وريني', 'لو', 'سمحت', 'بنقول', 'المقصود', 'يقول', 'ماذا', 'كيف',
  'ببساطه', 'بتاع', 'دي', 'ده', 'هذه', 'رقم', 'كلمه', 'تشريح', 'کا', 'ترجمه', 'هسي', 'دابا', 'هلق',
]);

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i += 1) {
    let prev = dp[0]!;
    dp[0] = i;
    for (let j = 1; j <= n; j += 1) {
      const temp = dp[j]!;
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev;
      } else {
        dp[j] = 1 + Math.min(prev, dp[j]!, dp[j - 1]!);
      }
      prev = temp;
    }
  }
  return dp[n]!;
}

function stripQuestionNoiseAr(arNormalized: string): string {
  const tokens = arNormalized
    .split(' ')
    .filter((t) => t.length >= 2 && !STOPWORDS_AR.has(t));
  return tokens.join(' ').trim();
}

export function retrieveCandidates(
  norm: NormalizedQuery,
  entities: ExtractedEntities,
  surahContextEstablished: boolean
): CandidateMatch[] {
  const candidates = new Map<VerseId, CandidateMatch>();

  const addCandidate = (verseId: VerseId, score: number, evidence: string) => {
    const existing = candidates.get(verseId);
    if (!existing || score > existing.score) {
      candidates.set(verseId, { verseId, score, evidence });
    }
  };

  // 1. Explicit S:A reference (1:1..1:5)
  if (entities.explicitRef && entities.explicitRef.surah === 1) {
    const ayah = entities.explicitRef.ayah;
    if (ayah >= 1 && ayah <= 5) {
      addCandidate(`quran:1:${ayah}`, 100, 'explicit_reference');
      return Array.from(candidates.values());
    }
  }

  // 2. Surah alias + ayah number (or ayah number with established Surah context or explicit Muyassar)
  const hasMuyassarTerm = /(?:^|\s)(?:الميسر|ميسر)(?:\s|$)/.test(norm.arNormalized);
  if (
    entities.ayahNumber !== null &&
    entities.ayahNumber >= 1 &&
    entities.ayahNumber <= 5 &&
    (entities.hasSurahFatihaAlias ||
      hasMuyassarTerm ||
      (surahContextEstablished && entities.hasAyahWord))
  ) {
    addCandidate(`quran:1:${entities.ayahNumber}`, 95, 'surah_ayah_alias');
  }

  // 2b. Surah-level query: "ما تفسير الفاتحة؟" — alias only, no specific ayah, wants tafsir/overview
  // Default to ayah 1 (Basmala) as the entry-point for the surah; subsequent follow-up chips
  // let the user navigate to the remaining ayat.
  if (
    entities.ayahNumber === null &&
    !entities.explicitRef &&
    entities.hasSurahFatihaAlias &&
    (entities.wantsTafsir || entities.wantsVerseText) &&
    !entities.hasOtherSurahMention
  ) {
    addCandidate('quran:1:1', 90, 'surah_overview_entry');
  }

  // 3. Exact normalized Qur'anic verse match
  const strippedQueryNoNum = norm.arNormalized.replace(/\s*\d+\s*$/, '').trim();
  const contentPhraseAr = stripQuestionNoiseAr(strippedQueryNoNum);

  for (const verse of QURAN_VERSES) {
    if (strippedQueryNoNum === verse.searchText || (contentPhraseAr && contentPhraseAr === verse.searchText)) {
      addCandidate(verse.id, 100, 'exact_verse_text');
    }
  }

  // 4. Distinctive substring match in Qur'anic verse text
  if (contentPhraseAr.length >= 4) {
    for (const verse of QURAN_VERSES) {
      if (verse.searchText.includes(contentPhraseAr)) {
        // Exact full match of verse 3 ("الرحمن الرحيم") vs substring in verse 1
        const isFullMatch = verse.searchText === contentPhraseAr;
        addCandidate(verse.id, isFullMatch ? 94 : 88, 'verse_substring');
      }
    }
  }

  // 5. Curated transliteration aliases (Latin)
  for (const alias of CURATED_TRANSLITERATION_ALIASES) {
    if (alias.pattern.test(norm.latinNormalized)) {
      addCandidate(alias.verseId, alias.score, 'transliteration_alias');
    }
  }

  // 6. Curated topic / phrase aliases
  for (const topic of CURATED_TOPIC_PHRASES_AR) {
    if (norm.arNormalized.includes(topic.phrase)) {
      for (const vid of topic.verseIds) {
        addCandidate(vid, topic.score, 'curated_topic');
      }
    }
  }

  // 7. Exact distinctive phrase in stored Arabic Tafsir
  if (contentPhraseAr.length >= 6) {
    for (const verse of QURAN_VERSES) {
      const tafsir = getStoredTafsir(verse.id, 'ar');
      if (tafsir) {
        const tafsirNorm = normalizeArabicForSearch(tafsir.paragraphs.join(' '));
        if (tafsirNorm.includes(contentPhraseAr)) {
          addCandidate(verse.id, 84, 'tafsir_phrase');
        }
      }
    }
  }

  // 8. Controlled typo-tolerant fuzzy token matching against verse text (only if no strong match yet)
  if (candidates.size === 0 && contentPhraseAr.length >= 6) {
    const queryTokens = contentPhraseAr.split(' ').filter((t) => t.length >= 3);
    if (queryTokens.length >= 2) {
      for (const verse of QURAN_VERSES) {
        const verseTokens = verse.searchText.split(' ');
        let matchedTokens = 0;
        for (const qt of queryTokens) {
          const hit = verseTokens.some((vt) => {
            if (vt === qt) return true;
            const maxDist = qt.length >= 6 ? 2 : 1;
            return Math.abs(vt.length - qt.length) <= maxDist && levenshtein(qt, vt) <= maxDist;
          });
          if (hit) matchedTokens += 1;
        }
        const ratio = matchedTokens / queryTokens.length;
        if (ratio >= 0.75) {
          addCandidate(verse.id, Math.round(72 + ratio * 15), 'fuzzy_verse_match');
        }
      }
    }
  }

  return Array.from(candidates.values());
}
