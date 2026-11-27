# MASTER EXECUTION PROMPT — AL-ARQAM (الأرقم)

**Target release:** `0.01`  
**Release name:** UX Foundation & Five-Verse Experience  
**Project type:** Dark-only, multilingual, source-grounded Islamic knowledge website  
**Execution mode:** Build the working application in the current repository  
**Primary stack:** React + TypeScript + Vite + CSS  

---

## 0. EXECUTION DIRECTIVE

You are the lead product engineer, UX/UI designer, frontend architect, Arabic localization specialist, and data-integrity engineer responsible for implementing **Al-Arqam (الأرقم), Release 0.01**.

Your task is to inspect the current repository, preserve any valuable existing work, and implement the release described in this prompt. Do not stop after producing a plan, mockup, or documentation. Build the actual working website, create the required project files, run the available checks, fix issues, and report the real outcome.

This is the first public-facing product foundation. Its primary purpose is to establish the product identity, interface, navigation, multilingual experience, Qur'anic reading presentation, and initial content experience using the first five verses of Surah Al-Fatiha and the Arabic explanation supplied below under the name **Tafsir al-Muyassar (التفسير الميسر)**.

The experience must allow a user to enter a supported reference or verse wording in any of the supported input languages, find one of the five available verses using deterministic local matching, and view its complete explanation in the selected output language or dialect.

**Important release boundary:** Release 0.01 is not the complete future Islamic AI engine. Implement only reliable, deterministic lookup against the five supplied records. Do not add an LLM, generative AI, embeddings, semantic reasoning, external AI APIs, or a claim of general question understanding. The release must be useful and honest about its limited knowledge base.

Do not ask the user questions. Make reasonable engineering decisions within this specification. If an asset is missing or a requirement cannot be completed responsibly, implement the strongest honest fallback, document the limitation, and continue.

---

## 1. PRODUCT IDENTITY AND LONG-TERM VISION

### Product identity

- Arabic name: **الأرقم**
- English name: **Al-Arqam**
- Use `Al-Arqam` consistently in code identifiers, package metadata, documentation, page titles, and English UI.
- Use `الأرقم` in Arabic-facing branding.
- The interface font is **Tajawal**.
- The Qur'anic verse font must be a dedicated Uthmani Mushaf font, visually appropriate to the Madinah Mushaf / Hafs script. Tajawal must never be used to render the Qur'anic ayah itself.

### Long-term product vision

Al-Arqam is intended to become a focused Islamic knowledge system specialized in:

- The Noble Qur'an and its sciences.
- The Prophetic Sunnah and Hadith sciences.
- Tafsir and related source material.
- Carefully sourced fiqh content and evidence.

The long-term design philosophy is source-first retrieval: understand the user's intended reference, locate the relevant verified knowledge, present it with its source, and abstain when reliable evidence is unavailable. It is not intended to behave like a general-purpose chatbot that freely invents answers.

### Release 0.01 product promise

For this release, the user can:

1. Open Al-Arqam in a polished chat-inspired interface.
2. Choose one of the supported languages or Arabic dialects.
3. Enter a supported query in any supported input language, such as a Surah/ayah reference, an ayah number, a recognizable verse phrase, or the verse text itself.
4. Retrieve one of the five supplied Al-Fatiha records through deterministic local lookup.
5. Read the original Arabic Qur'anic verse and the complete supplied Tafsir al-Muyassar explanation in the selected locale, where a complete project-owner-approved rendering exists.
6. See the source label and the honest approval status of the selected rendering.

The release must not imply that it can answer arbitrary Islamic questions or issue fatwas.

---

## 2. NON-NEGOTIABLE CONTENT AND SAFETY RULES

1. **The supplied Arabic source is immutable.** Preserve every Qur'anic character, diacritic, Uthmani mark, punctuation mark, phrase, and paragraph exactly as given in Appendix A. Never rewrite, normalize, correct, shorten, or paraphrase the stored source.
2. **Never edit the Qur'anic verse to fit a font or layout.** Solve visual rendering through font configuration, direction, CSS, and text containers.
3. **Never shorten the Tafsir.** Every translation or dialect rendering must preserve every source meaning unit: each sentence, clause, qualification, contrast, relationship, example, theological distinction, and paragraph. No summarization, omission, merging that loses a distinction, or added interpretation is allowed.
4. **Translation is not word deletion.** Natural grammar may require a different word order or a phrase rather than a one-word equivalent. The requirement is complete semantic coverage of the entire source, not awkward literal substitution. Translate every idea and detail without losing or adding meaning.
5. **Do not invent religious content.** Do not add ayat, hadith, narrations, reasons of revelation, rulings, scholarly opinions, references, or doctrinal explanations that are not present in the supplied source.
6. **Keep source and rendering separate.** The Arabic ayah and original Arabic Tafsir remain the immutable source. Every non-original language or dialect is a rendering of that source, not a new independent Tafsir work.
7. **Record the approval actually granted.** The project owner has approved the exact 65 prewritten target-language and dialect renderings embedded in Appendix C for inclusion in Release 0.01. Set their status to `owner_approved`. This status means approval by the project owner for this release.
8. **Do not overstate that approval.** `owner_approved` must not be presented as independent scholarly certification, formal fatwa approval, or verification by a named scholar or institution. Do not invent reviewer names, credentials, dates, certificates, or endorsements. The source Arabic text remains owner-supplied and must retain its separate provenance status.
9. **No unsupported source metadata.** Do not fabricate edition details, publisher information, volume/page numbers, hadith grades, scholar names, or source URLs. The Arabic text is supplied by the project owner for this prototype and must be labeled accordingly.
10. **No fiqh inference in 0.01.** Do not derive legal rulings or issue fatwas. This release contains only five supplied Qur'anic ayah/Tafsir records.
11. **Do not hide missing content.** If a locale/verse translation cannot be produced with adequate confidence, show `pending_review` for that specific record. Do not silently fall back to another dialect or language.
12. **No fake AI.** Never display a generated answer, fake thinking indicator, fake retrieval progress, or claims that an AI model understood a query. Lookup must be deterministic and based on the local dataset.
13. **No external transmission of user queries.** Query text stays in the browser. No analytics, tracking, telemetry, or AI/API calls.
14. **No light theme.** Release 0.01 is dark-only.
15. **No fabricated functionality.** Buttons, links, locale switching, verse navigation, and search must work as described. Remove or disable controls that cannot be made functional.

---

## 3. RELEASE 0.01 — EXACT SCOPE

### Included

- A complete responsive website shell for Al-Arqam.
- ChatGPT-inspired information architecture and interaction layout, without copying ChatGPT branding, logo, exact visual assets, or implying affiliation.
- Dark-only black/white/gray visual design.
- Tajawal interface typography.
- A separate Uthmani Qur'anic font for verse text.
- Five supplied ayat of Surah Al-Fatiha, with complete Arabic Tafsir text.
- Fourteen locale experiences: Arabic standard, six Arabic dialects, and seven additional languages.
- A real route/page experience for every locale, using shared reusable components and locale data.
- Fully localized interface labels, navigation, controls, placeholders, empty states, error messages, accessibility labels, and informational notices.
- The exact prewritten, project-owner-approved Tafsir renderings for all five verses in all thirteen target locales, copied verbatim from Appendix C into structured data. The implementation agent must not generate or rewrite translations.
- A locale selector that changes UI language, direction, and Tafsir rendering.
- Deterministic local lookup for the five known ayat using references, multilingual aliases, normalized Arabic text, and exact/near-exact known text matching.
- Results that show the original Arabic ayah, full selected-locale Tafsir, reference, source label, and translation approval status.
- A browsable list of the five available verses.
- About/project-principles page.
- Responsive behavior on desktop, tablet, and mobile.
- Basic keyboard accessibility, focus indicators, and reduced-motion support.
- README, AGENT, CONTEXT, REQUIREMENTS, DATA_MODEL, RELEASE, and QA documentation.

### Excluded

Do not implement any of the following in Release 0.01:

- LLMs, local language models, hosted AI, AI agents, or generative APIs.
- General semantic understanding or open-ended Islamic question answering.
- Vector databases, embeddings, neural rerankers, or semantic retrieval.
- General-purpose BM25/fuzzy-search infrastructure unless a very small deterministic utility is genuinely needed for the five supplied records. Do not describe such matching as AI.
- Automated interpretation of arbitrary verses beyond the five supplied records.
- Hadith collections, fiqh collections, fatawa, or any additional religious dataset.
- Automated fatwa issuance, legal inference, or independent derivation of religious rulings.
- Accounts, authentication, profiles, cloud sync, saved user history, payments, advertising, analytics, or admin CMS.
- Mandatory backend, server database, external runtime API, or internet connection for the main user journey.
- Runtime machine translation.

Keep future-engine interfaces cleanly separated and clearly marked as future work. Do not spend time implementing future-release systems.

---

## 4. BRAND AND VISUAL DESIGN SYSTEM

### Design direction

Create a quiet, premium, scholarly, minimal interface with the familiarity of a modern AI chat workspace. It should feel purposeful and reading-focused rather than like a generic template or an ornate religious portal.

### Theme

- Dark theme only.
- Monochrome palette only: black, charcoal, white, and neutral grays.
- No bright accent colors.
- No colorful gradients, glassmorphism, glowing neon, decorative rainbow effects, or colorful status cards.
- Use borders, surface contrast, spacing, typography, and subtle grayscale states to establish hierarchy.

Suggested CSS variables (you may refine slightly while remaining monochrome):

```css
:root {
  color-scheme: dark;
  --bg: #0b0b0c;
  --surface: #141416;
  --surface-raised: #1b1b1e;
  --surface-hover: #222226;
  --border: #303034;
  --text: #f5f5f5;
  --text-muted: #a1a1aa;
  --text-subtle: #71717a;
  --focus: #f5f5f5;
  --radius-sm: 8px;
  --radius-md: 14px;
  --radius-lg: 20px;
}
```

### Typography

- Interface and explanatory text: Tajawal.
- Qur'anic ayat: a separate genuine Uthmani/Hafs Mushaf font.
- Prefer a properly licensed KFGQPC Uthmanic Script HAFS or another suitable, verifiably licensed Uthmani font.
- Do not silently substitute Tajawal for the Qur'anic font.
- If the font asset is unavailable, implement the separate font-family hook and document the required asset. Use a clearly disclosed development fallback and never claim exact Mushaf typography until the correct font is present.
- Prefer locally bundled fonts when licensing permits. Avoid relying on remote font downloads at runtime.

### Layout

- Desktop: restrained side navigation, centered primary content column, spacious reading experience.
- Mobile: compact header/navigation, full-width content, composer and cards adapted to narrow screens.
- The main reading column must be comfortable for long Arabic text.
- The verse itself must be visually distinct from Tafsir.
- Avoid dense dashboards, excessive cards, and decorative clutter.
- Use subtle borders and neutral surface layers.

### Brand

- Present `الأرقم` prominently in Arabic contexts.
- Present `Al-Arqam` in English contexts.
- A simple typographic wordmark is sufficient. Do not create a complex logo that competes with the Qur'anic reading experience.

---

## 5. SUPPORTED LOCALES, DIALECTS, AND ROUTES

Implement all fourteen locale experiences below. Every locale must have a real route and fully localized UI. Do not create fourteen separately hard-coded applications. Use one shared React page structure driven by a typed locale registry and locale content dictionaries.

### Arabic and dialect experiences

| Locale key | Display label | Direction | Tafsir rendering |
|---|---|---|---|
| `ar` | العربية الفصحى | RTL | Original Arabic source, verbatim |
| `ar-EG` | العربية المصرية | RTL | Complete Egyptian Arabic rendering |
| `ar-LB` | اللهجة الشامية | RTL | Complete broadly understandable Levantine rendering |
| `ar-SA` | اللهجة الخليجية | RTL | Complete broadly understandable Gulf rendering |
| `ar-IQ` | اللهجة العراقية | RTL | Complete Iraqi rendering |
| `ar-MA` | الدارجة المغربية | RTL | Complete broadly understandable Moroccan Darija rendering |
| `ar-SD` | اللهجة السودانية | RTL | Complete Sudanese rendering |

### Other languages

| Locale key | Display label | Direction |
|---|---|---|
| `en` | English | LTR |
| `fr` | Français | LTR |
| `es` | Español | LTR |
| `tr` | Türkçe | LTR |
| `ur` | اردو | RTL |
| `id` | Bahasa Indonesia | LTR |
| `ms` | Bahasa Melayu | LTR |

### Required route structure

Use React Router or an equivalent maintainable router. Required patterns:

- `/<locale>` — localized home/search workspace.
- `/<locale>/quran/1/<ayah>` — localized detail page for Al-Fatiha ayah 1–5.
- `/<locale>/about` — localized about page.

Examples:

- `/ar`
- `/ar-EG`
- `/en`
- `/ur`
- `/en/quran/1/1`
- `/ar-MA/quran/1/5`

### Locale behavior

1. The selected locale controls interface labels and the language of the Tafsir rendering.
2. The user may type a query in any supported input language, independently of the selected output locale.
3. The selected locale controls the output language. Do not force the user to type in the same language as the selected output.
4. Arabic dialect pages must be clearly labeled as dialect adaptations, not Modern Standard Arabic.
5. Arabic and Urdu pages use RTL. All other locales use LTR.
6. The Qur'anic ayah remains in its original Arabic form on every locale page, always displayed RTL and using the separate Uthmani font.
7. Never translate, transliterate, paraphrase, or replace the Qur'anic Arabic text in this release.
8. Switching locale must preserve the currently selected verse/query when possible; it must not silently navigate to a different verse.
9. No locale may omit Tafsir paragraphs. If content is pending, show a pending-review state for that precise verse and locale.
10. Set document/page `lang` and `dir` attributes correctly.

---

## 6. LOCALIZATION AND FULL-TRANSLATION REQUIREMENTS

Create the full content renderings for each of the thirteen non-original locales:

`ar-EG`, `ar-LB`, `ar-SA`, `ar-IQ`, `ar-MA`, `ar-SD`, `en`, `fr`, `es`, `tr`, `ur`, `id`, and `ms`.

This means **5 verses × 13 renderings = 65 complete Tafsir renderings** in addition to the original Arabic source.

### Translation production rules

**Do not perform translation in the implementation phase. All target-language and dialect texts have already been written and are embedded in Appendix C. Copy them verbatim into the application data.**

For every one of the five verses and every target locale:

1. Use the exact prewritten paragraph strings for that locale and verse from Appendix C. Do not translate or adapt the Arabic source yourself.
2. Preserve every supplied paragraph string exactly as written. Do not split, merge, reorder, edit, or normalize paragraph strings.
3. Preserve every sentence, clause, qualification, example, contrast, relationship, and theological distinction.
4. Do not summarize, simplify by deletion, merge away distinctions, or omit repeated information merely because it appears in another verse's Tafsir.
5. Do not add background knowledge, explanatory notes, legal conclusions, doctrinal interpretations, or claims not present in the supplied source.
6. Keep Divine Names and attributes accurate and respectful. Do not introduce anthropomorphic wording or new theological interpretations.
7. Dialect and language choices are already embodied in Appendix C. Treat the embedded strings as fixed content; these notes are descriptive only and do not authorize rewriting.
8. Do not invent alternate equivalents, add transliterations, or replace terminology in the embedded strings.
9. Do not translate the ayah. The original Arabic ayah is always shown above or beside the Tafsir rendering.
10. Show a concise, localized status note that accurately says the rendering was approved by the project owner for Release 0.01. Do not say it was scholar-verified or independently certified.
11. Set status to `owner_approved` for all 65 prewritten target renderings.
12. Do not use `pending_review` as a substitute for the Appendix C texts: all 65 owner-approved renderings are supplied. If an embedded string is genuinely missing or corrupted, stop that record, report the exact key, and do not create a replacement.

### Locale quality expectations

- **Egyptian Arabic (`ar-EG`):** natural contemporary Egyptian Arabic, respectful and accessible, avoiding excessive slang that distorts religious terminology.
- **Levantine (`ar-LB`):** broadly understandable Levantine Arabic; avoid highly localized slang that becomes unclear elsewhere.
- **Gulf (`ar-SA`):** broadly understandable Gulf Arabic with consistent vocabulary.
- **Iraqi (`ar-IQ`):** natural Iraqi Arabic with accurate religious vocabulary.
- **Moroccan Darija (`ar-MA`):** broadly understandable Moroccan Darija; preserve technical religious terms where needed rather than forcing unclear substitutions.
- **Sudanese (`ar-SD`):** natural Sudanese Arabic and respectful phrasing.
- **English (`en`):** clear contemporary English, preserving all theological details and qualifiers.
- **French (`fr`):** accurate, formal-enough French suitable for religious educational reading.
- **Spanish (`es`):** accurate neutral Spanish.
- **Turkish (`tr`):** natural Turkish religious terminology; do not invent interpretations.
- **Urdu (`ur`):** readable Urdu with accurate Islamic vocabulary and RTL layout.
- **Indonesian (`id`):** clear standard Indonesian.
- **Malay (`ms`):** clear standard Bahasa Melayu, distinct from Indonesian where appropriate.

### Required localization structure

Store translations as structured data, not hard-coded JSX. Suggested structure:

```ts
type LocaleId =
  | 'ar' | 'ar-EG' | 'ar-LB' | 'ar-SA' | 'ar-IQ' | 'ar-MA' | 'ar-SD'
  | 'en' | 'fr' | 'es' | 'tr' | 'ur' | 'id' | 'ms';

type TranslationStatus =
  | 'source_original'
  | 'owner_approved'
  | 'pending_review';

interface TafsirRendering {
  locale: LocaleId;
  verseId: string;
  paragraphs: string[];
  status: TranslationStatus;
  sourceParagraphCount: number;
  approvalNote: string;
}
```

Add completeness validation ensuring all 65 non-original renderings exist with complete paragraph content and `owner_approved` status. If an embedded record is genuinely missing or corrupted, fail validation and report its exact locale/verse key; never invent a replacement or treat an empty string as complete.

---

## 7. QUERY INPUT AND DETERMINISTIC LOOKUP

This release must include a functional local lookup experience for the five supplied verses. It is not enough to draw a search box that does nothing. However, the lookup must remain deliberately limited, deterministic, transparent, and non-generative.

### Supported query patterns

Support as many of these deterministic patterns as practical:

1. Surah name + ayah number:
   - `الفاتحة 1`
   - `سورة الفاتحة الآية ١`
   - `الفاتحة الآية الخامسة`
   - `Al-Fatiha 1`
   - `Al-Fatiha verse 5`
   - `Surah Al-Fatiha, ayah 3`
   - Equivalent common forms in French, Spanish, Turkish, Urdu, Indonesian, and Malay.
2. Standard reference syntax:
   - `1:1`, `1:2`, ..., `1:5`
   - `1/1`, `1-1`, or a clearly labeled Surah/Ayah reference form when unambiguous.
3. Ayah number with a recognized Surah alias when the context is clearly Al-Fatiha.
4. Exact Arabic verse text.
5. A distinctive substring or phrase from one of the five exact Arabic verses, after safe search normalization.
6. Recognizable exact/near-exact phrases from the five supplied Tafsir entries, where the result is unambiguous. This is lookup of known text, not semantic interpretation.
7. Query variants that include words such as `التفسير الميسر`, `الميسر`, `Tafsir al-Muyassar`, `tafsir`, `meaning`, `explanation`, or their localized equivalents.

### Input language versus output language

- Accept Unicode input from all supported locales.
- The query language and output locale are independent.
- The user selects the output locale through the language selector.
- The search parser should recognize common localized names/aliases and number formats for Al-Fatiha and ayah/verse/reference terms.
- If the query is written in one language while the selected locale is another, perform the same lookup and render the result in the selected output locale.

### Safe Arabic query normalization

You may create a separate normalized search key. Never modify the original stored verse or Tafsir text.

A search-only normalizer may:

- Remove Arabic diacritics/tashkeel for matching only.
- Remove tatweel and Quranic annotation symbols for matching only.
- Normalize common alif variants for matching only.
- Normalize common ya/alif-maqsura variants where safe.
- Normalize Arabic-Indic, Eastern Arabic/Persian, and Western digits to a common numeric form.
- Normalize whitespace and common punctuation.

Do not use normalized strings for display. Always render the immutable original Arabic source.

### Matching policy

Use a transparent ordered lookup pipeline, for example:

1. Parse explicit Surah/Ayah reference.
2. Parse known multilingual aliases and ayah-number expressions.
3. Match exact normalized verse text.
4. Match unique distinctive verse substring.
5. Match exact/near-exact known source phrase in Tafsir text, only if a unique verse is identified.
6. Otherwise return a localized no-match or ambiguous-match state.

Do not infer a verse solely from a vague topic or an unrelated religious question. Do not claim semantic understanding.

### Ambiguous or unsupported queries

- If multiple verses could match, show the candidate verses and ask the user to choose; do not arbitrarily select one.
- If no supplied verse matches, clearly state that Release 0.01 contains only five Al-Fatiha entries and cannot answer the query yet.
- If the user asks a general Islamic question, a fiqh question, or a question about a verse not in the dataset, do not invent an answer. Explain that the current dataset does not cover it.
- If the user enters a malformed reference, show a helpful localized example of supported formats.
- Never show a result as verified merely because a string matched.

### Example deterministic behavior

Input: `الفاتحة ٢`  
Expected: retrieve Al-Fatiha ayah 2; show the original ayah and the complete Tafsir rendering for the selected locale.

Input: `Al-Fatiha verse 5 tafsir al muyassar`  
Expected: retrieve Al-Fatiha ayah 5; render the selected locale's full owner-approved translation if available.

Input: `﴿ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَـٰلَمِینَ (٢)﴾`  
Expected: match ayah 2 using normalized comparison but display the exact original stored Uthmani verse.

Input: `What are the pillars of Islam?`  
Expected: no answer; explain that this question is outside the five-verse dataset in Release 0.01.

---

## 8. INFORMATION ARCHITECTURE AND UX SCREENS

Build the following screens with coherent responsive behavior and complete localization.

### A. Home / search workspace

- Al-Arqam brand.
- Brief product statement describing Al-Arqam as a source-grounded Qur'an and Sunnah knowledge project.
- Main search/composer area as the visual focus.
- Placeholder localized to the selected locale, with examples of supported queries.
- Search/submit action.
- A concise note that Release 0.01 supports lookup only across five supplied Al-Fatiha verses.
- Quick example chips for all five ayat, with labels localized.
- Browse section/list for the five available ayat.
- Do not use generic fake chat assistant messages.

### B. Search result / answer view

For a successful lookup, show:

1. Surah name and ayah number/reference.
2. Original Arabic ayah in the Uthmani font, RTL, and in a visually distinct area.
3. Full Tafsir rendering in the selected locale, preserving paragraph order.
4. Source attribution: `التفسير الميسر` / `Tafsir al-Muyassar`.
5. A provenance note that the Arabic source text was supplied for this prototype and should be checked against the intended authoritative edition before scholarly public use.
6. For non-original renderings, show a localized `Approved by the project owner` status. Include a concise clarification that this records project-owner approval and is not independent scholarly certification.
7. A control/link to open the full verse detail page.
8. A language selector that preserves the currently displayed verse while switching the Tafsir rendering.

### C. Verse browser

- List all five available verses.
- Show reference, Arabic ayah, and a concise localized navigation label.
- Do not truncate the Tafsir in a way that implies the excerpt is complete. If a preview is shown, label it clearly as a preview and provide a full view.

### D. Verse detail page

- Full-size Arabic ayah.
- Full selected-locale Tafsir.
- Source attribution and provenance note.
- Translation status.
- Locale switcher.
- Previous/next navigation limited to ayat 1–5, with disabled states at the boundaries.

### E. About page

Explain:

- What Al-Arqam is intended to become.
- That 0.01 is an initial UX/content release with a limited five-verse dataset and deterministic lookup.
- That the 65 embedded translations/dialect renderings were approved by the project owner for Release 0.01; this does not imply independent scholarly certification.
- That later releases may expand verified Qur'an, Sunnah, and Islamic sciences datasets and more advanced retrieval.
- That the current release does not provide fatwas or arbitrary question answering.

### F. No-result and pending states

Provide polished localized states for:

- No matching verse.
- Ambiguous query with multiple candidates.
- Unsupported question outside current dataset.
- Translation pending review for the selected verse/locale.
- Missing/unavailable font asset (development-only notice; do not show as a user-facing alarm unless required).

---

## 9. TECHNICAL IMPLEMENTATION REQUIREMENTS

### Required stack

- React.
- TypeScript with `strict: true`.
- Vite.
- CSS or CSS Modules using design tokens.
- React Router if useful for route handling.
- Static local JSON/TypeScript data bundled with the app.

### Architecture principles

- Keep UI components, localization dictionaries, verse data, translations, lookup logic, and styling separated.
- Use one shared layout/page implementation driven by locale metadata.
- Do not duplicate a full page implementation for every locale.
- Use typed locale IDs, verse IDs, direction values, and translation statuses.
- Avoid `any`; if unavoidable, document why and contain it.
- Render content as text/paragraphs, not unsanitized HTML.
- Do not use `dangerouslySetInnerHTML` for Qur'an or Tafsir content.
- Stable React keys are required for every mapped list.
- Use semantic HTML and keyboard-operable controls.
- Handle unknown routes and unknown locales gracefully.
- No backend is required.
- No network call is required for normal operation.
- No secret keys or `.env` credentials should be introduced.

### Suggested folder layout

Adapt to the repository if it already has a sound structure; otherwise use:

```text
.
├── public/
│   ├── fonts/
│   │   ├── tajawal/                 # locally bundled if licensing permits
│   │   └── quran-uthmani/           # dedicated Mushaf font asset
│   └── favicon.svg
├── content/
│   ├── seed-tafsir-ar.json          # immutable Arabic source content
│   ├── tafsir-translations.json     # 13 non-original locale renderings
│   └── locales.json                 # locale labels, directions, aliases
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   └── router.tsx
│   ├── components/
│   │   ├── AppShell/
│   │   ├── Header/
│   │   ├── Sidebar/
│   │   ├── LanguageSwitcher/
│   │   ├── SearchComposer/
│   │   ├── ExampleQueries/
│   │   ├── VerseCard/
│   │   ├── VerseReader/
│   │   ├── SourceAttribution/
│   │   ├── TranslationStatus/
│   │   └── EmptyStates/
│   ├── data/
│   │   ├── verses.ts
│   │   ├── translations.ts
│   │   └── locales.ts
│   ├── i18n/
│   │   ├── dictionaries/
│   │   └── index.ts
│   ├── lookup/
│   │   ├── normalizeArabic.ts
│   │   ├── normalizeDigits.ts
│   │   ├── aliases.ts
│   │   ├── parseReference.ts
│   │   ├── matchVerse.ts
│   │   └── types.ts
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── VersePage.tsx
│   │   ├── AboutPage.tsx
│   │   └── NotFoundPage.tsx
│   ├── styles/
│   │   ├── tokens.css
│   │   ├── global.css
│   │   ├── typography.css
│   │   └── layout.css
│   ├── types/
│   │   ├── content.ts
│   │   └── locale.ts
│   └── main.tsx
├── AGENT.md
├── CONTEXT.md
├── DATA_MODEL.md
├── QA_CHECKLIST.md
├── README.md
├── RELEASE_0.01.md
├── REQUIREMENTS.md
├── MASTER_EXECUTION_PROMPT.md
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

### Font integration

- Use Tajawal for interface text.
- Keep the Qur'anic font as a separate CSS font face/class, for example `.quran-text`.
- Verify that the selected Mushaf font actually supports the supplied Unicode Uthmani text.
- Do not claim exact Madinah Mushaf rendering if the asset is absent or not verified.
- Do not fetch random font files from untrusted sources.
- Record font provenance and license in the README when a font asset is included.

---

## 10. DATA MODEL AND SOURCE PROVENANCE

Use a stable record model. Suggested TypeScript types:

```ts
export type LocaleId =
  | 'ar' | 'ar-EG' | 'ar-LB' | 'ar-SA' | 'ar-IQ' | 'ar-MA' | 'ar-SD'
  | 'en' | 'fr' | 'es' | 'tr' | 'ur' | 'id' | 'ms';

export type TextDirection = 'rtl' | 'ltr';

export type TranslationStatus =
  | 'source_original'
  | 'owner_approved'
  | 'pending_review';

// `owner_approved` records approval by the project owner for Release 0.01;
// it must not be presented as independent scholarly certification.

export interface VerseRecord {
  id: `quran:1:${1 | 2 | 3 | 4 | 5}`;
  surahNumber: 1;
  surahNameAr: 'الفاتحة';
  surahNameEn: 'Al-Fatiha';
  ayahNumber: 1 | 2 | 3 | 4 | 5;
  textUthmaniAr: string;
  tafsirParagraphsAr: string[];
  tafsirStatus: 'source_original';
}

export interface TafsirRendering {
  locale: LocaleId;
  verseId: VerseRecord['id'];
  paragraphs: string[];
  status: TranslationStatus;
  sourceParagraphCount: number;
  approvalNote: string;
}

export interface LocaleDefinition {
  id: LocaleId;
  label: string;
  nativeLabel: string;
  direction: TextDirection;
  surahAliases: string[];
  ayahTerms: string[];
  tafsirTerms: string[];
}
```

### Source metadata

The source metadata must include:

- Surah: Al-Fatiha (`الفاتحة`), surah number `1`.
- Ayahs: `1` through `5`.
- Tafsir label: `التفسير الميسر` / `Tafsir al-Muyassar`.
- Source locale: `ar`.
- Provenance: `Arabic text supplied by the project owner for this prototype; verify against the intended authoritative edition before public scholarly use.`
- Source verification status: `owner_supplied_unverified`.

Do not upgrade the source status without explicit verification evidence.

### Data integrity checks

Implement automated checks that verify:

- Exactly five source verse records exist.
- Verse IDs are `quran:1:1` through `quran:1:5`.
- The original Arabic text has not been altered from Appendix A.
- All expected locales exist.
- Every non-original locale has exactly five entries.
- Each of the 65 target renderings has at least one non-empty paragraph and status `owner_approved`.
- The number/order of translated paragraphs is consistent with source paragraph mapping.
- The original verse text is not translated or replaced on locale pages.
- The implementation agent does not generate or modify any translation.

---

## 11. INTERNATIONALIZED SEARCH ALIASES

Create a small local alias dictionary to recognize Al-Fatiha and common reference words across the supported locales. It does not need to understand arbitrary natural language.

At minimum, include:

- Arabic: `الفاتحة`, `سورة الفاتحة`, `آية`, `الآية`, `رقم`, `تفسير`, `الميسر`.
- English: `Al-Fatiha`, `Al Fatiha`, `Fatiha`, `Surah`, `verse`, `ayah`, `number`, `tafsir`, `explanation`.
- French: `Al-Fatiha`, `sourate`, `verset`, `numéro`, `tafsir`, `explication`.
- Spanish: `Al-Fatiha`, `sura`, `surah`, `aleya`, `versículo`, `número`, `tafsir`, `explicación`.
- Turkish: `Fatiha`, `suresi`, `sure`, `ayet`, `numara`, `tefsir`, `açıklama`.
- Urdu: common Urdu forms for Al-Fatiha, Surah, ayah, number, and Tafsir.
- Indonesian: `Al-Fatihah`, `surah`, `ayat`, `nomor`, `tafsir`, `penjelasan`.
- Malay: `Al-Fatihah`, `surah`, `ayat`, `nombor`, `tafsir`, `penjelasan`.
- Arabic dialect aliases: add common local spellings/phrases for the same reference terms without overfitting to slang.

Also support:

- Western digits: `0-9`.
- Arabic-Indic digits: `٠١٢٣٤٥٦٧٨٩`.
- Eastern Arabic/Persian digits: `۰۱۲۳۴۵۶۷۸۹`.
- Arabic ordinal forms for ayah 1–5 where practical.

Keep alias data separate from the lookup algorithm so future locales can be added safely.

---

## 12. ACCESSIBILITY, RTL, AND RESPONSIVE QUALITY

- All navigation and controls must be keyboard operable.
- Visible focus states must work in the monochrome theme.
- Use correct semantic landmarks and headings.
- Add accessible names/labels for icon-only controls.
- Set correct `lang` and `dir` attributes.
- Use CSS logical properties (`margin-inline`, `padding-inline`, `inset-inline`, etc.) instead of hard-coded left/right wherever possible.
- Test sidebar, navigation, composer, icons, reference labels, and verse layout in RTL and LTR.
- The Qur'anic verse must always have `dir="rtl"` regardless of the selected interface locale.
- Urdu must render with appropriate RTL behavior and readable Urdu font fallback.
- Never reverse Arabic text manually.
- Maintain high readable contrast in grayscale.
- Ensure no horizontal overflow on mobile.
- Respect `prefers-reduced-motion`.
- Provide readable font sizes and generous line height for Arabic and long-form Tafsir.

---

## 13. DOCUMENTATION FILES TO CREATE

Although this task is delivered to you as one master prompt, the repository must contain the following project documentation files after implementation:

### `README.md`

Include project overview, release scope, features, limitations, prerequisites, installation, development, build, preview, route examples, locale list, and font attribution/licensing notes.

### `AGENT.md`

Include repository-specific operating rules, source-data immutability, translation policy, no-fabricated-content constraints, coding conventions, and build/test commands.

### `CONTEXT.md`

Include project purpose, long-term vision, release 0.01 boundaries, design language, source-first philosophy, and future architecture direction.

### `REQUIREMENTS.md`

Include functional and non-functional requirements for this release, including locale, RTL/LTR, lookup, source integrity, translation states, privacy, and responsiveness.

### `RELEASE_0.01.md`

Include scope, exclusions, known limitations, release checklist, and acceptance criteria.

### `DATA_MODEL.md`

Document verse records, Tafsir source paragraphs, locale metadata, translated renderings, approval status, provenance, and lookup aliases.

### `QA_CHECKLIST.md`

Record the actual build, type-check, unit/data-integrity checks, locale coverage, RTL/LTR, responsive, keyboard, and source-integrity test outcomes. Do not mark a check as passed unless it was actually run.

### `MASTER_EXECUTION_PROMPT.md`

Save this prompt or a repository-local copy of the final governing instructions if appropriate. Do not overwrite a user-provided file without inspecting it first.

---

## 14. IMPLEMENTATION WORKFLOW

Follow this sequence:

1. Inspect the existing repository, current branch, files, dependencies, and scripts.
2. Read any existing `AGENT.md`, README, and project documentation before editing.
3. Preserve useful existing implementation and user work; do not blindly replace the repository.
4. Establish or refine the Vite + React + TypeScript app and verify strict TypeScript configuration.
5. Build the locale registry, UI dictionaries, routes, and direction handling.
6. Add the immutable Arabic seed records from Appendix A.
7. Copy all 65 prewritten, project-owner-approved Tafsir renderings from Appendix C verbatim into the structured content data. Do not generate, translate, paraphrase, improve, summarize, or rewrite them. Preserve every paragraph string exactly, and set every target rendering to `owner_approved`. Validate locale coverage, verse IDs, paragraph counts, and exact string preservation.
8. Build the deterministic lookup parser, alias tables, Arabic search normalizer, and unambiguous match flow.
9. Build the shared dark application shell, chat-inspired search workspace, verse browser, verse result, detail page, About page, and all empty/pending states.
10. Integrate Tajawal and the separate Mushaf font. Verify actual font availability and glyph rendering.
11. Check that changing language preserves the selected verse and displays the correct locale rendering.
12. Run the source-data integrity checks, locale completeness checks, TypeScript checks, tests, lint (if configured), and production build.
13. Inspect desktop and mobile layouts, including at least one RTL locale (`ar` or `ar-EG`) and one LTR locale (`en`). Also inspect Urdu RTL if possible.
14. Fix the issues found; do not merely list fixable errors.
15. Complete the documentation files and QA checklist.
16. Produce a concise final implementation report with actual commands/results, what is complete, known gaps, and translation approval status.

Do not stop after step 1 or return only a plan.

---

## 15. ACCEPTANCE CRITERIA

Release 0.01 is complete only when all applicable criteria below pass.

### Product and design

- [ ] Product appears as Al-Arqam / الأرقم.
- [ ] Website is dark-only and monochrome.
- [ ] Tajawal is the interface font or the font asset limitation is documented honestly.
- [ ] Qur'anic text has a separate Uthmani font configuration; missing/unverified font is clearly documented.
- [ ] Chat-inspired interface is original and does not copy ChatGPT branding.
- [ ] Main screens work on desktop, tablet, and mobile.

### Locale experience

- [ ] All fourteen locale routes load.
- [ ] All UI labels and status messages are localized.
- [ ] RTL is correct for Arabic and Urdu; LTR is correct for the other locales.
- [ ] The ayah remains Arabic and RTL on every locale.
- [ ] Locale switching preserves the current ayah.
- [ ] Each locale is clearly named, including dialect labels.

### Content

- [ ] The five source ayat exactly match Appendix A.
- [ ] The five Arabic Tafsir entries exactly match Appendix A, including punctuation and paragraph order.
- [ ] Every generated translation preserves all content and has no summary/omission.
- [ ] All 65 non-original renderings exist, are complete, and are marked `owner_approved`.
- [ ] The approval label is explained as project-owner approval only, not independent scholarly certification.
- [ ] The source provenance note is displayed where appropriate.
- [ ] No unsupported verse, hadith, fiqh answer, or scholarly attribution appears.

### Lookup

- [ ] Explicit reference lookup works for ayat 1–5.
- [ ] Arabic-Indic, Persian/Eastern Arabic, and Western digits are recognized.
- [ ] Common multilingual reference patterns work.
- [ ] Exact/normalized supplied verse text matching works.
- [ ] Selected output locale controls Tafsir language regardless of input language.
- [ ] Ambiguous and unsupported queries produce honest states.
- [ ] The application never claims general AI understanding.

### Engineering

- [ ] Production build succeeds.
- [ ] TypeScript check succeeds.
- [ ] Data integrity checks succeed.
- [ ] No major runtime console errors remain.
- [ ] No external runtime AI/API request occurs.
- [ ] No user query is transmitted to a server or analytics provider.
- [ ] Core application functionality works offline after assets are available locally.
- [ ] Documentation reflects the real implementation state.

---

## 16. FINAL REPORT FORMAT

At completion, report:

1. **Implemented:** the actual screens, routes, functionality, locale coverage, and lookup behavior delivered.
2. **Commands run:** install, type-check, test, lint, build, and any other checks, with actual outcomes.
3. **Data integrity:** whether all five Arabic source entries match Appendix A exactly.
4. **Translation coverage:** count of complete owner-approved renderings and list of any `pending_review` locale/ayah items.
5. **Fonts:** whether Tajawal and the Uthmani font are actually bundled and verified; list any missing assets.
6. **Known limitations:** only real limitations, not generic boilerplate.
7. **Files created/changed:** concise list of important files.

Never claim a build passed if it was not run. Never claim independent scholarly review, scholar certification, or institutional endorsement unless documented evidence exists. The `owner_approved` status means approved by the project owner for Release 0.01 only. Never claim the Qur'anic font is exact if the required asset was not verified.

---

# APPENDIX A — IMMUTABLE ARABIC SOURCE CONTENT

The following five ayat and Tafsir paragraphs are the exact source content supplied for Release 0.01. Preserve them exactly. They are not to be edited, normalized, re-punctuated, shortened, corrected, or translated in the original `ar` locale.

## Surah Al-Fatiha — Ayah 1

**Qur'anic text:**

> ﴿بِسۡمِ ٱللَّهِ ٱلرَّحۡمَـٰنِ ٱلرَّحِیمِ (١)﴾ [الفاتحة ١]

**Tafsir al-Muyassar — supplied Arabic text:**

سورة الفاتحة سميت هذه السورة بالفاتحة; لأنه يفتتح بها القرآن العظيم، وتسمى المثاني; لأنها تقرأ في كل ركعة، ولها أسماء أخر.

أبتدئ قراءة القرآن باسم الله مستعينا به، (اللهِ) علم على الرب -﵎- المعبود بحق دون سواه، وهو أخص أسماء الله تعالى، ولا يسمى به غيره سبحانه.

(الرَّحْمَنِ) ذي الرحمة العامة الذي وسعت رحمته جميع الخلق، (الرَّحِيمِ) بالمؤمنين، وهما اسمان من أسمائه تعالى، يتضمنان إثبات صفة الرحمة لله تعالى كما يليق بجلاله.

## Surah Al-Fatiha — Ayah 2

**Qur'anic text:**

> ﴿ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَـٰلَمِینَ (٢)﴾ [الفاتحة ٢]

**Tafsir al-Muyassar — supplied Arabic text:**

الثناء على الله بصفاته التي كلُّها أوصاف كمال، وبنعمه الظاهرة والباطنة، الدينية والدنيوية، وفي ضمنه أَمْرٌ لعباده أن يحمدوه، فهو المستحق له وحده، وهو سبحانه المنشئ للخلق، القائم بأمورهم، المربي لجميع خلقه بنعمه، ولأوليائه بالإيمان والعمل الصالح.

## Surah Al-Fatiha — Ayah 3

**Qur'anic text:**

> ﴿ٱلرَّحۡمَـٰنِ ٱلرَّحِیمِ (٣)﴾ [الفاتحة ٣]

**Tafsir al-Muyassar — supplied Arabic text:**

(الرَّحْمَنِ) ذي الرحمة العامة الذي وسعت رحمته جميع الخلق، (الرَّحِيمِ)، بالمؤمنين، وهما اسمان من أسماء الله تعالى.

## Surah Al-Fatiha — Ayah 4

**Qur'anic text:**

> ﴿مَـٰلِكِ یَوۡمِ ٱلدِّینِ (٤)﴾ [الفاتحة ٤]

**Tafsir al-Muyassar — supplied Arabic text:**

وهو سبحانه وحده مالك يوم القيامة، وهو يوم الجزاء على الأعمال.

وفي قراءة المسلم لهذه الآية في كل ركعة من صلواته تذكير له باليوم الآخر، وحثٌّ له على الاستعداد بالعمل الصالح، والكف عن المعاصي والسيئات.

## Surah Al-Fatiha — Ayah 5

**Qur'anic text:**

> ﴿إِیَّاكَ نَعۡبُدُ وَإِیَّاكَ نَسۡتَعِینُ (٥)﴾ [الفاتحة ٥]

**Tafsir al-Muyassar — supplied Arabic text:**

إنا نخصك وحدك بالعبادة، ونستعين بك وحدك في جميع أمورنا، فالأمر كله بيدك، لا يملك منه أحد مثقال ذرة.

وفي هذه الآية دليل على أن العبد لا يجوز له أن يصرف شيئًا من أنواع العبادة كالدعاء والاستغاثة والذبح والطواف إلا لله وحده، وفيها شفاء القلوب من داء التعلق بغير الله، ومن أمراض الرياء والعجب، والكبرياء.

---

# APPENDIX B — REQUIRED CONTENT MATRIX

The application must include one original Arabic rendering plus thirteen target renderings for each verse. The thirteen target renderings are fully written in Appendix C below; the implementation agent's task is data integration only, not translation.

| Locale | Language / dialect | Direction | Initial status |
|---|---|---|---|
| `ar` | Arabic — Modern Standard Arabic | RTL | `source_original` |
| `ar-EG` | Egyptian Arabic | RTL | `owner_approved` |
| `ar-LB` | Levantine Arabic | RTL | `owner_approved` |
| `ar-SA` | Gulf Arabic | RTL | `owner_approved` |
| `ar-IQ` | Iraqi Arabic | RTL | `owner_approved` |
| `ar-MA` | Moroccan Darija | RTL | `owner_approved` |
| `ar-SD` | Sudanese Arabic | RTL | `owner_approved` |
| `en` | English | LTR | `owner_approved` |
| `fr` | French | LTR | `owner_approved` |
| `es` | Spanish | LTR | `owner_approved` |
| `tr` | Turkish | LTR | `owner_approved` |
| `ur` | Urdu | RTL | `owner_approved` |
| `id` | Indonesian | LTR | `owner_approved` |
| `ms` | Malay | LTR | `owner_approved` |

**Final instruction:** Build the actual Al-Arqam Release 0.01 application now. Keep the scope disciplined, preserve the source text exactly, copy the complete owner-approved locale renderings in Appendix C verbatim, implement a real deterministic lookup experience over the five provided records, and be transparent about the separate provenance of the supplied Arabic source and any missing assets. Do not ask the coding model to invent, generate, translate, or paraphrase any Tafsir text.

# APPENDIX C — PREWRITTEN COMPLETE TAFSIR RENDERINGS (COPY VERBATIM)

This appendix is the complete translation source for Release 0.01. It contains 13 locales × 5 verses = 65 complete owner-approved renderings. Paragraph arrays preserve the exact paragraph counts and order of the Arabic source in Appendix A. The implementation agent MUST copy these strings exactly into `content/tafsir-translations.json` (or the equivalent typed data file).

**Hard prohibition:** Do not use an LLM, translation API, machine translation, human-like rewriting step, or the coding agent's own language ability to create, improve, correct, shorten, expand, or replace any translation. The project owner has approved the exact strings embedded here. Do not alter these texts. The only permitted operations are JSON serialization, escaping, and placing each paragraph under its matching locale and verse ID.

**Important status:** All renderings below are `owner_approved`. This records the project owner's approval for inclusion in Release 0.01. It does not claim independent scholarly review, scholar certification, institutional endorsement, or formal authorization for publication as a scholarly edition.

**Data mapping:** `ar-EG`, `ar-LB`, `ar-SA`, `ar-IQ`, `ar-MA`, `ar-SD`, `en`, `fr`, `es`, `tr`, `ur`, `id`, and `ms`. Each `paragraphs` array maps in order to the supplied Arabic Tafsir paragraphs for the same ayah. The original Arabic source remains the `ar` rendering from Appendix A and must not be overwritten.

### Appendix C structured data

Copy the JSON object below as data. It is not an instruction to generate or revise prose.

```json
{
  "schemaVersion": "1.0",
  "project": "Al-Arqam",
  "release": "0.01",
  "source": "Appendix A — owner-supplied Arabic Tafsir al-Muyassar text",
  "translationPolicy": "Prewritten project-owner-approved renderings embedded in this master prompt. The implementation agent must copy these strings exactly and must not translate, paraphrase, expand, summarize, correct, or generate alternatives.",
  "approvalScope": "Approved by the project owner for inclusion in Al-Arqam Release 0.01; this does not claim independent scholarly certification.",
  "status": "owner_approved",
  "locales": {
    "ar-EG": {
      "status": "owner_approved",
      "verses": {
        "quran:1:1": {
          "paragraphs": [
            "السورة دي اتسمّت الفاتحة لأنها بيبدأ بيها القرآن العظيم، وبتتسمّى المثاني لأنها بتتقرأ في كل ركعة، وليها أسماء تانية كمان.",
            "أبدأ قراءة القرآن باسم الله وأنا مستعين بيه. و(الله) اسم عَلَم على الرب جلّ جلاله، المعبود بحق وحده من غير سواه، وده أخص أسماء الله تعالى، ومحدش بيتسمّى بيه غيره سبحانه.",
            "(الرَّحْمَن) صاحب الرحمة العامة اللي وسعت كل الخلق، و(الرَّحِيم) الذي يرحم المؤمنين. والاتنين من أسماء الله تعالى، وبيثبتوا صفة الرحمة لله تعالى بالكيفية اللي تليق بجلاله."
          ]
        },
        "quran:1:2": {
          "paragraphs": [
            "الثناء على الله بصفاته اللي كلها صفات كمال، وبنعمه الظاهرة والباطنة، الدينية والدنيوية. والمعنى ده فيه أمر لعباده إنهم يحمدوه؛ لأنه وحده المستحق للحمد. وهو سبحانه اللي أنشأ الخلق، والقائم بتدبير أمورهم، واللي بيربّي كل خلقه بنعمه، وبيخص أولياءه بالتربية بالإيمان والعمل الصالح."
          ]
        },
        "quran:1:3": {
          "paragraphs": [
            "(الرَّحْمَن) صاحب الرحمة العامة اللي وسعت كل الخلق، و(الرَّحِيم) الذي يرحم المؤمنين، والاتنين من أسماء الله تعالى."
          ]
        },
        "quran:1:4": {
          "paragraphs": [
            "وهو سبحانه وحده مالك يوم القيامة، واليوم ده هو يوم الجزاء على الأعمال.",
            "وقراءة المسلم للآية دي في كل ركعة من صلاته بتفكّره باليوم الآخر، وبتحثّه إنه يستعد له بالعمل الصالح، ويكفّ عن المعاصي والسيئات."
          ]
        },
        "quran:1:5": {
          "paragraphs": [
            "إحنا بنخصّك وحدك بالعبادة، وبنستعين بيك وحدك في كل أمورنا؛ فالأمر كله بإيدك، ومفيش حد يملك منه حتى مثقال ذرة.",
            "والآية دي دليل على إن العبد ما يجوزش يصرف أي نوع من أنواع العبادة، زي الدعاء والاستغاثة والذبح والطواف، لغير الله؛ إنما تكون لله وحده. وفيها شفاء للقلوب من داء التعلّق بغير الله، ومن أمراض الرياء والإعجاب بالنفس والكِبر."
          ]
        }
      }
    },
    "ar-LB": {
      "status": "owner_approved",
      "verses": {
        "quran:1:1": {
          "paragraphs": [
            "سُمّيت هالسورة بالفاتحة لأنّ القرآن العظيم بيُفتتح فيها، وبتتسمّى كمان المثاني لأنّها بتنقرأ بكل ركعة، وإلها أسماء تانية كمان.",
            "ببلّش قراءة القرآن باسم الله وبستعين فيه. و(الله) هو الاسم العَلَم للرب جلّ جلاله، المعبود بحق وحده من دون سواه، وهو أخصّ أسماء الله تعالى، وما حدا بيتسمّى فيه غيره سبحانه.",
            "(الرَّحْمَن) صاحب الرحمة العامة اللي وسعت كل الخلق، و(الرَّحِيم) الذي يرحم المؤمنين. وهما اسمان من أسماء الله تعالى، وبيثبتوا صفة الرحمة لله تعالى بما يليق بجلاله."
          ]
        },
        "quran:1:2": {
          "paragraphs": [
            "الثناء على الله بصفاته اللي كلّها صفات كمال، وبنعمه الظاهرة والباطنة، الدينية والدنيوية. وبهالمعنى أمر لعباده إنهم يحمدوه، فهو وحده المستحق للحمد. وهو سبحانه خالق الخلق، والقائم بتدبير أمورهم، والمربّي لكل خلقه بنعمه، والمربّي لأوليائه بالإيمان والعمل الصالح."
          ]
        },
        "quran:1:3": {
          "paragraphs": [
            "(الرَّحْمَن) صاحب الرحمة العامة اللي وسعت كل الخلق، و(الرَّحِيم) الذي يرحم المؤمنين، وهما اسمان من أسماء الله تعالى."
          ]
        },
        "quran:1:4": {
          "paragraphs": [
            "وهو سبحانه وحده مالك يوم القيامة، وهو اليوم اللي بيكون فيه الجزاء على الأعمال.",
            "وقراءة المسلم لهالآية بكل ركعة من صلاته بتذكّره باليوم الآخر، وبتحثّه يستعدّ إله بالعمل الصالح، ويكفّ عن المعاصي والسيئات."
          ]
        },
        "quran:1:5": {
          "paragraphs": [
            "نحن منخصّك وحدك بالعبادة، ومنستعين فيك وحدك بكل أمورنا؛ فالأمر كلّه بإيدك، وما حدا بيملك منه حتى مقدار ذرّة.",
            "وبهالآية دليل إنّ العبد ما بيجوز يوجّه أي نوع من العبادة، مثل الدعاء والاستغاثة والذبح والطواف، لغير الله وحده. وفيها شفاء للقلوب من مرض التعلّق بغير الله، ومن أمراض الرياء والإعجاب بالنفس والكبرياء."
          ]
        }
      }
    },
    "ar-SA": {
      "status": "owner_approved",
      "verses": {
        "quran:1:1": {
          "paragraphs": [
            "سُمّيت هالسورة بالفاتحة لأنها يُفتتح بها القرآن العظيم، وتُسمّى المثاني لأنها تُقرأ في كل ركعة، ولها أسماء ثانية بعد.",
            "أبدأ قراءة القرآن باسم الله مستعينًا به. و(الله) هو الاسم العَلَم للرب جلّ جلاله، المعبود بحق دون سواه، وهو أخص أسماء الله تعالى، ولا يُسمّى به غيره سبحانه.",
            "(الرَّحْمَن) صاحب الرحمة العامة اللي وسعت جميع الخلق، و(الرَّحِيم) الذي يرحم المؤمنين. وهما اسمان من أسماء الله تعالى، ويتضمنان إثبات صفة الرحمة لله تعالى على الوجه اللي يليق بجلاله."
          ]
        },
        "quran:1:2": {
          "paragraphs": [
            "الثناء على الله بصفاته اللي كلها صفات كمال، وبنعمه الظاهرة والباطنة، الدينية والدنيوية. ويدخل في هذا أمر الله لعباده إنهم يحمدونه، فهو وحده المستحق للحمد. وهو سبحانه خالق الخلق، والقائم على تدبير شؤونهم، والمربّي لجميع خلقه بنعمه، والمربّي لأوليائه بالإيمان والعمل الصالح."
          ]
        },
        "quran:1:3": {
          "paragraphs": [
            "(الرَّحْمَن) صاحب الرحمة العامة اللي وسعت جميع الخلق، و(الرَّحِيم) الذي يرحم المؤمنين، وهما اسمان من أسماء الله تعالى."
          ]
        },
        "quran:1:4": {
          "paragraphs": [
            "وهو سبحانه وحده مالك يوم القيامة، وهو يوم الجزاء على الأعمال.",
            "وقراءة المسلم لهالآية في كل ركعة من صلاته تذكّره باليوم الآخر، وتحفّزه يستعد له بالعمل الصالح، ويكفّ عن المعاصي والسيئات."
          ]
        },
        "quran:1:5": {
          "paragraphs": [
            "نخصّك وحدك بالعبادة، ونستعين بك وحدك في جميع أمورنا؛ فالأمر كله بيدك، ولا يملك أحد منه حتى مثقال ذرّة.",
            "وفي هالآية دليل على أن العبد ما يجوز له يصرف أي نوع من أنواع العبادة، مثل الدعاء والاستغاثة والذبح والطواف، إلا لله وحده. وفيها شفاء للقلوب من داء التعلّق بغير الله، ومن أمراض الرياء والعُجب والكِبر."
          ]
        }
      }
    },
    "ar-IQ": {
      "status": "owner_approved",
      "verses": {
        "quran:1:1": {
          "paragraphs": [
            "انسمّت هاي السورة بالفاتحة لأن القرآن العظيم ينفتح بيها، وتنسمّى المثاني لأن تنقري بكل ركعة، وإلها أسماء ثانية همين.",
            "أبدي قراءة القرآن باسم الله وأستعين بيه. و(الله) اسم عَلَم للرب جلّ جلاله، المعبود بحق وحده من دون غيره، وهو أخص أسماء الله تعالى، وما ينسمّى بيه غيره سبحانه.",
            "(الرَّحْمَن) صاحب الرحمة العامة اللي شملت كل الخلق، و(الرَّحِيم) الذي يرحم المؤمنين. وهنّ اسمان من أسماء الله تعالى، ويتضمنن إثبات صفة الرحمة لله تعالى بالشكل اللي يليق بجلاله."
          ]
        },
        "quran:1:2": {
          "paragraphs": [
            "الثناء على الله بصفاته اللي كلها صفات كمال، وبنعمه الظاهرة والباطنة، الدينية والدنيوية. وضمن هذا أكو أمر لعباده حتى يحمدوه، فهو وحده المستحق للحمد. وهو سبحانه خالق الخلق، والقائم بتدبير أمورهم، والمربّي لكل خلقه بنعمه، والمربّي لأوليائه بالإيمان والعمل الصالح."
          ]
        },
        "quran:1:3": {
          "paragraphs": [
            "(الرَّحْمَن) صاحب الرحمة العامة اللي شملت كل الخلق، و(الرَّحِيم) الذي يرحم المؤمنين، وهنّ اسمان من أسماء الله تعالى."
          ]
        },
        "quran:1:4": {
          "paragraphs": [
            "وهو سبحانه وحده مالك يوم القيامة، وهو اليوم اللي يكون بيه الجزاء على الأعمال.",
            "وقراءة المسلم لهاي الآية بكل ركعة من صلاته تذكّره باليوم الآخر، وتحثّه حتى يستعد إله بالعمل الصالح، ويبتعد عن المعاصي والسيئات."
          ]
        },
        "quran:1:5": {
          "paragraphs": [
            "إحنا نخصّك وحدك بالعبادة، ونستعين بيك وحدك بكل أمورنا؛ فالأمر كله بإيدك، وما أحد يملك منه حتى مثقال ذرّة.",
            "وبهاي الآية دليل على إن العبد ما يجوز يصرف أي نوع من أنواع العبادة، مثل الدعاء والاستغاثة والذبح والطواف، لغير الله وحده. وبيها شفاء للقلوب من مرض التعلّق بغير الله، ومن أمراض الرياء والعُجب والكِبرياء."
          ]
        }
      }
    },
    "ar-MA": {
      "status": "owner_approved",
      "verses": {
        "quran:1:1": {
          "paragraphs": [
            "تسمّات هاد السورة بالفاتحة حيثاش كيتفتتح بها القرآن العظيم، وكتسمّى حتى المثاني حيثاش كتتقرا فكل ركعة، وعندها أسامي خرين كذلك.",
            "كنبدا قراية القرآن باسم الله وكنستاعن به. و(الله) هو الاسم العَلَم ديال الرب جلّ جلاله، المعبود بالحق بوحدو وما كاينش معاه شريك فالعبادة، وهو أخص أسماء الله تعالى، وما كيتسمّاش به حتى واحد غيره سبحانه.",
            "(الرَّحْمَن) صاحب الرحمة العامة اللي وسعات جميع الخلق، و(الرَّحِيم) اللي كيرحم المؤمنين. وهما جوج من أسماء الله تعالى، وكيثبتو صفة الرحمة لله تعالى بالطريقة اللي كتليق بجلاله."
          ]
        },
        "quran:1:2": {
          "paragraphs": [
            "الثناء على الله بصفاتو اللي كلها صفات الكمال، وبالنعم ديالو الظاهرة والباطنة، الدينية والدنيوية. وداخل فهاد المعنى أمر لعبادو باش يحمدوه، حيث هو وحدو اللي كيستحق الحمد. وهو سبحانه اللي خلق الخلق، والقائم بتدبير أمورهم، والمربّي لجميع خلقو بنعمو، والمربّي لأوليائو بالإيمان والعمل الصالح."
          ]
        },
        "quran:1:3": {
          "paragraphs": [
            "(الرَّحْمَن) صاحب الرحمة العامة اللي وسعات جميع الخلق، و(الرَّحِيم) اللي كيرحم المؤمنين، وهما جوج من أسماء الله تعالى."
          ]
        },
        "quran:1:4": {
          "paragraphs": [
            "وهو سبحانه بوحدو مالك يوم القيامة، وهو النهار ديال الجزاء على الأعمال.",
            "وقراية المسلم لهاد الآية فكل ركعة من صلاتو كتفكّرو باليوم الآخر، وكتحثّو يوجّد ليه بالعمل الصالح، ويحبس على المعاصي والسيئات."
          ]
        },
        "quran:1:5": {
          "paragraphs": [
            "كنخصّوك بوحدك بالعبادة، وكنطلبو العون منك بوحدك فگاع أمورنا؛ فالأمر كامل بيدك، وما كاين حتى واحد كيملك منّو حتى مثقال ذرّة.",
            "وفهاد الآية دليل على أن العبد ما يجوزش يوجّه حتى نوع من أنواع العبادة، بحال الدعاء والاستغاثة والذبح والطواف، لشي حد غير الله بوحدو. وفيها شفاء للقلوب من مرض التعلّق بغير الله، ومن أمراض الرياء والعُجب والكبرياء."
          ]
        }
      }
    },
    "ar-SD": {
      "status": "owner_approved",
      "verses": {
        "quran:1:1": {
          "paragraphs": [
            "اتسمّت السورة دي بالفاتحة لأنها بيبدأ بيها القرآن العظيم، وبتتسمّى المثاني لأنها بتتقرا في كل ركعة، وليها أسماء تانية برضو.",
            "ببدأ قراية القرآن باسم الله وبستعين بيهو. و(الله) اسم عَلَم للرب جلّ جلاله، المعبود بالحق براهو وما في غيرو، وهو أخص أسماء الله تعالى، وما بتسمّى بيهو زول غيرو سبحانه.",
            "(الرَّحْمَن) صاحب الرحمة العامة الواسعة لكل الخلق، و(الرَّحِيم) البيرحم المؤمنين. وهنّ اسمين من أسماء الله تعالى، وفيهن إثبات صفة الرحمة لله تعالى بالصورة البتليق بجلالو."
          ]
        },
        "quran:1:2": {
          "paragraphs": [
            "الثناء على الله بصفاتو الكلّها صفات كمال، وبنعمو الظاهرة والباطنة، الدينية والدنيوية. والمعنى ده فيهو أمر لعبادو إنهم يحمدوه، لأنه هو البستحق الحمد براهو. وهو سبحانه الخالق للخلق، والقائم بتدبير أمورهم، والمربّي كل خلقو بنعمو، والمربّي أولياءه بالإيمان والعمل الصالح."
          ]
        },
        "quran:1:3": {
          "paragraphs": [
            "(الرَّحْمَن) صاحب الرحمة العامة الواسعة لكل الخلق، و(الرَّحِيم) البيرحم المؤمنين، وهنّ اسمين من أسماء الله تعالى."
          ]
        },
        "quran:1:4": {
          "paragraphs": [
            "وهو سبحانه براهو مالك يوم القيامة، وهو يوم الجزاء على الأعمال.",
            "وقراية المسلم للآية دي في كل ركعة من صلاتو بتذكّرو باليوم الآخر، وبتحثّو يستعد ليهو بالعمل الصالح، ويكفّ من المعاصي والسيئات."
          ]
        },
        "quran:1:5": {
          "paragraphs": [
            "نحن بنخصّك إنت براَك بالعبادة، وبنستعين بيك إنت براَك في كل أمورنا؛ فالأمر كلو في يدك، وما في زول بملك منو حتى قدر ذرّة.",
            "والآية دي دليل على إنو العبد ما يجوز يصرف أي نوع من أنواع العبادة، زي الدعاء والاستغاثة والذبح والطواف، لغير الله براهو. وفيها شفاء للقلوب من مرض التعلّق بغير الله، ومن أمراض الرياء والعُجب والكبرياء."
          ]
        }
      }
    },
    "en": {
      "status": "owner_approved",
      "verses": {
        "quran:1:1": {
          "paragraphs": [
            "This Surah is called Al-Fatihah (The Opening) because the Noble Qur’an is opened with it. It is also called Al-Mathani (the Oft-Repeated), because it is recited in every unit of prayer (rak‘ah). It has other names as well.",
            "I begin reciting the Qur’an in the name of Allah, seeking His help. “Allah” is the proper name of the Lord—may He be exalted—the One who alone is truly worthy of worship. It is the most specific of the names of Allah Most High, and no one besides Him is given this name, glory be to Him.",
            "Al-Rahman is the One whose universal mercy encompasses all creation. Al-Raheem is the One who shows mercy to the believers. Both are names of Allah Most High, and they affirm the attribute of mercy for Allah in a manner befitting His majesty."
          ]
        },
        "quran:1:2": {
          "paragraphs": [
            "Praise of Allah for His attributes, all of which are attributes of perfection, and for His apparent and hidden blessings, both religious and worldly. This praise also includes a command to His servants to praise Him, for He alone deserves it. He, glory be to Him, brought creation into existence, manages their affairs, nurtures all His creation through His blessings, and nurtures His close servants through faith and righteous deeds."
          ]
        },
        "quran:1:3": {
          "paragraphs": [
            "Al-Rahman is the One whose universal mercy encompasses all creation, and Al-Raheem is the One who shows mercy to the believers. Both are names of Allah Most High."
          ]
        },
        "quran:1:4": {
          "paragraphs": [
            "He alone, glory be to Him, is the Owner and Master of the Day of Resurrection; it is the Day when people are recompensed for their deeds.",
            "When a Muslim recites this verse in every unit of prayer, it reminds them of the Hereafter and urges them to prepare for it through righteous deeds and to refrain from sins and evil actions."
          ]
        },
        "quran:1:5": {
          "paragraphs": [
            "We devote worship exclusively to You, and we seek help exclusively from You in all our affairs. Every matter is in Your hand, and no one possesses even the weight of an atom of it.",
            "This verse is evidence that a servant may not direct any form of worship—such as supplication, seeking rescue, sacrifice, or ritual circumambulation—to anyone other than Allah; all of it must be for Allah alone. It contains a healing for hearts from the disease of attachment to anyone other than Allah, and from the diseases of showing off, self-admiration, and arrogance."
          ]
        }
      }
    },
    "fr": {
      "status": "owner_approved",
      "verses": {
        "quran:1:1": {
          "paragraphs": [
            "Cette sourate est appelée Al-Fatiha (« L’Ouverture »), car c’est par elle que commence le Noble Coran. Elle est également appelée Al-Mathani (« les versets souvent répétés »), car elle est récitée à chaque unité de prière (rak‘a). Elle porte aussi d’autres noms.",
            "Je commence la récitation du Coran au nom d’Allah, en sollicitant Son aide. « Allah » est le nom propre du Seigneur — exalté soit-Il —, Celui qui seul mérite véritablement l’adoration. C’est le plus spécifique des noms d’Allah, et nul autre que Lui ne porte ce nom, gloire à Lui.",
            "Al-Rahman désigne Celui dont la miséricorde générale englobe toute la création. Al-Rahim désigne Celui qui fait miséricorde aux croyants. Ces deux noms font partie des noms d’Allah Très-Haut et affirment l’attribut de miséricorde d’Allah d’une manière qui sied à Sa majesté."
          ]
        },
        "quran:1:2": {
          "paragraphs": [
            "La louange adressée à Allah pour Ses attributs, qui sont tous des attributs de perfection, ainsi que pour Ses bienfaits apparents et cachés, religieux et mondains. Cette louange comporte également un ordre adressé à Ses serviteurs de Le louer, car Lui seul en est digne. Il est, exalté soit-Il, Celui qui a créé les êtres, qui administre leurs affaires, qui prend soin de toute Sa création par Ses bienfaits et qui prend soin de Ses proches serviteurs par la foi et les bonnes œuvres."
          ]
        },
        "quran:1:3": {
          "paragraphs": [
            "Al-Rahman désigne Celui dont la miséricorde générale englobe toute la création, et Al-Rahim Celui qui fait miséricorde aux croyants. Ces deux noms font partie des noms d’Allah Très-Haut."
          ]
        },
        "quran:1:4": {
          "paragraphs": [
            "Allah seul, exalté soit-Il, est le Maître du Jour de la Résurrection, jour où les œuvres seront rétribuées.",
            "La récitation de ce verset par le musulman à chaque unité de sa prière lui rappelle l’au-delà et l’incite à s’y préparer par les bonnes œuvres, ainsi qu’à s’abstenir des péchés et des mauvaises actions."
          ]
        },
        "quran:1:5": {
          "paragraphs": [
            "C’est à Toi seul que nous réservons l’adoration, et c’est auprès de Toi seul que nous cherchons de l’aide dans toutes nos affaires. Toute chose est entre Tes mains, et personne n’en possède ne serait-ce que le poids d’un atome.",
            "Ce verset prouve que le serviteur ne peut consacrer aucune forme d’adoration — comme l’invocation, le fait d’appeler au secours, le sacrifice ou les circumambulations rituelles — à qui que ce soit en dehors d’Allah : elles doivent être vouées à Allah seul. Il apporte aux cœurs un remède contre le mal de l’attachement à autre qu’Allah, ainsi que contre l’ostentation, l’admiration de soi et l’orgueil."
          ]
        }
      }
    },
    "es": {
      "status": "owner_approved",
      "verses": {
        "quran:1:1": {
          "paragraphs": [
            "Esta sura recibe el nombre de Al-Fatiha («La Apertura») porque con ella se inicia el Noble Corán. También se llama Al-Mathani («las repetidas»), porque se recita en cada unidad de la oración (rak‘a). Además, tiene otros nombres.",
            "Comienzo la recitación del Corán en el nombre de Allah, buscando Su ayuda. «Allah» es el nombre propio del Señor —glorificado sea—, el Único que merece ser adorado con pleno derecho. Es el más específico de los nombres de Allah, y nadie aparte de Él recibe este nombre, glorificado sea.",
            "Al-Rahman es Aquel cuya misericordia general abarca a toda la creación. Al-Rahim es Aquel que tiene misericordia de los creyentes. Ambos son nombres de Allah, el Altísimo, y afirman el atributo de la misericordia de Allah de una manera acorde con Su majestad."
          ]
        },
        "quran:1:2": {
          "paragraphs": [
            "La alabanza a Allah por Sus atributos, que son todos atributos de perfección, y por Sus favores manifiestos y ocultos, tanto religiosos como mundanos. Esta alabanza incluye también una orden a Sus siervos para que Lo alaben, pues solo Él merece esa alabanza. Él, glorificado sea, es Quien dio origen a la creación, Quien se ocupa de sus asuntos, Quien cuida de toda Su creación mediante Sus favores y Quien cuida de Sus siervos cercanos mediante la fe y las obras rectas."
          ]
        },
        "quran:1:3": {
          "paragraphs": [
            "Al-Rahman es Aquel cuya misericordia general abarca a toda la creación, y Al-Rahim es Aquel que tiene misericordia de los creyentes. Ambos son nombres de Allah, el Altísimo."
          ]
        },
        "quran:1:4": {
          "paragraphs": [
            "Él solo, glorificado sea, es el Dueño del Día de la Resurrección, el día en que se recompensarán las obras.",
            "La recitación de este versículo por parte del musulmán en cada unidad de su oración le recuerda la Otra Vida y lo exhorta a prepararse para ella mediante las buenas obras y a abstenerse de los pecados y las malas acciones."
          ]
        },
        "quran:1:5": {
          "paragraphs": [
            "A Ti solo dedicamos la adoración, y solo a Ti pedimos ayuda en todos nuestros asuntos. Todo asunto está en Tus manos, y nadie posee de él ni siquiera el peso de una partícula.",
            "Este versículo demuestra que el siervo no puede dedicar ninguna forma de adoración —como la súplica, pedir auxilio, el sacrificio o la circunvalación ritual— a nadie que no sea Allah; toda ella debe dirigirse únicamente a Allah. En él hay una cura para los corazones frente a la enfermedad de apegarse a alguien distinto de Allah, y frente a las enfermedades de la ostentación, la admiración de uno mismo y la soberbia."
          ]
        }
      }
    },
    "tr": {
      "status": "owner_approved",
      "verses": {
        "quran:1:1": {
          "paragraphs": [
            "Bu sureye Fâtiha adı verilmiştir; çünkü Yüce Kur’an onunla açılır. Her rekâtta okunduğu için Mesânî adıyla da anılır. Bunun dışında başka isimleri de vardır.",
            "Kur’an okumaya Allah’ın adıyla başlar ve O’ndan yardım dilerim. “Allah”, yüce Rabbin özel ismidir; hak olarak ibadete yalnızca O layıktır, O’ndan başka hiçbir varlık buna layık değildir. Bu, Allah Teâlâ’nın en özel ismidir ve O’ndan başkasına bu isim verilmez; O her türlü eksiklikten münezzehtir.",
            "Er-Rahmân, rahmeti bütün yaratılmışları kuşatan demektir. Er-Rahîm ise müminlere merhamet eden demektir. Bu ikisi Allah Teâlâ’nın isimlerindendir ve Allah’ın rahmet sıfatını O’nun yüceliğine yaraşır biçimde ifade eder."
          ]
        },
        "quran:1:2": {
          "paragraphs": [
            "Allah’a, tamamı mükemmellik nitelikleri olan sıfatları ve dinî-dünyevî, açık-gizli nimetleri sebebiyle hamdetmektir. Bu hamdin içinde kullarına Kendisine hamdetmelerini emreden bir anlam da vardır; çünkü hamde yalnızca O layıktır. O, eksikliklerden münezzehtir; yaratılmışları var eden, onların işlerini yöneten, bütün yaratılmışlarını nimetleriyle yetiştiren ve yakın kullarını iman ve salih amelle yetiştirendir."
          ]
        },
        "quran:1:3": {
          "paragraphs": [
            "Er-Rahmân, rahmeti bütün yaratılmışları kuşatan; Er-Rahîm ise müminlere merhamet eden demektir. Bu ikisi Allah Teâlâ’nın isimlerindendir."
          ]
        },
        "quran:1:4": {
          "paragraphs": [
            "Kıyamet gününün sahibi yalnızca O’dur. O gün, yapılan amellerin karşılığının verileceği gündür.",
            "Müslümanın bu ayeti namazının her rekâtında okuması ona ahireti hatırlatır; salih amellerle o güne hazırlanmasını, günahlardan ve kötülüklerden uzak durmasını teşvik eder."
          ]
        },
        "quran:1:5": {
          "paragraphs": [
            "Yalnız Sana ibadet eder ve bütün işlerimizde yalnız Senden yardım dileriz. Her iş Senin elindedir; hiç kimse ondan zerre ağırlığınca bir şeye bile sahip değildir.",
            "Bu ayet, kulun dua etmek, yardım için yakarmak, kurban kesmek ve tavaf etmek gibi hiçbir ibadet türünü Allah’tan başkasına yöneltemeyeceğine delildir; bütün ibadet yalnız Allah’a yapılmalıdır. Ayette, kalpleri Allah’tan başkasına bağlanma hastalığından ve gösteriş, kendini beğenme ve kibir hastalıklarından iyileştiren bir şifa vardır."
          ]
        }
      }
    },
    "ur": {
      "status": "owner_approved",
      "verses": {
        "quran:1:1": {
          "paragraphs": [
            "اس سورت کو فاتحہ کہا جاتا ہے، کیونکہ عظیم قرآن کا آغاز اسی سے ہوتا ہے۔ اسے مثانی بھی کہا جاتا ہے، کیونکہ یہ ہر رکعت میں پڑھی جاتی ہے، اور اس کے دوسرے نام بھی ہیں۔",
            "میں اللہ کے نام سے قرآن کی تلاوت شروع کرتا ہوں اور اسی سے مدد طلب کرتا ہوں۔ (اللہ) رب تعالیٰ کا خاص نام ہے، جو حق کے ساتھ عبادت کا مستحق صرف وہی ہے، اس کے سوا کوئی نہیں۔ یہ اللہ تعالیٰ کے ناموں میں سب سے زیادہ خاص ہے، اور اس کے سوا کسی کو یہ نام نہیں دیا جاتا، وہ پاک ہے۔",
            "(الرَّحْمٰن) وہ ذات ہے جس کی عام رحمت تمام مخلوق کو گھیرے ہوئے ہے، اور (الرَّحِيم) وہ ہے جو مؤمنوں پر رحم فرمانے والا ہے۔ یہ دونوں اللہ تعالیٰ کے نام ہیں اور اللہ تعالیٰ کے لیے رحمت کی صفت ثابت کرتے ہیں، اس شان کے مطابق جو اس کے جلال کے لائق ہے۔"
          ]
        },
        "quran:1:2": {
          "paragraphs": [
            "اللہ کی ان صفات کے ساتھ اس کی تعریف و ثنا کرنا جو سب کی سب کمال کی صفات ہیں، اور اس کی ظاہری و باطنی، دینی و دنیاوی نعمتوں کے ساتھ اس کی حمد کرنا۔ اس میں اس کے بندوں کے لیے یہ حکم بھی شامل ہے کہ وہ اس کی حمد کریں، کیونکہ حمد کا مستحق صرف وہی ہے۔ وہ پاک ہے، اسی نے مخلوق کو پیدا کیا، ان کے معاملات کی تدبیر کرتا ہے، اپنی نعمتوں کے ذریعے تمام مخلوق کی پرورش کرتا ہے، اور اپنے مقرب بندوں کی ایمان اور نیک عمل کے ذریعے پرورش کرتا ہے۔"
          ]
        },
        "quran:1:3": {
          "paragraphs": [
            "(الرَّحْمٰن) وہ ذات ہے جس کی عام رحمت تمام مخلوق کو گھیرے ہوئے ہے، اور (الرَّحِيم) وہ ہے جو مؤمنوں پر رحم فرمانے والا ہے۔ یہ دونوں اللہ تعالیٰ کے ناموں میں سے ہیں۔"
          ]
        },
        "quran:1:4": {
          "paragraphs": [
            "اور وہ پاک ذات ہی اکیلی قیامت کے دن کی مالک ہے، اور وہی اعمال کی جزا کا دن ہے۔",
            "مسلمان کا اپنی نماز کی ہر رکعت میں اس آیت کو پڑھنا اسے آخرت کی یاد دلاتا ہے، اور نیک اعمال کے ذریعے اس دن کی تیاری کرنے اور گناہوں اور برے کاموں سے رکنے کی ترغیب دیتا ہے۔"
          ]
        },
        "quran:1:5": {
          "paragraphs": [
            "ہم صرف تیری ہی عبادت کرتے ہیں اور اپنے تمام معاملات میں صرف تجھ ہی سے مدد مانگتے ہیں؛ تمام معاملہ تیرے ہی ہاتھ میں ہے، اور کوئی بھی اس میں ذرہ برابر بھی اختیار نہیں رکھتا۔",
            "اس آیت میں دلیل ہے کہ بندے کے لیے عبادت کی کسی بھی قسم، مثلاً دعا، فریاد رسی طلب کرنا، ذبح کرنا اور طواف کرنا، اللہ کے سوا کسی اور کے لیے کرنا جائز نہیں؛ یہ سب صرف اللہ ہی کے لیے ہونا چاہیے۔ اس آیت میں دلوں کے لیے اللہ کے سوا کسی اور سے وابستہ ہونے کی بیماری، ریاکاری، خود پسندی اور تکبر کی بیماریوں سے شفا ہے۔"
          ]
        }
      }
    },
    "id": {
      "status": "owner_approved",
      "verses": {
        "quran:1:1": {
          "paragraphs": [
            "Surah ini dinamakan Al-Fatihah (Pembukaan) karena Al-Qur’an yang agung dibuka dengannya. Surah ini juga dinamakan Al-Matsani (yang diulang-ulang), karena dibaca pada setiap rakaat salat. Surah ini memiliki nama-nama lainnya.",
            "Aku memulai membaca Al-Qur’an dengan nama Allah seraya memohon pertolongan-Nya. “Allah” adalah nama khusus bagi Rabb Yang Mahatinggi, satu-satunya yang berhak disembah dengan benar, tidak ada selain-Nya. Nama ini merupakan nama Allah yang paling khusus dan tidak diberikan kepada siapa pun selain Dia. Mahasuci Dia.",
            "Ar-Rahman berarti Zat yang rahmat-Nya bersifat umum dan meliputi seluruh makhluk. Ar-Rahim berarti Zat yang merahmati orang-orang beriman. Keduanya adalah nama-nama Allah Ta’ala dan menetapkan sifat rahmat bagi Allah dengan cara yang sesuai dengan keagungan-Nya."
          ]
        },
        "quran:1:2": {
          "paragraphs": [
            "Pujian kepada Allah atas sifat-sifat-Nya yang semuanya merupakan sifat kesempurnaan, serta atas nikmat-nikmat-Nya yang tampak maupun tersembunyi, yang berkaitan dengan agama maupun dunia. Di dalam pujian ini juga terkandung perintah kepada hamba-hamba-Nya agar memuji-Nya, karena hanya Dia yang berhak menerimanya. Dia, Mahasuci Dia, yang menciptakan makhluk, mengatur urusan mereka, memelihara seluruh makhluk-Nya dengan nikmat-nikmat-Nya, dan memelihara hamba-hamba pilihan-Nya dengan iman serta amal saleh."
          ]
        },
        "quran:1:3": {
          "paragraphs": [
            "Ar-Rahman berarti Zat yang rahmat-Nya bersifat umum dan meliputi seluruh makhluk, sedangkan Ar-Rahim berarti Zat yang merahmati orang-orang beriman. Keduanya termasuk nama-nama Allah Ta’ala."
          ]
        },
        "quran:1:4": {
          "paragraphs": [
            "Hanya Dia, Mahasuci Dia, Pemilik Hari Kiamat, yaitu hari pembalasan atas segala amal perbuatan.",
            "Bacaan seorang muslim atas ayat ini pada setiap rakaat salatnya mengingatkannya kepada hari akhir, mendorongnya untuk mempersiapkan diri dengan amal saleh, serta menahan diri dari kemaksiatan dan perbuatan buruk."
          ]
        },
        "quran:1:5": {
          "paragraphs": [
            "Hanya kepada-Mu kami mengkhususkan ibadah, dan hanya kepada-Mu kami memohon pertolongan dalam seluruh urusan kami. Segala urusan berada di tangan-Mu, dan tidak seorang pun memiliki bagian darinya meskipun seberat zarah.",
            "Ayat ini menjadi dalil bahwa seorang hamba tidak boleh mengarahkan bentuk ibadah apa pun—seperti doa, memohon pertolongan, penyembelihan, dan tawaf—kepada selain Allah; semuanya hanya boleh ditujukan kepada Allah semata. Di dalam ayat ini terdapat penyembuh bagi hati dari penyakit bergantung kepada selain Allah, serta dari penyakit riya, ujub atau mengagumi diri sendiri, dan kesombongan."
          ]
        }
      }
    },
    "ms": {
      "status": "owner_approved",
      "verses": {
        "quran:1:1": {
          "paragraphs": [
            "Surah ini dinamakan Al-Fatihah (Pembukaan) kerana al-Quran yang agung dimulakan dengannya. Surah ini juga dinamakan Al-Mathani (yang diulang-ulang) kerana dibaca dalam setiap rakaat, dan surah ini mempunyai nama-nama lain.",
            "Aku memulakan bacaan al-Quran dengan nama Allah sambil memohon pertolongan-Nya. “Allah” ialah nama khas bagi Tuhan, Maha Mulia, yang berhak disembah dengan sebenar-benarnya dan tiada yang lain selain-Nya. Nama ini merupakan nama Allah Taala yang paling khusus dan tidak diberikan kepada sesiapa pun selain-Nya. Maha Suci Dia.",
            "Ar-Rahman bermaksud Tuhan yang rahmat-Nya bersifat umum dan meliputi seluruh makhluk. Ar-Rahim bermaksud Tuhan yang merahmati orang-orang beriman. Kedua-duanya ialah nama-nama Allah Taala dan menetapkan sifat rahmat bagi Allah dengan cara yang sesuai dengan keagungan-Nya."
          ]
        },
        "quran:1:2": {
          "paragraphs": [
            "Pujian kepada Allah atas sifat-sifat-Nya yang semuanya merupakan sifat kesempurnaan, serta atas nikmat-Nya yang zahir dan tersembunyi, yang berkaitan dengan agama dan dunia. Dalam pujian ini turut terkandung perintah kepada hamba-hamba-Nya supaya memuji-Nya, kerana hanya Dia yang berhak menerimanya. Dia, Maha Suci Dia, yang menciptakan makhluk, mengurus segala urusan mereka, memelihara seluruh makhluk-Nya dengan nikmat-Nya, dan memelihara para wali-Nya melalui iman serta amal soleh."
          ]
        },
        "quran:1:3": {
          "paragraphs": [
            "Ar-Rahman bermaksud Tuhan yang rahmat-Nya bersifat umum dan meliputi seluruh makhluk, manakala Ar-Rahim bermaksud Tuhan yang merahmati orang-orang beriman. Kedua-duanya ialah nama-nama Allah Taala."
          ]
        },
        "quran:1:4": {
          "paragraphs": [
            "Dia sahaja, Maha Suci Dia, Pemilik Hari Kiamat, iaitu hari pembalasan terhadap segala amalan.",
            "Bacaan seorang Muslim terhadap ayat ini dalam setiap rakaat solatnya mengingatkannya kepada hari akhirat, mendorongnya supaya membuat persediaan dengan amal soleh, dan menahan diri daripada maksiat serta perbuatan buruk."
          ]
        },
        "quran:1:5": {
          "paragraphs": [
            "Hanya kepada-Mu kami khususkan segala ibadah, dan hanya kepada-Mu kami memohon pertolongan dalam semua urusan kami. Segala urusan berada dalam kekuasaan-Mu, dan tiada sesiapa pun memiliki daripadanya walaupun seberat zarah.",
            "Ayat ini menjadi bukti bahawa seseorang hamba tidak boleh mengkhususkan apa-apa bentuk ibadah—seperti doa, memohon pertolongan, penyembelihan dan tawaf—kepada selain Allah; semuanya hendaklah ditujukan kepada Allah sahaja. Dalam ayat ini terdapat penyembuh bagi hati daripada penyakit bergantung kepada selain Allah, serta daripada penyakit riak, rasa kagum terhadap diri sendiri dan kesombongan."
          ]
        }
      }
    }
  }
}
```
