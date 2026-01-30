/**
 * Bible Domain Models
 * Core business entities for Bible content
 */

export interface BibleVerse {
  number: number;
  text: string;
}

export interface BibleChapter {
  reference: string;
  bookCode: string;
  chapterNumber: number;
  content: string;
  verses: BibleVerse[];
}

export interface BibleReference {
  book: string;
  bookCode: string;
  chapter: number;
  verseStart?: number;
  verseEnd?: number;
  displayRef: string;
  apiRef: string;
  chapterRef: string;
}

export interface BiblePreview {
  reference: string;
  text: string;
}

export type BibleId = string; // e.g., 'de4e12af7f28f599-02' for NLT
