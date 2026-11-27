# Al-Arqam — Release 0.1.3

**Release Date:** 2026-11-27  
**Type:** Product Experience Redesign & UX/UI Evolution  

## 1. UX Problems Identified in 0.1.2

1. **Blocking Language Gate:** First-time visitors were met with a full-screen language selection wall before seeing what Al-Arqam is or how it works.
2. **Low Discoverability of Knowledge Scope:** Users had no direct way to inspect which Surah and verses are currently available without guessing.
3. **Dead-End Answer Turns:** After receiving a verse and its Tafsir, users had to manually type follow-up queries to move to the next or previous verse.
4. **No Saved Study Bookmarks:** Users could not bookmark verses/answers locally for quick return.
5. **RTL/LTR Mixed-Content Header Alignment:** In LTR UI mode (`en`), a card header inside an Arabic Tafsir block could align to the right instead of matching the active UI direction.

## 2. Product & Design Direction

- **Immediate Chat Entry:** Removed the blocking first-visit language gate; the app now detects browser language (matching the 8 supported UI languages, defaulting to `ar`) and lands directly in the chat workspace, with a 1-click language switcher in both the top header and sidebar.
- **Knowledge Scope Explorer (`ScopeModal`):** Added an accessible **Available Verses** (`الآيات المتاحة`) modal listing Surah Al-Fatiha verses 1–5 in `Amiri Quran` with 1-click "Explore Tafsir" triggers and a clear statement of source provenance (`التفسير الميسر`).
- **Grounded Follow-Up Chips:** Added contextual, deterministic follow-up pills (`Previous: Ayah N-1`, `Next: Ayah N+1`, `Show source`) below the latest verse answer.
- **Local Bookmarks (`Saved` Tab):** Added `src/storage/bookmarks.ts` (`al-arqam.bookmarks.v1`) and a **Chats / Saved** tab switcher in `ChatSidebar.tsx`, paired with a Bookmark toggle on assistant responses.
- **Polished Reading & Navigation:** Added a floating **Scroll to bottom** button, desktop sidebar collapse/expand, conversation search, and fixed card-header directionality (`dir={uiDir}`) in `AnswerBlocks.tsx`.

## 3. Verification

- `npm run typecheck` (`tsc --noEmit`): passed.
- `npm test` (`vitest run`): 67/67 tests passed across `tests/qaBank.test.ts` (60) and `tests/sourceIntegrity.test.ts` (7).
- `npm run build` (`tsc -b && vite build`): passed, bundling `@fontsource/tajawal` and `@fontsource/amiri-quran` locally.
