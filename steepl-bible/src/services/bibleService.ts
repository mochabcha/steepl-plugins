/**
 * Bible Service Layer
 * Business logic for Bible content operations
 */

import { ApiBibleRepository } from '../repositories/ApiBibleRepository';
import { BibleChapter, BiblePreview, BibleReference, BibleId } from '../domain/bible';

// Singleton repository instance
let bibleRepository: ApiBibleRepository | null = null;

function getBibleRepository(): ApiBibleRepository {
  if (!bibleRepository) {
    bibleRepository = new ApiBibleRepository();
  }
  return bibleRepository;
}

/**
 * Get a complete Bible chapter
 * @param chapterRef - Chapter reference in API format (e.g., "JHN.3")
 * @param bibleId - Optional Bible translation ID
 */
export async function getChapter(chapterRef: string, bibleId?: BibleId): Promise<BibleChapter> {
  const repo = getBibleRepository();
  return repo.getChapter(chapterRef, bibleId);
}

/**
 * Get a preview of a Bible passage
 * @param reference - Full reference including verses (e.g., "JHN.3.16-17")
 * @param bibleId - Optional Bible translation ID
 */
export async function getPreview(reference: string, bibleId?: BibleId): Promise<BiblePreview> {
  const repo = getBibleRepository();
  return repo.getPreview(reference, bibleId);
}

/**
 * Parse a scripture reference string
 * Handles both human-readable ("John 3:16") and API format ("JHN.3.16")
 * @param reference - Scripture reference string
 */
export function parseReference(reference: string): BibleReference | null {
  const repo = getBibleRepository();
  return repo.parseReference(reference);
}

/**
 * Get chapter with highlighted verses
 * Business logic to fetch chapter and return with verse highlighting info
 */
export async function getChapterWithHighlight(
  reference: string,
  bibleId?: BibleId
): Promise<{
  chapter: BibleChapter;
  displayRef: string;
  highlightedVerses?: { start: number; end: number };
} | null> {
  const parsed = parseReference(reference);
  
  if (!parsed) {
    return null;
  }

  const chapter = await getChapter(parsed.chapterRef, bibleId);

  return {
    chapter,
    displayRef: parsed.displayRef,
    highlightedVerses: parsed.verseStart
      ? {
          start: parsed.verseStart,
          end: parsed.verseEnd || parsed.verseStart,
        }
      : undefined,
  };
}
