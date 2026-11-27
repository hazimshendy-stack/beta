import type { VerseId } from '../types/domain';

const BOOKMARKS_KEY = 'al-arqam.bookmarks.v1';

export interface SavedBookmark {
  id: string;
  verseId: VerseId;
  ayahNumber: number;
  title: string;
  arabicText: string;
  createdAt: number;
}

export function loadBookmarks(): SavedBookmark[] {
  try {
    const raw = window.localStorage.getItem(BOOKMARKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedBookmark[]) : [];
  } catch {
    return [];
  }
}

export function saveBookmarks(bookmarks: SavedBookmark[]): void {
  try {
    window.localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
  } catch {
    // Ignore storage quota errors
  }
}
