# RELEASE_0.01.md — Release Scope & Acceptance

**Target Release:** `0.01` — UX Foundation & Five-Verse Experience

## Included

- Responsive dark-only monochrome shell (desktop sidebar + mobile drawer)
- 14 locale routes with full UI localization
- 5 immutable Arabic Al-Fatiha records (`quran:1:1`–`quran:1:5`)
- 65 verbatim owner-approved Tafsir renderings (`owner_approved`)
- Deterministic local lookup engine with multi-script digit and Arabic search normalization
- Verse browser, verse detail pages with prev/next navigation, and About page

## Excluded

- LLMs, generative AI, embeddings, or external AI APIs
- General Islamic Q&A or fatwa issuance
- Hadith, fiqh, or Qur'anic verses outside Al-Fatiha 1–5
- Authentication, accounts, analytics, or backend persistence

## Known Limitations

- Dataset is strictly limited to the first five verses of Surah Al-Fatiha.
- Arabic source text carries `owner_supplied_unverified` status pending authoritative edition verification.
- Uses locally bundled `Amiri Quran` for Uthmani Qur'anic rendering rather than a proprietary Madinah Mushaf font binary.
