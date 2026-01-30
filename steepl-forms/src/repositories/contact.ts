import { ContactRepository } from "@/repositories/interfaces";
import { memoryDb } from "@/repositories/memory/db";
import { ContactMessage } from "@/domain/contact";

export function createContactRepository(): ContactRepository {
  const db = memoryDb();
  return {
    async list() { return db.contacts; },
    async getById(id: string) { return db.contacts.find(x => x.id === id) || null; },
    async create(item: ContactMessage) { db.contacts.push(item); return item; },
    async update(id: string, update: Partial<ContactMessage>) {
      const idx = db.contacts.findIndex(x => x.id === id);
      if (idx === -1) return null;
      db.contacts[idx] = { ...db.contacts[idx], ...update } as any;
      return db.contacts[idx] as any;
    },
    async delete(id: string) {
      const before = db.contacts.length;
      db.contacts = db.contacts.filter(x => x.id !== id) as any;
      return db.contacts.length < before;
    },
  } as ContactRepository;
}

