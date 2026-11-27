# ENGINE.md — Deterministic Intelligence Pipeline

## Pipeline Stages (`src/engine/chatEngine.ts`)

1. `queryNormalizer.ts` — Normalizes Western/Arabic-Indic/Persian digits, strips Arabic diacritics/tatweel/Quranic symbols, normalizes alif/ya/ta-marbuta, and case/accent-folds Latin text (search keys only).
2. `languageDetector.ts` — Detects input language clues and one-turn explicit output-language requests without overwriting saved UI language.
3. `dialectDetector.ts` — Resolves explicit Arabic dialect requests (`بالمصري`, `بالدارجة`, etc.) or weighted lexical clues (`ar-EG`, `ar-LB`, `ar-SA`, `ar-IQ`, `ar-MA`, `ar-SD`) with confidence/margin thresholds; falls back safely to `ar` on weak or overlapping signals (`شنو`, `شلون`).
4. `entityExtractor.ts` — Extracts `S:A` references, Surah aliases, ayah digits/ordinals, transliteration phrases, and follow-up/mode flags.
5. `candidateRetriever.ts` & `candidateRanker.ts` — Retrieves and scores exact references, Surah+ayah aliases, exact/substring verse matches, Tafsir phrases, curated topics, and controlled Levenshtein typo matches.
6. `ambiguityResolver.ts` — Enforces direct threshold (`75`) and minimum score gap (`4`); emits clarification candidates when tied/close.
7. `intentClassifier.ts` — Classifies across all 22 intents (greetings, thanks, farewell, identity, help, verse/Tafsir requests, follow-ups, clarification picks, out-of-scope, malformed, adversarial).
8. `conversationResolver.ts` — Resolves multi-turn follow-ups (`واللي بعدها؟`, `واللي قبلها؟`, `بالمصري`, `كرر الآية بس`, `مين مصدر التفسير؟`, `قارن بينهم`).
9. `answerComposer.ts` & `answerValidator.ts` — Composes `AnswerBlock[]` from fixed templates and verifies every religious block against immutable source records.
