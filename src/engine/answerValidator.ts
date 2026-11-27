import { QURAN_VERSE_MAP, getStoredTafsir } from '../data/knowledgeBase';
import type { AnswerBlock } from '../types/domain';

/**
 * Evidence gate: ensures every verse, tafsir, or source block rendered to the user
 * matches an immutable stored source record in the static knowledge base.
 */
export function validateAnswerBlocks(blocks: AnswerBlock[]): { valid: boolean; blocks: AnswerBlock[] } {
  const verified: AnswerBlock[] = [];

  for (const block of blocks) {
    if (block.type === 'text') {
      verified.push(block);
      continue;
    }

    if (block.type === 'verse') {
      const stored = QURAN_VERSE_MAP[block.verseId];
      if (!stored || stored.arabicText !== block.arabicText) {
        return { valid: false, blocks: [] };
      }
      verified.push(block);
      continue;
    }

    if (block.type === 'tafsir') {
      const stored = getStoredTafsir(block.verseId, block.locale);
      if (!stored || stored.paragraphs.length !== block.paragraphs.length) {
        return { valid: false, blocks: [] };
      }
      const exactMatch = stored.paragraphs.every((p, idx) => p === block.paragraphs[idx]);
      if (!exactMatch) {
        return { valid: false, blocks: [] };
      }
      verified.push(block);
      continue;
    }

    if (block.type === 'source') {
      const stored = QURAN_VERSE_MAP[block.verseId];
      if (!stored) {
        return { valid: false, blocks: [] };
      }
      verified.push(block);
      continue;
    }

    if (block.type === 'clarification') {
      const allExist = block.candidates.every((c) => {
        const stored = QURAN_VERSE_MAP[c.verseId];
        return stored && stored.arabicText === c.arabicText;
      });
      if (!allExist) {
        return { valid: false, blocks: [] };
      }
      verified.push(block);
    }
  }

  return { valid: true, blocks: verified };
}
