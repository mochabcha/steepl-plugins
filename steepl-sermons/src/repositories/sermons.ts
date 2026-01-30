import { SermonsRepository } from "@/repositories/interfaces";
import { memoryDb } from "@/repositories/memory/db";
import { Sermon } from "@/domain/sermon";

export function createSermonsRepository(): SermonsRepository {
  const db = memoryDb();
  function sorted(): Sermon[] {
    return [...db.sermons].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }
  return {
    async list() { return db.sermons; },
    async getById(id: string) { return db.sermons.find(x => x.id === id) || null; },
    async getBySlug(slug: string) { return db.sermons.find(x => x.slug === slug) || null; },
    async latest() { return sorted()[0] || null; },
    async filter(params) {
      let s = db.sermons;
      if (params.series) s = s.filter(x => x.series === params.series);
      if (params.preacherId) s = s.filter(x => x.preacherId === params.preacherId);
      if (params.ministryId) s = s.filter(x => x.ministryId === params.ministryId);
      if (params.search) s = s.filter(x => x.title.toLowerCase().includes(params.search!.toLowerCase()));
      if (params.from) s = s.filter(x => new Date(x.date) >= new Date(params.from!));
      if (params.to) s = s.filter(x => new Date(x.date) <= new Date(params.to!));
      return s;
    },
    async create(item: Sermon) { db.sermons.push(item); return item; },
    async update(id: string, update: Partial<Sermon>) {
      const idx = db.sermons.findIndex(x => x.id === id);
      if (idx === -1) return null;
      db.sermons[idx] = { ...db.sermons[idx], ...update, updatedAt: new Date().toISOString() };
      return db.sermons[idx];
    },
    async delete(id: string) {
      const before = db.sermons.length;
      db.sermons = db.sermons.filter(x => x.id !== id) as any;
      return db.sermons.length < before;
    },
  } as SermonsRepository;
}

