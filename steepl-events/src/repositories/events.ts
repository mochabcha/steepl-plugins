import { EventsRepository } from "@/repositories/interfaces";
import { memoryDb } from "@/repositories/memory/db";
import { Event } from "@/domain/event";

export function createEventsRepository(): EventsRepository {
  const db = memoryDb();
  return {
    async list() { 
      // Return a copy to avoid mutation issues
      return [...db.events]; 
    },
    async getById(id: string) { return db.events.find(x => x.id === id) || null; },
    async getBySlug(slug: string) { return db.events.find(x => x.slug === slug) || null; },
    async upcoming(limit = 6) {
      const now = new Date();
      return [...db.events]
        .filter(x => new Date(x.end) >= now)
        .sort((a,b) => new Date(a.start).getTime() - new Date(b.start).getTime())
        .slice(0, limit);
    },
    async addSignup(eventId: string, memberId: string) {
      const ev = db.events.find(x => x.id === eventId);
      if (!ev) return null;
      if (!ev.signups.includes(memberId)) {
        ev.signups.push(memberId);
        ev.updatedAt = new Date().toISOString();
      }
      return ev;
    },
    async create(item: Event) { 
      db.events.push(item); 
      return item; 
    },
    async update(id: string, update: Partial<Event>) {
      const idx = db.events.findIndex(x => x.id === id);
      if (idx === -1) return null;
      db.events[idx] = { ...db.events[idx], ...update, updatedAt: new Date().toISOString() };
      return db.events[idx];
    },
    async delete(id: string) {
      const before = db.events.length;
      db.events = db.events.filter(x => x.id !== id) as any;
      return db.events.length < before;
    },
    // Add method to get events by member signup
    async getEventsByMember(memberId: string) {
      return [...db.events].filter((ev) => {
        if (!ev.signups || !Array.isArray(ev.signups) || ev.signups.length === 0) {
          return false;
        }
        return ev.signups.includes(memberId);
      });
    },
  } as EventsRepository;
}

