// Scripture extraction and normalization to OSIS
// MVP: a pragmatic subset of books and regexes. TODO: expand to all 66 books + robust ranges

import { RevScriptureRef } from '@/domain/rev';

// Minimal book map (extend as needed)
export const books: Record<string, string> = {
  // OT
  'Genesis': 'Gen', 'Gen': 'Gen', 'Ge': 'Gen',
  'Exodus': 'Exod', 'Exod': 'Exod', 'Ex': 'Exod',
  'Psalms': 'Ps', 'Psalm': 'Ps', 'Ps': 'Ps',
  'Proverbs': 'Prov', 'Prov': 'Prov', 'Pr': 'Prov',
  'Isaiah': 'Isa', 'Is': 'Isa',
  'Joshua': 'Josh', 'Josh': 'Josh', 'Jos': 'Josh',
  // NT
  'Matthew': 'Matt', 'Matt': 'Matt', 'Mt': 'Matt',
  'Mark': 'Mark', 'Mk': 'Mark',
  'Luke': 'Luke', 'Lk': 'Luke',
  'John': 'John', 'Jn': 'John',
  'Acts': 'Acts',
  'Romans': 'Rom', 'Rom': 'Rom',
  '1 Corinthians': '1Cor', '1Corinthians': '1Cor', '1 Cor': '1Cor', '1Co': '1Cor',
  '2 Corinthians': '2Cor', '2Corinthians': '2Cor', '2 Cor': '2Cor', '2Co': '2Cor',
  'Galatians': 'Gal', 'Gal': 'Gal',
  'Ephesians': 'Eph', 'Eph': 'Eph',
  'Philippians': 'Phil', 'Phil': 'Phil',
  'Colossians': 'Col', 'Col': 'Col',
  '1 Thessalonians': '1Thess', '1 Thess': '1Thess', '1Thessalonians': '1Thess',
  '2 Thessalonians': '2Thess', '2 Thess': '2Thess', '2Thessalonians': '2Thess',
  '1 Timothy': '1Tim', '1Timothy': '1Tim', '1 Tim': '1Tim',
  '2 Timothy': '2Tim', '2Timothy': '2Tim', '2 Tim': '2Tim',
  'Titus': 'Titus',
  'Philemon': 'Phlm', 'Phlm': 'Phlm',
  'Hebrews': 'Heb', 'Heb': 'Heb',
  'James': 'Jas', 'Jas': 'Jas',
  '1 Peter': '1Pet', '1Peter': '1Pet', '1 Pet': '1Pet',
  '2 Peter': '2Pet', '2Peter': '2Pet', '2 Pet': '2Pet',
  '1 John': '1John', '1John': '1John', '1 Jn': '1John',
  '2 John': '2John', '2John': '2John', '2 Jn': '2John',
  '3 John': '3John', '3John': '3John', '3 Jn': '3John',
  'Jude': 'Jude',
  'Revelation': 'Rev', 'Revelations': 'Rev', 'Rev': 'Rev'
};

// Build a regex alternation of book names sorted by length to prefer longer matches
const bookAlternation = Object.keys(books)
  .sort((a,b) => b.length - a.length)
  .map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  .join('|');

// Matches examples:
// John 3:16-18, John 3:16–18, John 3:16,18, Jude 5, Joshua 1:9
const scriptureRe = new RegExp(
  `\\b(${bookAlternation})\\s+(\\d{1,3})(?::(\\d{1,3})(?:\\s*[–-]\\s*(\\d{1,3})(?::(\\d{1,3}))?)?)?(?:\\s*,\\s*(\\d{1,3}))?\\b`,
  'g'
);

export function extractScriptures(text: string): RevScriptureRef[] {
  const out: RevScriptureRef[] = [];
  if (!text) return out;
  const seen = new Set<string>();
  for (const match of text.matchAll(scriptureRe) as any) {
    const [full, bookRaw, chap1, verse1, chap2, verse2, altVerse] = match as unknown as [
      string, string, string, string | undefined, string | undefined, string | undefined, string | undefined
    ];
    const book = books[bookRaw] || bookRaw;
    // Single-chapter book: Jude 5
    if (!verse1 && chap1 && (book === 'Jude' || book === 'Phlm')) {
      const osis = `${book}.${chap1}`; // Jude.5
      if (!seen.has(osis)) { seen.add(osis); out.push({ osis, text: full }); }
      continue;
    }
    if (chap1 && verse1 && chap2 && verse2) {
      const osis = `${book}.${chap1}.${verse1}-${book}.${chap2}.${verse2}`;
      if (!seen.has(osis)) { seen.add(osis); out.push({ osis, text: full }); }
      continue;
    }
    if (chap1 && verse1) {
      const base = `${book}.${chap1}.${verse1}`;
      if (!seen.has(base)) { seen.add(base); out.push({ osis: base, text: full }); }
      if (altVerse) {
        const alt = `${book}.${chap1}.${altVerse}`;
        if (!seen.has(alt)) { seen.add(alt); out.push({ osis: alt, text: full }); }
      }
      continue;
    }
    // Chapter only
    if (chap1) {
      const osis = `${book}.${chap1}.1`;
      if (!seen.has(osis)) { seen.add(osis); out.push({ osis, text: full }); }
    }
  }
  return out;
}

export function findOsisInText(text: string): string[] {
  const refs = extractScriptures(text);
  const set = new Set(refs.map(r => r.osis));
  return Array.from(set);
}
