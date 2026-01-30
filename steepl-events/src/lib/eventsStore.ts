import { listEvents, type PayloadEvent } from '@/services/payloadContent';

let cachedEvents: PayloadEvent[] | null = null;
let cachedAt = 0;
const CACHE_TTL = 60_000; // 1 minute

export async function getEvents(): Promise<PayloadEvent[]> {
  const now = Date.now();
  if (cachedEvents && now - cachedAt < CACHE_TTL) {
    return cachedEvents;
  }
  const events = await listEvents({ limit: 24 });
  cachedEvents = events;
  cachedAt = now;
  return events;
}
