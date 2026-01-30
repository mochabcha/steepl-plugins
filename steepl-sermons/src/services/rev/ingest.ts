import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { RevScriptureRef } from '@/domain/rev';
import { books } from './scriptures';

export type LoadedSermon = {
  id: string;
  slug: string;
  title: string;
  date: string; // ISO
  preacherId?: string;
  transcript?: string;
  transcriptHash?: string;
  scriptures?: string[]; // OSIS list on sermon-level if present
  scripture?: { book: string; chapterStart: number; verseStart: number; chapterEnd?: number; verseEnd?: number };
  raw: any;
};

export async function loadSermonById(id: string): Promise<LoadedSermon | null> {
  const file = path.join(process.cwd(), 'content/sermons', `${id}.json`);
  try {
    const buf = await fs.readFile(file, 'utf-8');
    const data = JSON.parse(buf);
    return {
      id: data.id || id,
      slug: data.slug,
      title: data.title,
      date: data.date,
      preacherId: data.preacherId,
      transcript: data.transcript,
      transcriptHash: data.transcriptHash,
      scriptures: data.scriptures,
      scripture: data.scripture,
      raw: data,
    } as LoadedSermon;
  } catch {
    return null;
  }
}

export function normalizeTranscript(text: string): string {
  if (!text) return '';
  let t = text;
  // Remove timestamps like [00:12], (00:12), 00:12:34, 0:12, etc.
  t = t.replace(/\[(?:\d{1,2}:){1,2}\d{1,2}\]/g, '');
  t = t.replace(/\((?:\d{1,2}:){1,2}\d{1,2}\)/g, '');
  t = t.replace(/^(?:\d{1,2}:){1,2}\d{1,2}\s*-?/gm, '');
  t = t.replace(/\s+/g, ' ').trim();
  return t;
}

export function sha1(input: string): string {
  return crypto.createHash('sha1').update(input).digest('hex');
}

export function sermonLevelScripturesToOsis(sermon: LoadedSermon): RevScriptureRef[] {
  const res: RevScriptureRef[] = [];
  if (sermon.scriptures && Array.isArray(sermon.scriptures)) {
    for (const s of sermon.scriptures) res.push({ osis: s });
    return distinctOsis(res);
  }
  const s = sermon.scripture;
  if (s?.book && s.chapterStart && s.verseStart) {
    const bookRaw = s.book.replace(/\s+/g, ' ').trim();
    const bk = books[bookRaw] || bookRaw;
    const start = `${bk}.${s.chapterStart}.${s.verseStart}`;
    const end = s.chapterEnd && s.verseEnd ? `-${bk}.${s.chapterEnd}.${s.verseEnd}` : '';
    res.push({ osis: `${start}${end}` });
  }
  return distinctOsis(res);
}

export function distinctOsis(items: RevScriptureRef[]): RevScriptureRef[] {
  const seen = new Set<string>();
  const out: RevScriptureRef[] = [];
  for (const r of items) {
    if (!seen.has(r.osis)) { seen.add(r.osis); out.push(r); }
  }
  return out;
}
