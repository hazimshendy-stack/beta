import type { LocaleId } from '../types/locale';

export interface UiDictionary {
  brandName: string;
  brandSubtitle: string;
  releaseBadge: string;
  nav: {
    home: string;
    verses: string;
    about: string;
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    localeSelectorLabel: string;
    arabicGroupLabel: string;
    dialectGroupLabel: string;
    internationalGroupLabel: string;
  };
  home: {
    heroTitle: string;
    heroDescription: string;
    scopeNotice: string;
    searchPlaceholder: string;
    searchButton: string;
    clearButton: string;
    examplesHeading: string;
    exampleQueries: {
      ayah: 1 | 2 | 3 | 4 | 5;
      label: string;
      query: string;
    }[];
    browseHeading: string;
    browseDescription: string;
  };
  verse: {
    surahLabel: string;
    ayahLabel: string;
    referencePrefix: string;
    openDetail: string;
    previousAyah: string;
    nextAyah: string;
    backToWorkspace: string;
    tafsirHeading: string;
    sourceLabelTitle: string;
    sourceName: string;
    provenanceNote: string;
    dialectBadge: string;
    dialectNotice: string;
  };
  status: {
    sourceOriginalLabel: string;
    sourceOriginalNote: string;
    ownerApprovedLabel: string;
    ownerApprovedNote: string;
    pendingReviewLabel: string;
    pendingReviewNote: string;
  };
  emptyStates: {
    noMatchTitle: string;
    noMatchBody: string;
    ambiguousTitle: string;
    ambiguousBody: string;
    outsideDatasetTitle: string;
    outsideDatasetBody: string;
    malformedTitle: string;
    malformedBody: string;
    supportedExamplesLabel: string;
    supportedExamples: string[];
  };
  about: {
    title: string;
    subtitle: string;
    visionTitle: string;
    visionBody: string;
    releaseTitle: string;
    releaseBody: string;
    approvalTitle: string;
    approvalBody: string;
    boundariesTitle: string;
    boundariesItems: string[];
  };
  notFound: {
    title: string;
    body: string;
    backHome: string;
  };
  footer: {
    localOnlyNotice: string;
  };
}

export type DictionaryMap = Record<LocaleId, UiDictionary>;
