# Al-Arqam (الأرقم) — Release 0.1.1

**Release:** `0.1.1` — Full Chatbot Transformation  
**Stack:** React 19 + TypeScript (`strict: true`) + Vite + CSS (dark-only monochrome tokens)

## Overview

Al-Arqam (الأرقم) is a conversation-first, source-grounded Islamic knowledge chatbot powered by a deterministic local intelligence engine and static bundled content. Release 0.1.1 transforms the Release 0.01 lookup prototype into a full chat experience with:

- **8 visible interface languages** (`ar`, `en`, `fr`, `es`, `tr`, `ur`, `id`, `ms`) with full RTL/LTR support.
- **Automatic internal Arabic dialect detection** across `ar`, `ar-EG`, `ar-LB`, `ar-SA`, `ar-IQ`, `ar-MA`, and `ar-SD` without exposing any dialect selector in the UI.
- **Local conversation management** (new chat, history sidebar/drawer, rename, delete, clear all, localStorage persistence).
- **Zero runtime LLMs or external APIs:** All normalization, intent classification, entity extraction, ranking, ambiguity resolution, and answer composition run locally in the browser.

## Current Knowledge Coverage & Limitations

- Initial corpus: **Surah Al-Fatiha, Ayat 1–5** (`quran:1:1`–`quran:1:5`) with immutable Arabic Uthmani text, Arabic Tafsir al-Muyassar, and **65 owner-approved renderings** (13 target locales × 5 verses).
- Questions outside this five-verse corpus, general fiqh rulings, fatwas, and unsupported requests are politely declined via fixed abstention templates.

## Commands

```bash
npm install
npm run dev        # Start local dev server
npm run typecheck  # TypeScript strict check
npm test           # Run Vitest QA & integrity suite
npm run build      # Production build (tsc -b && vite build)
```

## Fonts & Attribution

- **UI Font:** `Tajawal` (`@fontsource/tajawal`, SIL OFL 1.1), bundled locally for offline use.
- **Qur'anic Font:** `Amiri Quran` (`@fontsource/amiri-quran`, SIL OFL 1.1) on `.quran-text` / `.quran-text-compact`, strictly separated from `Tajawal`.
