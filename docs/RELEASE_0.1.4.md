# Al-Arqam — Release 0.1.4

**Release Date:** 2026-11-27  
**Type:** Sidebar Cleanup, Focused Chat Experience & Settings Center

## 1. Removed UI Surfaces & Cleanup

- **Removed Brand Logo / Icon & Favicon:** Removed `BrandMark.tsx`, `public/favicon.svg`, and the `<link rel="icon">` metadata from `index.html`, keeping only functional interface icons (`Menu`, `ArrowUp`, `Settings`, `Search`, `Trash2`, `Copy`, `Share2`, `Pin`).
- **Removed Composer Hint:** Removed the `Enter للإرسال · Shift+Enter لسطر جديد` helper hint while preserving `Enter`-to-send and `Shift+Enter` newline keyboard behavior.
- **Removed Available Verses, Saved/Bookmarks, Temporary Chat, and Suggested/Preset Prompt Chips:** Removed `ScopeModal.tsx`, saved/bookmark UI tabs and toggles, temporary chat controls, welcome starter chips, and preset follow-up chips. Underlying local storage data was left untouched.
- **Relocated Language Selector:** Removed language dropdowns from the sidebar footer and chat header; language selection now lives exclusively inside the **Settings** center.

## 2. Sidebar & Confirmation Flows

- **Focused Sidebar (`src/components/chat/ChatSidebar.tsx`):**
  - Prominent **New chat** button.
  - Searchable, time-grouped conversation history (**Pinned**, **Today**, **Earlier**) with pin, rename, and per-conversation delete.
  - Dedicated **Settings** (`الإعدادات`) utility button.
  - Visually distinct destructive **Delete all conversations** (`مسح كل المحادثات`) action protected by a confirmation modal explaining that deletion is permanent and cannot be undone.

## 3. Settings Center (`src/components/chat/SettingsModal.tsx` & `src/storage/preferences.ts`)

All settings are persisted locally in `al-arqam.settings.v1` and `al-arqam.preferences.v1` and take effect immediately:

- **General & Language:** 8 supported UI languages (`ar`, `en`, `fr`, `es`, `tr`, `ur`, `id`, `ms`).
- **Appearance:** Theme (`Dark`, `Light`, `System`), Monochrome gradient intensity (`Subtle`, `Standard`, `Bold`), Interface text size (`Small`, `Default`, `Large`), Conversation density (`Comfortable`, `Compact`), and Content width (`Focused`, `Wide`).
- **Chat & Composer:** `Enter` to send toggle (`Ctrl/Cmd+Enter` fallback when disabled) and Auto-scroll on new messages toggle.
- **Qur’an & Sources:** Qur’an verse text size (`Default`, `Large`, `Extra large`) using `Amiri Quran` without altering diacritics or source text, plus default expanded source verification note toggle.
- **Accessibility:** Reduced motion and High contrast toggles.
- **Data & Privacy:** Export conversations (JSON) and Delete all conversations (irreversible confirmation dialog).
- **About:** Release version (`0.1.4`) and concise local-privacy summary.

## 4. Typography & Monochrome Gradient

- Adopted **Playpen Sans Arabic** (`300`–`700`) for primary UI/Tafsir text and **Squada One** selectively for short English brand accents, bundled locally via `@fontsource/playpen-sans-arabic` and `@fontsource/squada-one`.
- Retained **Amiri Quran** (`@fontsource/amiri-quran`) strictly for Qur’anic verses.
- Applied a black/white grayscale palette with a monochrome white-to-black gradient (`--brand-gradient`, `--brand-gradient-soft`, `--brand-gradient-pill`, `--brand-gradient-text`) in both Dark and Light themes.

## 5. Verification

- `npm run typecheck` (`tsc --noEmit`): passed.
- `npm test` (`vitest run`): 73/73 tests passed (`tests/qaBank.test.ts` 66, `tests/sourceIntegrity.test.ts` 7).
- `npm run build` (`tsc -b && vite build`): passed.
