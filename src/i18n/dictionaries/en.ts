import type { UiDictionary } from '../types';

export const enDictionary: UiDictionary = {
  brandName: 'Al-Arqam',
  brandSubtitle: 'Source-Grounded Qur’an & Sunnah Knowledge',
  releaseBadge: 'Release 0.01',
  nav: {
    home: 'Search & Explore',
    verses: 'Five Verses',
    about: 'About Al-Arqam',
    skipToContent: 'Skip to main content',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    localeSelectorLabel: 'Select language or dialect',
    arabicGroupLabel: 'Arabic (Standard)',
    dialectGroupLabel: 'Arabic Dialects',
    internationalGroupLabel: 'Languages',
  },
  home: {
    heroTitle: 'Source-Grounded Qur’anic Lookup',
    heroDescription:
      'Al-Arqam is a calm, reading-focused workspace for the Noble Qur’an and verified Tafsir. Release 0.01 provides deterministic local lookup across the first five verses of Surah Al-Fatiha.',
    scopeNotice:
      'Release 0.01 scope: deterministic local lookup across the first 5 verses of Surah Al-Fatiha only. No generative AI or fatwa issuance.',
    searchPlaceholder: 'Enter a reference or verse phrase, e.g. 1:1, الفاتحة ٢, or Al-Fatiha verse 5',
    searchButton: 'Lookup',
    clearButton: 'Clear',
    examplesHeading: 'Quick examples for the five available verses',
    exampleQueries: [
      { ayah: 1, label: 'Al-Fatiha 1', query: 'Al-Fatiha 1' },
      { ayah: 2, label: 'Al-Fatiha 2', query: '1:2' },
      { ayah: 3, label: 'Al-Fatiha 3', query: 'Surah Al-Fatiha, ayah 3' },
      { ayah: 4, label: 'Al-Fatiha 4', query: '1/4' },
      { ayah: 5, label: 'Al-Fatiha 5', query: 'Al-Fatiha verse 5' },
    ],
    browseHeading: 'Browse the five available verses',
    browseDescription: 'Select any verse to open its full reading view with Tafsir al-Muyassar.',
  },
  verse: {
    surahLabel: 'Surah Al-Fatiha',
    ayahLabel: 'Ayah',
    referencePrefix: '1:',
    openDetail: 'Open verse page',
    previousAyah: 'Previous ayah',
    nextAyah: 'Next ayah',
    backToWorkspace: 'Back to lookup',
    tafsirHeading: 'Tafsir al-Muyassar',
    sourceLabelTitle: 'Source',
    sourceName: 'Tafsir al-Muyassar (التفسير الميسر)',
    provenanceNote:
      'Arabic text supplied by the project owner for this prototype; verify against the intended authoritative edition before public scholarly use.',
    dialectBadge: 'Dialect adaptation',
    dialectNotice:
      'This rendering is a dialect adaptation of the Arabic source Tafsir, not an independent work.',
  },
  status: {
    sourceOriginalLabel: 'Original Arabic Source',
    sourceOriginalNote: 'Immutable Arabic source text preserved verbatim as supplied.',
    ownerApprovedLabel: 'Approved by the project owner (Release 0.01)',
    ownerApprovedNote:
      'This status records project-owner approval for Release 0.01 only and is not independent scholarly certification.',
    pendingReviewLabel: 'Pending review',
    pendingReviewNote: 'The rendering for this verse and locale is pending review.',
  },
  emptyStates: {
    noMatchTitle: 'No matching verse found',
    noMatchBody:
      'Release 0.01 contains only the first five verses of Surah Al-Fatiha. Try a reference (1:1–1:5) or a phrase from one of the five verses.',
    ambiguousTitle: 'Multiple verses matched',
    ambiguousBody:
      'Your query matches more than one verse in the five-verse dataset. Choose the verse you intended:',
    outsideDatasetTitle: 'Outside Release 0.01 dataset',
    outsideDatasetBody:
      'This query or reference is outside the five supplied Al-Fatiha verses. Release 0.01 does not answer general Islamic questions, issue fatwas, or cover other surahs.',
    malformedTitle: 'Incomplete reference format',
    malformedBody: 'Please enter a clear Surah and ayah reference.',
    supportedExamplesLabel: 'Supported formats:',
    supportedExamples: ['1:1', 'Al-Fatiha 2', 'الفاتحة ٢', 'Surah Al-Fatiha, ayah 5'],
  },
  about: {
    title: 'About Al-Arqam',
    subtitle: 'Source-first design and Release 0.01 boundaries',
    visionTitle: 'Long-Term Vision',
    visionBody:
      'Al-Arqam is intended to become a focused Islamic knowledge system for the Noble Qur’an, Prophetic Sunnah, Tafsir, and sourced fiqh—built on source-first retrieval that cites verified material and abstains when evidence is unavailable.',
    releaseTitle: 'Release 0.01 Scope',
    releaseBody:
      'This initial release establishes the interface, 14-locale experience, Qur’anic reading presentation, and deterministic local lookup over the first five verses of Surah Al-Fatiha with Tafsir al-Muyassar.',
    approvalTitle: 'Approval & Provenance',
    approvalBody:
      'The 65 non-original renderings across six Arabic dialects and seven additional languages were approved by the project owner for inclusion in Release 0.01. This does not claim independent scholarly certification or institutional endorsement.',
    boundariesTitle: 'What Release 0.01 Does Not Do',
    boundariesItems: [
      'No generative AI, LLMs, embeddings, or external AI APIs.',
      'No fatwa issuance or open-ended religious question answering.',
      'No user tracking, analytics, or external transmission of queries.',
    ],
  },
  notFound: {
    title: 'Page not found',
    body: 'The requested route is not available in Release 0.01.',
    backHome: 'Back to home',
  },
  footer: {
    localOnlyNotice:
      'All lookups run locally in your browser. Queries are never transmitted or sent to an AI model.',
  },
};
