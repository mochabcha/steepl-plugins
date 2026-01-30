import { RevPoint, RevScriptureRef } from '@/domain/rev';
import { isOpenAiConfigured, requestRevPointsFromOpenAi } from './llm';

type Chunk = { index: number; title: string; text: string; scriptures: RevScriptureRef[] };

function sentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+/)
    .map(s => s.trim())
    .filter(Boolean);
}

export async function buildRevPoints({
  sermonTitle,
  transcript,
  chunks,
  tone,
}: {
  sermonTitle: string;
  transcript: string;
  chunks: Chunk[];
  tone?: string;
}): Promise<RevPoint[]> {
  const fallback = buildPointsHeuristically(chunks);
  if (!chunks.length) return fallback;

  if (isOpenAiConfigured()) {
    try {
      const hints = chunks.map((ch) => ({
        index: ch.index,
        title: ch.title,
        summary: fallback[ch.index - 1]?.summary || sentences(ch.text).slice(0, 2).join(' '),
        scriptures: ch.scriptures,
      }));
      const llmDrafts = await requestRevPointsFromOpenAi({
        sermonTitle,
        transcript,
        chunkHints: hints,
        desiredPoints: chunks.length,
        tone,
      });
      if (llmDrafts?.length) {
        return mergeDraftsWithFallback(llmDrafts, chunks, fallback);
      }
    } catch (err) {
      console.warn('[REV] OpenAI generation failed, falling back to heuristics', err);
    }
  }

  return fallback;
}

function mergeDraftsWithFallback(drafts: any[], chunks: Chunk[], fallback: RevPoint[]): RevPoint[] {
  const results: RevPoint[] = [];
  for (let i = 0; i < chunks.length; i++) {
    const draft = drafts[i];
    const base = fallback[i] || fallback[0];
    const chunk = chunks[i];
    const scriptures = normalizeScriptures(draft?.scriptures, chunk?.scriptures);
    results.push({
      title: draft?.title?.trim() || chunk?.title || base?.title,
      summary: draft?.summary?.trim() || base?.summary,
      encouragement: draft?.encouragement?.trim() || base?.encouragement,
      practice: draft?.practice?.trim() || base?.practice,
      scriptures,
    });
  }
  return results;
}

function normalizeScriptures(raw: any, fallback: RevScriptureRef[] = []): RevScriptureRef[] {
  if (!raw) return fallback;
  if (Array.isArray(raw)) {
    const dedup = new Set<string>();
    const refs: RevScriptureRef[] = [];
    for (const item of raw) {
      if (typeof item === 'string') {
        const key = item.trim();
        if (key && !dedup.has(key)) {
          dedup.add(key);
          refs.push({ osis: key });
        }
      }
    }
    if (refs.length) return refs;
  }
  return fallback;
}

export function buildPointsHeuristically(chunks: Chunk[]): RevPoint[] {
  return chunks.map((ch) => {
    const ss = sentences(ch.text);
    const summary = ss.slice(0, 2).join(' ');
    const encouraging = ss.filter(s => /(God|Christ|hope|trust|peace|love|grace|with you|we can|we will)/i.test(s));
    const encouragement = (encouraging.length ? encouraging.slice(0, 4) : ss.slice(0, 3)).join(' ') || summary || ch.title;
    const practice = derivePractice(ch.title, ch.text, ch.scriptures);
    return {
      title: ch.title,
      summary,
      scriptures: ch.scriptures,
      encouragement,
      practice,
    } satisfies RevPoint;
  });
}

function derivePractice(title: string, text: string, scriptures: RevScriptureRef[]): string {
  // Look for common spiritual verbs
  const lower = text.toLowerCase();
  const verb =
    /(pray(\b|ing|ed)?)/.test(lower) ? 'pray' :
    /(seek(\b|ing|ed)?)/.test(lower) ? 'seek' :
    /(serve(\b|ing|ed)?)/.test(lower) ? 'serve' :
    /(forgive(\b|ing|ed)?)/.test(lower) ? 'forgive' :
    /(give(\b|ing|n)?)/.test(lower) ? 'give' :
    /(read(\b|ing|s)?)/.test(lower) ? 'read' :
    undefined;
  const firstRef = scriptures[0]?.osis?.replace(/\./g, ' ') || '';
  if (verb) return `This week, ${verb} in light of "${title}" and reflect on ${firstRef}.`;
  return `This week, set aside 5 minutes to reflect on "${title}" and read ${firstRef}.`;
}
