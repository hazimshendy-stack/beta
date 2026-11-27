# DATA_MODEL.md — Release 0.1.1

## Static Knowledge (`content/` & `src/data/knowledgeBase.ts`)

- `QuranVerse`: `{ id: VerseId, surahNumber, surahNameAr, surahNameEn, ayahNumber, arabicText, searchText, aliases, sourceLabel }`
- `TafsirRendering`: `{ verseId, locale, workName, paragraphs, status: 'source_original' | 'owner_approved' }`
- `validateKnowledgeIntegrity()`: Verifies 5 immutable Arabic source verses and 65 `owner_approved` target renderings.

## Chat Storage (`src/storage/`)

- `al-arqam.preferences.v1`: `{ version: 1, uiLanguage: UiLanguage }`
- `al-arqam.conversations.v1`: `{ version: 1, activeConversationId: string | null, conversations: Conversation[] }`
- Static knowledge is never stored in `localStorage` or mutated by chat activity.

## Future-Ready Schema Contracts (`src/types/domain.ts`)

- Typed interfaces defined for `HadithRecord`, `ScholarlyStatement`, and `FiqhIssue` (schema only; zero fake records).
