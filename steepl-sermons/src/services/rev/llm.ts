import { RevScriptureRef } from '@/domain/rev';

export type LlmPointDraft = {
  title?: string;
  summary?: string;
  encouragement?: string;
  practice?: string;
  scriptures?: string[];
};

export interface RevLlmParams {
  sermonTitle: string;
  transcript: string;
  chunkHints: Array<{
    index: number;
    title: string;
    summary: string;
    scriptures: RevScriptureRef[];
  }>;
  desiredPoints: number;
  tone?: string;
}

export interface RevMetadataDraft {
  title?: string;
  summary?: string;
  scriptures?: string[];
  tags?: string[];
  points?: Array<{ title: string; summary: string }>;
}

interface RevMetadataLlmParams {
  transcript: string;
  desiredTitle?: string;
  minister?: string;
  chunkHints: Array<{ index: number; title: string; summary: string }>;
  tone?: string;
}

const DEFAULT_MODEL = process.env.REV_OPENAI_MODEL || 'gpt-4o-mini';
const OPENAI_API_KEY = process.env.NEXT_PUBLIC_OPENAI_API_KEY || process.env.OPENAI_API_KEY;
const OPENAI_PROJECT = process.env.NEXT_PUBLIC_OPENAI_PROJECT_ID || process.env.OPENAI_PROJECT_ID;
const OPENAI_BASE_URL = process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1/responses';

export function isOpenAiConfigured(): boolean {
  return Boolean(OPENAI_API_KEY);
}

function buildHintsText(hints: Array<{ index: number; title: string; summary: string; scriptures?: RevScriptureRef[] }>): string {
  return hints
    .map((hint) => {
      const scriptureList = hint.scriptures?.map((s) => s.osis).filter(Boolean).join(', ') || 'n/a';
      return `Point ${hint.index}:\n- Title hint: ${hint.title}\n- Scripture focus: ${scriptureList}\n- Summary: ${hint.summary}`;
    })
    .join('\n\n');
}

async function postJsonToOpenAi(body: any): Promise<Record<string, any>> {
  if (!OPENAI_API_KEY) {
    throw new Error('OpenAI API key is not configured');
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${OPENAI_API_KEY}`,
  };
  if (OPENAI_PROJECT) {
    headers['OpenAI-Project'] = OPENAI_PROJECT;
  }

  const res = await fetch(OPENAI_BASE_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`OpenAI request failed: ${res.status} ${res.statusText} ${errText}`);
  }
  const data: any = await res.json();
  const payload = extractJsonPayload(data);
  if (!payload) {
    throw new Error('OpenAI response missing JSON payload');
  }
  return payload as Record<string, any>;
}

export async function requestRevPointsFromOpenAi(params: RevLlmParams): Promise<LlmPointDraft[]> {
  const tone = params.tone || 'direct, authoritative, encouraging, and fatherly with a generous, caring posture';
  const hintsText = buildHintsText(params.chunkHints);

  const userPrompt = [
    `Desired tone: ${tone}`,
    `Planning hints based on transcript structure:\n${hintsText}`,
    `Full sermon transcript:\n${params.transcript}`,
  ].filter(Boolean).join('\n\n');

  const body = {
    model: DEFAULT_MODEL,
    input: [
      {
        role: 'system',
        content:
          'You are an experienced pastor writing devotional follow-up notes from a sermon. ' +
          'Write for congregants who heard the sermon. Craft confident, warm guidance that is direct, authoritative, encouraging, concerned, and fatherly. ' +
          'Use the provided transcript and point hints to produce JSON output. Each point needs a clear title, a 1-2 sentence summary, a short pastoral encouragement (2-3 sentences), and one actionable practice step in imperative voice. ' +
          'Where Scripture references are supplied, echo them in the scriptures array using the provided OSIS format. Do not invent references.',
      },
      {
        role: 'user',
        content: userPrompt,
      },
    ],
    text: {
      format: {
        type: 'json_schema',
        name: 'rev_points',
        schema: {
          type: 'object',
          required: ['points'],
          properties: {
            points: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  title: { type: 'string' },
                  summary: { type: 'string' },
                  encouragement: { type: 'string' },
                  practice: { type: 'string' },
                  scriptures: { type: 'array', items: { type: 'string' } },
                },
                required: ['title', 'summary', 'encouragement', 'practice'],
              },
            },
          },
          additionalProperties: false,
        },
      },
    },
    temperature: 0.6,
  };

  const payload = await postJsonToOpenAi(body);
  return payload.points as LlmPointDraft[];
}

export async function requestRevMetadataFromOpenAi(params: RevMetadataLlmParams): Promise<RevMetadataDraft> {
  const tone = params.tone || 'direct, authoritative, encouraging, concerned, fatherly and generous';
  const hints = buildHintsText(
    params.chunkHints.map((h) => ({ ...h, scriptures: [] }))
  );

  const userPrompt = [
    params.desiredTitle ? `Existing title (if any): ${params.desiredTitle}` : null,
    params.minister ? `Minister: ${params.minister}` : null,
    `Desired tone: ${tone}`,
    `Planning hints based on transcript structure:\n${hints}`,
    `Full sermon transcript:\n${params.transcript}`,
  ].filter(Boolean).join('\n\n');

  const body = {
    model: DEFAULT_MODEL,
    input: [
      {
        role: 'system',
        content:
          'You are a pastoral editor who reads sermon transcripts and prepares metadata for the church archives. ' +
          'Derive a compelling sermon title, a 2-3 sentence summary, relevant scripture references in OSIS format, ' +
          'concise topical tags, and a short list of the primary sermon points (title + summary). ' +
          'Use a tone that is direct, authoritative, encouraging, concerned, and fatherly.',
      },
      {
        role: 'user',
        content: userPrompt,
      },
    ],
    text: {
      format: {
        type: 'json_schema',
        name: 'rev_metadata',
        schema: {
          type: 'object',
          properties: {
            title: { type: 'string' },
            summary: { type: 'string' },
            scriptures: { type: 'array', items: { type: 'string' } },
            tags: { type: 'array', items: { type: 'string' } },
            points: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  title: { type: 'string' },
                  summary: { type: 'string' },
                },
                required: ['title', 'summary'],
                additionalProperties: false,
              },
            },
          },
          required: ['title', 'summary', 'scriptures', 'tags', 'points'],
          additionalProperties: false,
        },
      },
    },
    temperature: 0.4,
  };

  const payload = await postJsonToOpenAi(body);
  return {
    title: payload.title,
    summary: payload.summary,
    scriptures: Array.isArray(payload.scriptures) ? payload.scriptures : undefined,
    tags: Array.isArray(payload.tags) ? payload.tags : undefined,
    points: Array.isArray(payload.points) ? payload.points.map((p: any) => ({ title: p.title, summary: p.summary })) : undefined,
  };
}

function extractJsonPayload(data: any): Record<string, any> | null {
  if (!data) return null;
  if (typeof data.output_text === 'string' && data.output_text.trim()) {
    return safeParseJson(data.output_text.trim());
  }
  if (Array.isArray(data.output)) {
    for (const item of data.output) {
      if (Array.isArray(item?.content)) {
        for (const part of item.content) {
          if (typeof part?.text === 'string' && part.text.trim()) {
            const parsed = safeParseJson(part.text.trim());
            if (parsed) return parsed;
          }
        }
      }
    }
  }
  if (Array.isArray(data.choices)) {
    for (const choice of data.choices) {
      const text = choice?.message?.content;
      if (typeof text === 'string' && text.trim()) {
        const parsed = safeParseJson(text.trim());
        if (parsed) return parsed;
      }
    }
  }
  return null;
}

function safeParseJson(text: string): Record<string, any> | null {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
