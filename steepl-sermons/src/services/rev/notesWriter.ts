import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { RevPoint } from '@/domain/rev';

export type NoteWriteParams = {
  sermonId: string;
  sermonSlug: string;
  sermonTitle: string;
  sermonDate: string; // ISO
  transcriptHash: string;
  points: RevPoint[]; // ordered
};

function toDateOnly(iso: string): string {
  try { return new Date(iso).toISOString().slice(0, 10); } catch { return iso?.slice(0,10) || ''; }
}

function sanitizeOsis(o: string): string {
  return o.replace(/\s+/g, '').replace(/\u2013/g, '-');
}

function frontmatterForPoint(p: RevPoint, sermon: { id: string; slug: string; title: string; date: string; transcriptHash: string }, index: number) {
  const title = `${p.title}: ${sermon.title}`;
  const scripts = (p.scriptures || []).map(s => sanitizeOsis(s.osis));
  return {
    title,
    sermonId: sermon.id,
    sermonSlug: sermon.slug,
    pointIndex: index,
    date: toDateOnly(sermon.date),
    scriptures: scripts,
    tags: ['devotional', 'rev', 'notes'],
    transcriptHash: sermon.transcriptHash,
  } as Record<string, any>;
}

function mdxBody(p: RevPoint): string {
  const lines: string[] = [];
  lines.push('## Scripture');
  for (const r of p.scriptures || []) {
    // Provide a human-friendly rendering by converting OSIS dots to spaces
    const nice = r.text || r.osis.replace(/\./g, ' ');
    lines.push(`- ${nice} (ESV)`);
  }
  lines.push('\n## Encouragement');
  lines.push(p.encouragement);
  lines.push('\n## Practice');
  lines.push(`- ${p.practice}`);
  return lines.join('\n');
}

export async function writeNotes(params: NoteWriteParams): Promise<{ created: { path: string; pointIndex: number }[] }>{
  const outDir = path.join(process.cwd(), 'content/sermon-notes');
  await fs.mkdir(outDir, { recursive: true });
  const created: { path: string; pointIndex: number }[] = [];
  for (let i = 0; i < Math.min(params.points.length, 3); i++) {
    const idx = i + 1;
    const slug = `${params.sermonSlug}-p${idx}`;
    const file = path.join(outDir, `${slug}.mdx`);
    const fm = frontmatterForPoint(params.points[i], {
      id: params.sermonId,
      slug: params.sermonSlug,
      title: params.sermonTitle,
      date: params.sermonDate,
      transcriptHash: params.transcriptHash,
    }, idx);
    const body = mdxBody(params.points[i]);
    const payload = matter.stringify(body, fm);
    // Idempotency: skip overwrite if file exists and transcriptHash unchanged
    let shouldWrite = true;
    try {
      const existing = await fs.readFile(file, 'utf-8');
      const parsed = matter(existing);
      const prev = (parsed.data as any)?.transcriptHash;
      if (prev && prev === params.transcriptHash) shouldWrite = false;
    } catch {/* no file */}
    if (shouldWrite) {
      await fs.writeFile(file, payload, 'utf-8');
      created.push({ path: `content/sermon-notes/${slug}.mdx`, pointIndex: idx });
    }
  }
  return { created };
}
