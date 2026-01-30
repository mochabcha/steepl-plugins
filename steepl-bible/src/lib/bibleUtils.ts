/**
 * Bible Utilities
 * Handles book name to code conversion and reference formatting
 */

// Map book names to API.Bible 3-letter codes
export const BOOK_CODES: Record<string, string> = {
  // Old Testament
  'genesis': 'GEN', 'gen': 'GEN',
  'exodus': 'EXO', 'exo': 'EXO', 'ex': 'EXO',
  'leviticus': 'LEV', 'lev': 'LEV',
  'numbers': 'NUM', 'num': 'NUM',
  'deuteronomy': 'DEU', 'deut': 'DEU', 'deu': 'DEU',
  'joshua': 'JOS', 'josh': 'JOS', 'jos': 'JOS',
  'judges': 'JDG', 'judg': 'JDG', 'jdg': 'JDG',
  'ruth': 'RUT', 'rut': 'RUT',
  '1 samuel': '1SA', '1samuel': '1SA', '1sam': '1SA', '1sa': '1SA',
  '2 samuel': '2SA', '2samuel': '2SA', '2sam': '2SA', '2sa': '2SA',
  '1 kings': '1KI', '1kings': '1KI', '1ki': '1KI',
  '2 kings': '2KI', '2kings': '2KI', '2ki': '2KI',
  '1 chronicles': '1CH', '1chronicles': '1CH', '1chr': '1CH', '1ch': '1CH',
  '2 chronicles': '2CH', '2chronicles': '2CH', '2chr': '2CH', '2ch': '2CH',
  'ezra': 'EZR', 'ezr': 'EZR',
  'nehemiah': 'NEH', 'neh': 'NEH',
  'esther': 'EST', 'est': 'EST',
  'job': 'JOB',
  'psalms': 'PSA', 'psalm': 'PSA', 'psa': 'PSA', 'ps': 'PSA',
  'proverbs': 'PRO', 'prov': 'PRO', 'pro': 'PRO',
  'ecclesiastes': 'ECC', 'eccl': 'ECC', 'ecc': 'ECC',
  'song of solomon': 'SNG', 'songofsolomon': 'SNG', 'song': 'SNG', 'sng': 'SNG',
  'isaiah': 'ISA', 'isa': 'ISA',
  'jeremiah': 'JER', 'jer': 'JER',
  'lamentations': 'LAM', 'lam': 'LAM',
  'ezekiel': 'EZK', 'ezek': 'EZK', 'ezk': 'EZK',
  'daniel': 'DAN', 'dan': 'DAN',
  'hosea': 'HOS', 'hos': 'HOS',
  'joel': 'JOL', 'jol': 'JOL',
  'amos': 'AMO', 'amo': 'AMO',
  'obadiah': 'OBA', 'obad': 'OBA', 'oba': 'OBA',
  'jonah': 'JON', 'jon': 'JON',
  'micah': 'MIC', 'mic': 'MIC',
  'nahum': 'NAM', 'nah': 'NAM', 'nam': 'NAM',
  'habakkuk': 'HAB', 'hab': 'HAB',
  'zephaniah': 'ZEP', 'zeph': 'ZEP', 'zep': 'ZEP',
  'haggai': 'HAG', 'hag': 'HAG',
  'zechariah': 'ZEC', 'zech': 'ZEC', 'zec': 'ZEC',
  'malachi': 'MAL', 'mal': 'MAL',
  
  // New Testament
  'matthew': 'MAT', 'matt': 'MAT', 'mat': 'MAT', 'mt': 'MAT',
  'mark': 'MRK', 'mrk': 'MRK', 'mk': 'MRK',
  'luke': 'LUK', 'luk': 'LUK', 'lk': 'LUK',
  'john': 'JHN', 'jhn': 'JHN', 'jn': 'JHN',
  'acts': 'ACT', 'act': 'ACT',
  'romans': 'ROM', 'rom': 'ROM',
  '1 corinthians': '1CO', '1corinthians': '1CO', '1cor': '1CO', '1co': '1CO',
  '2 corinthians': '2CO', '2corinthians': '2CO', '2cor': '2CO', '2co': '2CO',
  'galatians': 'GAL', 'gal': 'GAL',
  'ephesians': 'EPH', 'eph': 'EPH',
  'philippians': 'PHP', 'phil': 'PHP', 'php': 'PHP',
  'colossians': 'COL', 'col': 'COL',
  '1 thessalonians': '1TH', '1thessalonians': '1TH', '1thess': '1TH', '1th': '1TH',
  '2 thessalonians': '2TH', '2thessalonians': '2TH', '2thess': '2TH', '2th': '2TH',
  '1 timothy': '1TI', '1timothy': '1TI', '1tim': '1TI', '1ti': '1TI',
  '2 timothy': '2TI', '2timothy': '2TI', '2tim': '2TI', '2ti': '2TI',
  'titus': 'TIT', 'tit': 'TIT',
  'philemon': 'PHM', 'phlm': 'PHM', 'phm': 'PHM',
  'hebrews': 'HEB', 'heb': 'HEB',
  'james': 'JAS', 'jas': 'JAS',
  '1 peter': '1PE', '1peter': '1PE', '1pet': '1PE', '1pe': '1PE',
  '2 peter': '2PE', '2peter': '2PE', '2pet': '2PE', '2pe': '2PE',
  '1 john': '1JN', '1john': '1JN', '1jn': '1JN',
  '2 john': '2JN', '2john': '2JN', '2jn': '2JN',
  '3 john': '3JN', '3john': '3JN', '3jn': '3JN',
  'jude': 'JUD', 'jud': 'JUD',
  'revelation': 'REV', 'rev': 'REV',
};

/**
 * Convert book name to 3-letter API code
 */
export function getBookCode(bookName: string): string {
  const normalized = bookName.toLowerCase().trim();
  return BOOK_CODES[normalized] || bookName.toUpperCase().substring(0, 3);
}

/**
 * Parse scripture reference into structured format
 * Handles formats like:
 * - "John 3:16"
 * - "Luke 3:1-11"
 * - "1 Corinthians 13"
 * - "LUK.5.1-LUK.5.11" (API format)
 */
export function parseScriptureReference(reference: string): {
  book: string;
  bookCode: string;
  chapter: number;
  verseStart?: number;
  verseEnd?: number;
  displayRef: string;
  apiRef: string;
  chapterRef: string; // Just book and chapter for fetching whole chapter
} | null {
  const trimmed = reference.trim();
  
  // Check if it's already in API format (e.g., "LUK.5.1-LUK.5.11" or "JHN.3.16")
  const apiPattern = /^([A-Z]{3})\.(\d+)(?:\.(\d+)(?:-[A-Z]{3}\.\d+\.(\d+))?)?$/;
  const apiMatch = trimmed.match(apiPattern);
  
  if (apiMatch) {
    const [, bookCode, chapterStr, verseStartStr, verseEndStr] = apiMatch;
    const chapter = parseInt(chapterStr, 10);
    const verseStart = verseStartStr ? parseInt(verseStartStr, 10) : undefined;
    const verseEnd = verseEndStr ? parseInt(verseEndStr, 10) : undefined;
    
    // Find book name from code
    const bookEntry = Object.entries(BOOK_CODES).find(([, code]) => code === bookCode);
    const book = bookEntry ? bookEntry[0].charAt(0).toUpperCase() + bookEntry[0].slice(1) : bookCode;
    
    // Build display reference
    let displayRef = `${book} ${chapter}`;
    if (verseStart) {
      displayRef += `:${verseStart}`;
      if (verseEnd) displayRef += `-${verseEnd}`;
    }
    
    // Chapter reference for fetching whole chapter
    const chapterRef = `${bookCode}.${chapter}`;
    
    return {
      book,
      bookCode,
      chapter,
      verseStart,
      verseEnd,
      displayRef,
      apiRef: trimmed,
      chapterRef,
    };
  }
  
  // Match patterns like "John 3:16" or "1 Corinthians 13:4-7"
  const pattern = /^((?:\d\s)?[A-Za-z\s]+)\s+(\d+)(?::(\d+)(?:-(\d+))?)?$/;
  const match = trimmed.match(pattern);
  
  if (!match) return null;
  
  const [, book, chapterStr, verseStartStr, verseEndStr] = match;
  const bookCode = getBookCode(book);
  const chapter = parseInt(chapterStr, 10);
  const verseStart = verseStartStr ? parseInt(verseStartStr, 10) : undefined;
  const verseEnd = verseEndStr ? parseInt(verseEndStr, 10) : undefined;
  
  // Build display reference
  let displayRef = `${book} ${chapter}`;
  if (verseStart) {
    displayRef += `:${verseStart}`;
    if (verseEnd) displayRef += `-${verseEnd}`;
  }
  
  // Build API reference for specific verses
  let apiRef = `${bookCode}.${chapter}`;
  if (verseStart) {
    apiRef += `.${verseStart}`;
    if (verseEnd) apiRef += `-${bookCode}.${chapter}.${verseEnd}`;
  }
  
  // Chapter reference for fetching whole chapter
  const chapterRef = `${bookCode}.${chapter}`;
  
  return {
    book,
    bookCode,
    chapter,
    verseStart,
    verseEnd,
    displayRef,
    apiRef,
    chapterRef,
  };
}

/**
 * Format scripture object from Payload into API format
 */
export function formatScriptureFromPayload(scripture: any): {
  displayRef: string;
  apiRef: string;
  chapterRef: string;
} | null {
  if (!scripture?.book) return null;
  
  const bookCode = getBookCode(scripture.book);
  let displayRef = scripture.book;
  let apiRef = bookCode;
  let chapterRef = bookCode;
  
  if (scripture.chapterStart) {
    displayRef += ` ${scripture.chapterStart}`;
    apiRef += `.${scripture.chapterStart}`;
    chapterRef += `.${scripture.chapterStart}`;
    
    if (scripture.verseStart) {
      displayRef += `:${scripture.verseStart}`;
      apiRef += `.${scripture.verseStart}`;
      
      if (scripture.chapterEnd && scripture.chapterEnd !== scripture.chapterStart) {
        displayRef += `-${scripture.chapterEnd}`;
        apiRef += `-${bookCode}.${scripture.chapterEnd}`;
        if (scripture.verseEnd) {
          displayRef += `:${scripture.verseEnd}`;
          apiRef += `.${scripture.verseEnd}`;
        }
      } else if (scripture.verseEnd && scripture.verseEnd !== scripture.verseStart) {
        displayRef += `-${scripture.verseEnd}`;
        apiRef += `-${bookCode}.${scripture.chapterStart}.${scripture.verseEnd}`;
      }
    }
  }
  
  return { displayRef, apiRef, chapterRef };
}
