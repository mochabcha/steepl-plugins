import { RevScriptureRef } from '@/domain/rev';
import { extractScriptures } from './scriptures';

export type PointChunk = {
  index: number;
  title: string;
  text: string;
  scriptures: RevScriptureRef[];
};

// Split transcript into paragraphs by blank lines
function splitParagraphs(text: string): string[] {
  return text
    .split(/\n{2,}/)
    .map(p => p.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
}

function scoreParagraph(p: string): number {
  let score = 0;
  if (/^(Point|Main|First|Second|Third)\b/i.test(p)) score += 2;
  if (p.length <= 120 && /:\s*[^:]+$/.test(p)) score += 1.5;
  if (/(we learn|this means|therefore|so then|let us)/i.test(p)) score += 0.5;
  return score;
}

export function extractPointChunks(transcript: string, fallbackScriptures: RevScriptureRef[]): PointChunk[] {
  const paras = splitParagraphs(transcript);
  const scored = paras.map((p, i) => ({ i, p, s: scoreParagraph(p) })).filter(x => x.s > 0);
  // Ensure min distance >= 3 apart
  const anchors: number[] = [];
  for (const cand of scored.sort((a,b) => b.s - a.s)) {
    if (anchors.every(idx => Math.abs(idx - cand.i) >= 3)) anchors.push(cand.i);
    if (anchors.length >= 3) break;
  }
  if (anchors.length === 0 && paras.length > 0) anchors.push(Math.floor(paras.length / 2));
  // Build chunks
  const chunks: PointChunk[] = anchors.sort((a,b) => a - b).slice(0,3).map((i, j) => {
    const start = Math.max(0, i - 2);
    const end = Math.min(paras.length, i + 3);
    const text = paras.slice(start, end).join('\n\n');
    const firstSentence = (text.split(/[.!?]\s+/)[0] || '').trim();
    const title = firstSentence.length > 10 ? firstSentence : `Point ${j + 1}`;
    const scriptures = extractScriptures(text);
    return { index: j + 1, title, text, scriptures: scriptures.length ? scriptures : fallbackScriptures };
  });
  return chunks;
}
