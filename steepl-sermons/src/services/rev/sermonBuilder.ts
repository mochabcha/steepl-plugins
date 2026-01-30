import fs from 'node:fs/promises';
import path from 'node:path';
import { deriveMetadataFromTranscript } from './extract';
import { normalizeTranscript, sha1 } from './ingest';
import { slugify } from '@/lib/slug';

export interface UpsertSermonParams {
  sermonId: string;
  transcript: string;
  preacherId: string;
  videoUrl?: string;
  ministryId?: string;
  series?: string;
  audioUrl?: string;
  date?: string;
  defaultTitle?: string;
  notesSlug?: string;
  tags?: string[];
}

export interface UpsertSermonResult {
  sermonId: string;
  slug: string;
  path: string;
  updatedAt: string;
  metadata: {
    title: string;
    summary: string;
    scriptures: string[];
    tags: string[];
    points: Array<{ title: string; summary: string }>;
  };
}

export async function upsertSermonFromTranscript(params: UpsertSermonParams): Promise<UpsertSermonResult> {
  const filePath = path.join(process.cwd(), 'content/sermons', `${params.sermonId}.json`);
  let existing: Record<string, any> | null = null;
  try {
    const raw = await fs.readFile(filePath, 'utf-8');
    existing = JSON.parse(raw);
  } catch {
    existing = null;
  }

  const transcript = params.transcript;
  if (!transcript?.trim()) {
    throw new Error('Transcript is required');
  }

  const metadata = await deriveMetadataFromTranscript({
    transcript,
    defaultTitle: existing?.title || params.defaultTitle,
    minister: params.preacherId,
  });

  const slug = existing?.slug || slugify(metadata.title);
  const notesSlug = params.notesSlug || existing?.notesSlug || `${slug}-notes`;
  const createdAt = existing?.createdAt || new Date().toISOString();
  const updatedAt = new Date().toISOString();
  const transcriptNorm = normalizeTranscript(transcript);
  const transcriptHash = sha1(transcriptNorm);
  const scriptures = metadata.scriptures.map((s) => s.osis);

  const payload = {
    id: params.sermonId,
    slug,
    title: metadata.title,
    summary: metadata.summary,
    date: params.date || existing?.date || new Date().toISOString(),
    preacherId: params.preacherId,
    ministryId: params.ministryId || existing?.ministryId || '',
    series: params.series || existing?.series || '',
    videoUrl: params.videoUrl ?? existing?.videoUrl ?? '',
    audioUrl: params.audioUrl ?? existing?.audioUrl ?? '',
    scripture: existing?.scripture || undefined,
    scriptures,
    tags: params.tags || existing?.tags || metadata.tags || [],
    derivedPoints: metadata.mainPoints,
    notesSlug,
    attachedBlogSlugs: existing?.attachedBlogSlugs || [],
    transcript,
    transcriptHash,
    createdAt,
    updatedAt,
  };

  await fs.writeFile(filePath, JSON.stringify(payload, null, 2) + '\n', 'utf-8');

  return {
    sermonId: params.sermonId,
    slug,
    path: filePath,
    updatedAt,
    metadata: {
      title: metadata.title,
      summary: metadata.summary,
      scriptures,
      tags: payload.tags,
      points: metadata.mainPoints,
    },
  };
}
