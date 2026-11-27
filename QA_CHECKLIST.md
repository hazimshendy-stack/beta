# QA_CHECKLIST.md — Al-Arqam Release 0.1.1

## Automated Checks Executed

- [x] **TypeScript Strict Check (`npm run typecheck`):** Passed (`tsc --noEmit`, exit code 0).
- [x] **Automated QA & Integrity Suite (`npm test`):** Passed (`vitest run`, 2 test files, **67/67 tests passed**):
  - `tests/qaBank.test.ts` (60 tests): Covered Section 11.1–11.10 (explicit Arabic references, verse-text & phrase recognition, Tafsir/meaning requests, Egyptian & other Arabic dialect detection + safe fallback on `شنو`, multilingual inputs across `ar`/`en`/`fr`/`es`/`tr`/`ur`/`id`/`ms`, multi-turn follow-ups, small-talk/help, out-of-scope abstention, typo tolerance, malformed references, and adversarial prompts).
  - `tests/sourceIntegrity.test.ts` (7 tests): Covered Section 11.11 (5 immutable Arabic source records, 65 `owner_approved` target renderings, 8 visible UI languages with zero dialect options, RTL/LTR rendering, and one-turn dialect switching without corrupting saved UI language).
- [x] **Production Build (`npm run build`):** Passed (`tsc -b && vite build`, built in 7.50s, exit code 0). Verified `tajawal` and `amiri-quran` font assets bundled locally in `dist/assets/`.

## Notes

- Live headless browser visual inspection was not executed in this session; RTL/LTR CSS logical properties, mobile drawer breakpoint (`860px`), keyboard Enter/Shift+Enter handling, and focus styles were verified by code inspection and strict TypeScript/Vitest checks.
