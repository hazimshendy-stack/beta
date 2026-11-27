import { describe, expect, it } from 'vitest';
import {
  ALL_TARGET_LOCALES,
  QURAN_VERSE_MAP,
  QURAN_VERSES,
  getStoredTafsir,
  validateKnowledgeIntegrity,
} from '../src/data/knowledgeBase';
import { UI_LANGUAGES } from '../src/data/localeRegistry';
import { getDefaultConversationState } from '../src/engine/answerComposer';
import { processUserMessage } from '../src/engine/chatEngine';
import { CHAT_UI } from '../src/i18n/chatUi';

describe('Section 11.11 — Source Integrity & Rendering', () => {
  it('passes full knowledge base integrity validation (5 verses + 65 owner_approved renderings)', () => {
    const result = validateKnowledgeIntegrity();
    expect(result.errors).toEqual([]);
    expect(result.ok).toBe(true);
    expect(QURAN_VERSES).toHaveLength(5);
    expect(ALL_TARGET_LOCALES).toHaveLength(13);
  });

  it('exposes exactly 8 visible UI languages and zero dialects in UI_LANGUAGES', () => {
    expect(UI_LANGUAGES.map((l) => l.id)).toEqual(['ar', 'en', 'fr', 'es', 'tr', 'ur', 'id', 'ms']);
    for (const lang of UI_LANGUAGES) {
      expect(CHAT_UI[lang.id]).toBeDefined();
    }
  });

  it('renders ayah 1 in Arabic UI with exact immutable Arabic source string', () => {
    const res = processUserMessage('1:1', getDefaultConversationState('ar'), 'ar');
    const verseBlock = res.answerBlocks.find((b) => b.type === 'verse');
    expect(verseBlock).toBeDefined();
    if (verseBlock && verseBlock.type === 'verse') {
      expect(verseBlock.arabicText).toBe(QURAN_VERSE_MAP['quran:1:1']?.arabicText);
    }
  });

  it('renders ayah 1 in English UI with Arabic ayah and English Tafsir', () => {
    const res = processUserMessage('Explain Al-Fatiha verse 1', getDefaultConversationState('en'), 'en');
    const verseBlock = res.answerBlocks.find((b) => b.type === 'verse');
    const tafsirBlock = res.answerBlocks.find((b) => b.type === 'tafsir');
    expect(verseBlock?.type).toBe('verse');
    if (tafsirBlock && tafsirBlock.type === 'tafsir') {
      expect(tafsirBlock.locale).toBe('en');
      expect(tafsirBlock.dir).toBe('ltr');
      expect(tafsirBlock.paragraphs).toEqual(getStoredTafsir('quran:1:1', 'en')?.paragraphs);
    }
  });

  it('renders ayah 2 in Urdu UI with Arabic ayah and RTL Urdu Tafsir', () => {
    const res = processUserMessage('1:2', getDefaultConversationState('ur'), 'ur');
    const tafsirBlock = res.answerBlocks.find((b) => b.type === 'tafsir');
    expect(tafsirBlock?.type).toBe('tafsir');
    if (tafsirBlock && tafsirBlock.type === 'tafsir') {
      expect(tafsirBlock.locale).toBe('ur');
      expect(tafsirBlock.dir).toBe('rtl');
      expect(tafsirBlock.paragraphs).toEqual(getStoredTafsir('quran:1:2', 'ur')?.paragraphs);
    }
  });

  it('renders Arabic dialect ayah 5 without altering original Arabic ayah', () => {
    const res = processUserMessage(
      'عايز تفسير إياك نعبد وإياك نستعين بالمصري',
      getDefaultConversationState('ar'),
      'ar'
    );
    const verseBlock = res.answerBlocks.find((b) => b.type === 'verse');
    const tafsirBlock = res.answerBlocks.find((b) => b.type === 'tafsir');
    if (verseBlock && verseBlock.type === 'verse') {
      expect(verseBlock.arabicText).toBe(QURAN_VERSE_MAP['quran:1:5']?.arabicText);
    }
    if (tafsirBlock && tafsirBlock.type === 'tafsir') {
      expect(tafsirBlock.locale).toBe('ar-EG');
      expect(tafsirBlock.paragraphs).toEqual(getStoredTafsir('quran:1:5', 'ar-EG')?.paragraphs);
    }
  });

  it('applies explicit Arabic dialect after English answer without corrupting saved UI language', () => {
    const state = getDefaultConversationState('en');
    const first = processUserMessage('Explain Al-Fatiha 2', state, 'en');
    expect(first.outputLanguage).toBe('en');
    const second = processUserMessage('بالمصري', first.nextState, 'en');
    expect(second.nextState.lastArabicDialect).toBe('ar-EG');
    // Saved UI language preference remains 'en' in caller
    const third = processUserMessage('1:3', second.nextState, 'en');
    expect(third.outputLanguage).toBe('en');
  });
});
