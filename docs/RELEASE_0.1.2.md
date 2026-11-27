# Al-Arqam — Release 0.1.2

**Release Date:** 2026-11-27  
**Type:** UI/UX Overhaul, Visual System Refinement, and Quranic Typography  

## Summary of Changes

1. **Dark-First Visual System (`src/styles/tokens.css`, `src/styles/global.css`, `src/styles/layout.css`)**
   - Refined near-black (`#09090a`) and true dark charcoal (`#050506`, `#111114`, `#17171b`) palette with hairline borders (`#27272c`) and restrained warm-ivory (`#f5f1e8`) / muted-sand (`#a89f8d`) accents for Quranic verse cards.
   - Added subtle motion (`fadeSlideUp` with `--ease-out`) and full `prefers-reduced-motion` support.
   - Used CSS logical properties (`margin-inline`, `padding-inline`, `inset-inline-start`, `border-inline-end`) across all components for seamless RTL (`ar`, `ur`) and LTR (`en`, `fr`, `es`, `tr`, `id`, `ms`) rendering.

2. **Typography (`src/styles/typography.css`, `src/main.tsx`)**
   - **UI & Ordinary Arabic / Multilingual Prose:** `Tajawal` (`@fontsource/tajawal` v5.3.0, weights `400`, `500`, `700`) bundled locally.
   - **Quranic Text:** `Amiri Quran` (`@fontsource/amiri-quran` v5.3.0, SIL Open Font License 1.1) bundled locally and applied exclusively to `.quran-text` and `.quran-text-compact` with `dir="rtl"` and `lang="ar"`.
   - Canonical Quranic strings and Tafsir paragraphs from `content/seed-tafsir-ar.json` and `content/tafsir-translations.json` remain completely unmodified.

3. **Shell, Sidebar, Welcome, and Composer (`src/app/App.tsx`, `src/components/chat/`, `src/components/onboarding/`)**
   - Added `BrandMark` (`src/components/BrandMark.tsx`) geometric emblem across onboarding, sidebar, welcome state, and assistant turns.
   - Added desktop sidebar collapse/expand toggle alongside responsive mobile drawer navigation.
   - Added local conversation search in `ChatSidebar.tsx` and hover/focus-revealed rename/delete actions.
   - Upgraded welcome state with a 2-column suggested prompt grid and directional arrow indicators.
   - Upgraded `MessageComposer.tsx` into a floating rounded-2xl dock with auto-resizing textarea and keyboard shortcuts (`Enter` to send, `Shift+Enter` for newline).

4. **Structured Answer UI (`src/components/answer/AnswerBlocks.tsx`)**
   - **Quranic Verse Cards:** Dedicated `.chat-verse-card` with Surah/Ayah badge header, working Copy Verse button, and `Amiri Quran` typography.
   - **Tafsir Cards:** Visually separated `.chat-tafsir-block` with inline-start accent border, clear `التفسير الميسر` / localized heading, working Copy Tafsir button, and `Tajawal` prose.
   - **Source Metadata:** Pill-shaped `.chat-source-line` with working Copy Reference button.
   - **Clarification Cards:** Interactive candidate cards with Ayah badge and compact Quranic preview.

## Verification

- Verified `npm run typecheck`, `npm test` (67 tests across `tests/qaBank.test.ts` and `tests/sourceIntegrity.test.ts`), and `npm run build`.
- Knowledge base integrity (`validateKnowledgeIntegrity()`) preserved with zero alterations to canonical Quranic text or owner-approved Tafsir renderings.
