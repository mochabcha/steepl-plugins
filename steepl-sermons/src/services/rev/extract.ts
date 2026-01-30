import { RevScriptureRef } from '@/domain/rev';
import { extractPointChunks } from './points';
import { isOpenAiConfigured, requestRevMetadataFromOpenAi } from './llm';
import { distinctOsis, normalizeTranscript } from './ingest';

type Chunk = ReturnType<typeof extractPointChunks>[number];

export interface RevMetadataShape {
  title: string;
  summary: string;
  scriptures: RevScriptureRef[];
  tags: string[];
  mainPoints: Array<{ title: string; summary: string }>;
}

export interface RevMetadataParams {
  transcript: string;
  defaultTitle?: string;
  minister?: string;
  tone?: string;
}

const FALLBACK_TONE = 'direct, authoritative, encouraging, concerned, fatherly and generous';

export async function deriveMetadataFromTranscript({ transcript, defaultTitle, minister, tone }: RevMetadataParams): Promise<RevMetadataShape> {
  const norm = normalizeTranscript(transcript || '');
  if (!norm) throw new Error('Transcript is empty');
  const chunks = extractPointChunks(norm, []);
  const fallback = buildFallbackMetadata(chunks, defaultTitle);

  if (!isOpenAiConfigured()) {
    return fallback;
  }

  try {
    const response = await requestRevMetadataFromOpenAi({
      transcript: norm,
      minister,
      desiredTitle: defaultTitle,
      chunkHints: chunks.map(ch => ({
        index: ch.index,
        title: ch.title,
        summary: summarizeText(ch.text),
      })),
      tone: tone || FALLBACK_TONE,
    });
    return {
      title: response.title?.trim() || fallback.title,
      summary: response.summary?.trim() || fallback.summary,
      scriptures: normalizeScripturesList(response.scriptures, fallback.scriptures),
      tags: Array.isArray(response.tags) ? response.tags.filter(Boolean) : fallback.tags,
      mainPoints: normalizePoints(response.points, fallback.mainPoints),
    };
  } catch (err) {
    console.warn('[REV] Metadata extraction failed; using fallback', err);
    return fallback;
  }
}

function buildFallbackMetadata(chunks: Chunk[], defaultTitle?: string): RevMetadataShape {
  const scriptures = distinctOsis(
    chunks.flatMap(ch => ch.scriptures || []).filter(Boolean)
  );
  const points = chunks.map(ch => ({
    title: ch.title,
    summary: summarizeText(ch.text),
  }));
  const summary = points.map(p => p.summary).slice(0, 2).join(' ');
  return {
    title: defaultTitle || (chunks[0]?.title ?? 'Untitled Sermon'),
    summary,
    scriptures,
    tags: [],
    mainPoints: points,
  };
}

function summarizeText(text: string, sentenceCount = 2): string {
  return text
    .split(/(?<=[.!?])\s+/)
    .map(s => s.trim())
    .filter(Boolean)
    .slice(0, sentenceCount)
    .join(' ')
    .slice(0, 600);
}

function normalizeScripturesList(raw: any, fallback: RevScriptureRef[]): RevScriptureRef[] {
  if (!raw || !Array.isArray(raw)) return fallback;
  const refs = raw
    .map((s: any) => (typeof s === 'string' ? s.trim() : ''))
    .filter(Boolean)
    .map(osis => ({ osis }));
  if (!refs.length) return fallback;
  return distinctOsis(refs);
}

function normalizePoints(raw: any, fallback: Array<{ title: string; summary: string }>) {
  if (!Array.isArray(raw)) return fallback;
  const pts = raw
    .map((p: any) => ({
      title: typeof p?.title === 'string' ? p.title.trim() : undefined,
      summary: typeof p?.summary === 'string' ? p.summary.trim() : undefined,
    }))
    .filter(p => p.title && p.summary) as Array<{ title: string; summary: string }>;
  return pts.length ? pts : fallback;
}
