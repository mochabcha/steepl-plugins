import { MinistriesRepository } from "@/repositories/interfaces";
import { memoryDb } from "@/repositories/memory/db";
import { Ministry } from "@/domain/ministry";

export function createMinistriesRepository(): MinistriesRepository {
  const db = memoryDb();
  return {
    async list() { return db.ministries; },
    async getById(id: string) { return db.ministries.find(x => x.id === id) || null; },
    async getBySlug(slug: string) { return db.ministries.find(x => x.slug === slug) || null; },
    async create(item: Ministry) { db.ministries.push(item); return item; },
    async update(id: string, update: Partial<Ministry>) {
      const idx = db.ministries.findIndex(x => x.id === id);
      if (idx === -1) return null;
      db.ministries[idx] = { ...db.ministries[idx], ...update, updatedAt: new Date().toISOString() };
      return db.ministries[idx];
    },
    async delete(id: string) {
      const before = db.ministries.length;
      db.ministries = db.ministries.filter(x => x.id !== id) as any;
      return db.ministries.length < before;
    },
  } as MinistriesRepository;
}

