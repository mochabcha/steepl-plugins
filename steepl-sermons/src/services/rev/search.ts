import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { RevSearchHit, RevSearchResponse } from '@/domain/rev';
import { extractScriptures } from './scriptures';

function tokenize(q: string): string[] {
  return (q || '')
    .toLowerCase()
    .replace(/[^a-z0-9\.\s:-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

function stripMdx(md: string): { text: string; headings: string[] } {
  const lines = md.split(/\n+/);
  const headings: string[] = [];
  const body: string[] = [];
  for (const line of lines) {
    if (/^\s*#/.test(line)) {
      headings.push(line.replace(/^\s*#+\s*/, '').trim());
    } else {
      body.push(line.replace(/`{1,3}[^`]*`{1,3}/g, ''));
    }
  }
  return { text: body.join('\n'), headings };
}

function sermonLevelOsis(data: any): string[] {
  const list: string[] = [];
  if (Array.isArray(data?.scriptures)) list.push(...data.scriptures);
  const s = data?.scripture;
  if (s?.book && s.chapterStart && s.verseStart) {
    const bk = `${s.book}`.replace(/\s+/g, ' ').trim();
    const start = `${bk}.${s.chapterStart}.${s.verseStart}`;
    const end = s.chapterEnd && s.verseEnd ? `-${bk}.${s.chapterEnd}.${s.verseEnd}` : '';
    list.push(`${start}${end}`);
  }
  return Array.from(new Set(list));
}

function scoreDoc(tokens: string[], fields: { title?: string; headings?: string[]; body?: string; osis?: string[] }, osisQuery: string[]): number {
  let score = 0;
  const allBody = (fields.body || '').toLowerCase();
  const title = (fields.title || '').toLowerCase();
  const headings = (fields.headings || []).map(h => h.toLowerCase());
  for (const t of tokens) {
    if (!t) continue;
    const r = new RegExp(`(?:^|\\W)${t}(?:$|\\W)`, 'i');
    if (title && r.test(title)) score += 3;
    if (headings.some(h => r.test(h))) score += 2;
    if (allBody && r.test(allBody)) score += 1;
  }
  if (osisQuery.length && fields.osis?.length) {
    const set = new Set(fields.osis);
    for (const oq of osisQuery) if (set.has(oq)) score += 0.5;
  }
  return score;
}

export async function searchRev(params: { q: string; limit?: number }): Promise<RevSearchResponse> {
  const start = Date.now();
  const q = (params.q || '').trim();
  const limit = params.limit ?? 10;
  if (!q) return { hits: [], tookMs: 0 };
  const tokens = tokenize(q);
  const osisQuery = Array.from(new Set(extractScriptures(q).map(r => r.osis)));

  const hits: Array<{ score: number; hit: RevSearchHit }> = [];

  // Index sermons
  const sermonsDir = path.join(process.cwd(), 'content/sermons');
  let sermonFiles: string[] = [];
  try { sermonFiles = (await fs.readdir(sermonsDir)).filter(f => f.endsWith('.json')); } catch {}
  for (const f of sermonFiles) {
    try {
      const raw = JSON.parse(await fs.readFile(path.join(sermonsDir, f), 'utf-8'));
      const title: string = raw.title || '';
      const body: string = (raw.summary || '') + ' ' + (raw.transcript || '');
      const docOsis = sermonLevelOsis(raw);
      const s = scoreDoc(tokens, { title, body, osis: docOsis }, osisQuery);
      if (s > 0) {
        hits.push({ score: s, hit: { kind: 'sermon', id: raw.id || f.replace(/\.json$/, ''), slug: raw.slug, title: raw.title, date: raw.date, speaker: raw.preacherId, scriptures: docOsis } });
      }
    } catch {}
  }

  // Index notes
  const notesDir = path.join(process.cwd(), 'content/sermon-notes');
  let noteFiles: string[] = [];
  try { noteFiles = (await fs.readdir(notesDir)).filter(f => f.endsWith('.mdx')); } catch {}
  for (const f of noteFiles) {
    try {
      const full = path.join(notesDir, f);
      const file = await fs.readFile(full, 'utf-8');
      const parsed = matter(file);
      const front = parsed.data as any;
      const info = stripMdx(parsed.content || '');
      const docOsis: string[] = Array.isArray(front?.scriptures) ? front.scriptures : [];
      const s = scoreDoc(tokens, { title: front?.title, headings: info.headings, body: info.text, osis: docOsis }, osisQuery);
      if (s > 0) {
        hits.push({ score: s, hit: { kind: 'note', path: `content/sermon-notes/${f}`, title: front?.title || f.replace(/\.mdx$/, ''), sermonId: front?.sermonId, scriptureRefs: docOsis } });
      }
    } catch {}
  }

  const sorted = hits.sort((a,b) => b.score - a.score).slice(0, limit).map(x => x.hit);
  return { hits: sorted, tookMs: Date.now() - start };
}
