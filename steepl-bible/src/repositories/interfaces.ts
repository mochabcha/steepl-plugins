/**
 * Bible Repository Interface
 * Defines data access contract for Bible content
 */

import { BibleChapter, BiblePreview, BibleReference, BibleId } from '../domain/bible';

export interface BibleRepository {
  /**
   * Fetch a complete chapter by reference
   * @param chapterRef - Chapter reference in API format (e.g., "JHN.3")
   * @param bibleId - Bible translation ID (defaults to NLT)
   */
  getChapter(chapterRef: string, bibleId?: BibleId): Promise<BibleChapter>;

  /**
   * Fetch a preview of a passage (first few verses)
   * @param reference - Full reference including verses (e.g., "JHN.3.16-17")
   * @param bibleId - Bible translation ID (defaults to NLT)
   */
  getPreview(reference: string, bibleId?: BibleId): Promise<BiblePreview>;

  /**
   * Parse a scripture reference string into structured format
   * Handles both human-readable ("John 3:16") and API format ("JHN.3.16")
   */
  parseReference(reference: string): BibleReference | null;
}
