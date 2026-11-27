# AGENT.md — Repository Operating Rules (Release 0.1.1)

## Non-Negotiable Invariants

1. **No Runtime LLM / Generative AI:** Never connect an LLM, generative API, embedding model, or external inference service.
2. **Source Immutability:** `content/seed-tafsir-ar.json` (5 verses + Arabic Tafsir al-Muyassar) is immutable. Never normalize, shorten, or alter stored Arabic source strings.
3. **Verbatim Translations:** `content/tafsir-translations.json` (65 owner-approved renderings) must remain byte-for-byte identical to the supplied content. Never rewrite or summarize Tafsir at runtime.
4. **No Fabricated Content:** Never invent hadith, fiqh rulings, fatwas, scholar attributions, or citations.
5. **No Dialect Selector in UI:** Visible UI language options are strictly the 8 languages in `src/data/localeRegistry.ts`. Arabic dialect selection is internal only.
6. **Evidence-Gated Rendering:** All religious blocks must pass `validateAnswerBlocks` against stored source records.

## Workflow

```bash
npm run typecheck
npm test
npm run build
```
