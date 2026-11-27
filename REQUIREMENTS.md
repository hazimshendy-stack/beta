# REQUIREMENTS.md — Release 0.1.1

## Functional Requirements

- **Onboarding & Language:** Full-screen 8-language selector on first visit (`ar`, `en`, `fr`, `es`, `tr`, `ur`, `id`, `ms`); saved locally; no dialect options exposed.
- **Chat UX:** Desktop sidebar + mobile drawer, New chat, conversation history with rename/delete/clear-all confirmations, welcome state with starter chips, multiline Enter/Shift+Enter composer, and copyable assistant messages.
- **Deterministic Engine:** Supports all 22 intents, multi-script digits, Arabic/Latin normalization, typo tolerance, ambiguity clarification, multi-turn follow-ups, and fixed abstention templates.
- **Source Integrity:** Qur'anic ayat always render in original Arabic (`dir="rtl"`, `lang="ar"`) using `.quran-text`; Tafsir paragraphs render completely in stored order.

## Non-Functional Requirements

- Dark-only monochrome palette, `Tajawal` UI font + `Amiri Quran` Qur'anic font.
- Works offline after bundle load; zero external network requests or telemetry.
- Strict TypeScript (`strict: true`), accessible landmarks, keyboard navigation, and `prefers-reduced-motion` support.
