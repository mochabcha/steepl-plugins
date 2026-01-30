/**
 * API.Bible Repository Implementation
 * Handles data access to the API.Bible service
 */

import { BibleRepository } from './interfaces';
import { BibleChapter, BiblePreview, BibleReference, BibleId } from '../domain/bible';
import { parseScriptureReference } from '../lib/bibleUtils';

const API_KEY = process.env.BIBLE_API_KEY;
const DEFAULT_BIBLE_ID: BibleId = 'de4e12af7f28f599-02'; // NLT

export class ApiBibleRepository implements BibleRepository {
  private cache: Map<string, BibleChapter> = new Map();

  async getChapter(chapterRef: string, bibleId: BibleId = DEFAULT_BIBLE_ID): Promise<BibleChapter> {
    // Check cache first
    const cacheKey = `${bibleId}:${chapterRef}`;
    const cached = this.cache.get(cacheKey);
    if (cached) {
      return cached;
    }

    if (!API_KEY) {
      throw new Error('Bible API key not configured');
    }

    // Validate chapter reference format (should be like "JHN.3")
    const validRefPattern = /^[A-Z0-9]{3}\.\d+$/;
    if (!validRefPattern.test(chapterRef)) {
      throw new Error(`Invalid chapter reference format: ${chapterRef}. Expected format like "JHN.3"`);
    }

    // Fetch from API.Bible
    const url = new URL(`https://api.scripture.api.bible/v1/bibles/${bibleId}/chapters/${encodeURIComponent(chapterRef)}`);
    url.searchParams.set('content-type', 'text');
    url.searchParams.set('include-notes', 'false');
    url.searchParams.set('include-titles', 'false');
    url.searchParams.set('include-chapter-numbers', 'false');
    url.searchParams.set('include-verse-numbers', 'true');
    url.searchParams.set('include-verse-spans', 'false');

    const response = await fetch(url.toString(), {
      headers: { 'api-key': API_KEY },
      cache: 'force-cache', // Use browser/runtime caching
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to fetch chapter from Bible API: ${response.status} ${errorText}`);
    }

    const data = await response.json();
    const content = data.data?.content || '';

    // Parse verses from content
    const verses = this.parseVerses(content);

    // Extract book code and chapter number from reference
    const [bookCode, chapterNumberStr] = chapterRef.split('.');
    const chapterNumber = parseInt(chapterNumberStr, 10);

    const chapter: BibleChapter = {
      reference: data.data.reference,
      bookCode,
      chapterNumber,
      content,
      verses,
    };

    // Cache the result
    this.cache.set(cacheKey, chapter);

    return chapter;
  }

  async getPreview(reference: string, bibleId: BibleId = DEFAULT_BIBLE_ID): Promise<BiblePreview> {
    if (!API_KEY) {
      throw new Error('Bible API key not configured');
    }

    // Fetch from API.Bible
    const url = new URL(`https://api.scripture.api.bible/v1/bibles/${bibleId}/passages/${encodeURIComponent(reference)}`);
    url.searchParams.set('content-type', 'text');
    url.searchParams.set('include-notes', 'false');
    url.searchParams.set('include-titles', 'false');
    url.searchParams.set('include-chapter-numbers', 'false');
    url.searchParams.set('include-verse-numbers', 'false');

    const response = await fetch(url.toString(), {
      headers: { 'api-key': API_KEY },
      cache: 'force-cache', // Use browser/runtime caching
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to fetch preview from Bible API: ${response.status} ${errorText}`);
    }

    const data = await response.json();
    const text = data.data?.content || '';

    return {
      reference: data.data.reference,
      text: text.replace(/\[\d+\]/g, '').trim(), // Remove verse numbers
    };
  }

  parseReference(reference: string): BibleReference | null {
    return parseScriptureReference(reference);
  }

  /**
   * Parse verses from API.Bible content
   * Content format: "[1] verse text [2] verse text"
   */
  private parseVerses(content: string) {
    const verses: Array<{ number: number; text: string }> = [];
    const versePattern = /\[(\d+)\]\s*/g;
    const parts = content.split(versePattern);

    // parts will be ['', '1', 'verse 1 text', '2', 'verse 2 text', ...]
    for (let i = 1; i < parts.length; i += 2) {
      const verseNumber = parseInt(parts[i], 10);
      const verseText = parts[i + 1]?.trim() || '';
      if (verseText) {
        verses.push({ number: verseNumber, text: verseText });
      }
    }

    return verses;
  }
}
