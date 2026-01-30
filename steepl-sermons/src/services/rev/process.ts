import { RevProcessResult, RevScriptureRef } from '@/domain/rev';
import { loadSermonById, normalizeTranscript, sha1, sermonLevelScripturesToOsis, distinctOsis } from './ingest';
import fs from 'node:fs/promises';
import path from 'node:path';
import { extractPointChunks } from './points';
import { buildRevPoints } from './generate';
import { writeNotes } from './notesWriter';
import { upsertSermonFromTranscript } from './sermonBuilder';

export async function processSermon(sermonId: string): Promise<RevProcessResult> {
  const sermon = await loadSermonById(sermonId);
  if (!sermon) throw new Error('Sermon not found');
  if (!sermon.transcript?.trim()) throw new Error('Transcript is empty');

  await upsertSermonFromTranscript({
    sermonId: sermon.id,
    transcript: sermon.transcript,
    preacherId: sermon.preacherId || sermon.raw?.preacherId || 'unknown',
    videoUrl: sermon.raw?.videoUrl,
    ministryId: sermon.raw?.ministryId,
    series: sermon.raw?.series,
    audioUrl: sermon.raw?.audioUrl,
    date: sermon.raw?.date,
    defaultTitle: sermon.title,
    notesSlug: sermon.raw?.notesSlug,
    tags: sermon.raw?.tags,
  });

  const refreshed = await loadSermonById(sermon.id);
  const active = refreshed ?? sermon;

  const transcriptNorm = normalizeTranscript(active.transcript || '');
  if (!transcriptNorm) throw new Error('Transcript is empty');
  const transcriptHash = sha1(transcriptNorm);
  const fbScriptures: RevScriptureRef[] = sermonLevelScripturesToOsis(active);
  const chunks = extractPointChunks(transcriptNorm, fbScriptures);
  const points = await buildRevPoints({
    sermonTitle: active.title,
    transcript: transcriptNorm,
    chunks,
    tone: 'direct, authoritative, encouraging, concerned, fatherly and generous',
  });
  const writerRes = await writeNotes({
    sermonId: active.id,
    sermonSlug: active.slug,
    sermonTitle: active.title,
    sermonDate: active.date,
    transcriptHash,
    points,
  });
  const allScriptures = distinctOsis(points.flatMap(p => p.scriptures || []));

  // Persist transcriptHash and scriptures back to sermon JSON for idempotency/visibility in Tina
  try {
    const file = path.join(process.cwd(), 'content/sermons', `${sermon.id}.json`);
    const raw = JSON.parse(await fs.readFile(file, 'utf-8'));
    const next = { ...raw, transcriptHash, scriptures: allScriptures.map(r => r.osis) };
    await fs.writeFile(file, JSON.stringify(next, null, 2) + '\n', 'utf-8');
  } catch {}
  return {
    sermonId: sermon.id,
    createdNotes: writerRes.created,
    scriptures: allScriptures,
  };
}
