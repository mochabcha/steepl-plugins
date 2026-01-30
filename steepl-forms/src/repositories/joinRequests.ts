import { JoinRequestsRepository } from "@/repositories/interfaces";
import { memoryDb } from "@/repositories/memory/db";
import { JoinRequest } from "@/domain/contact";

export function createJoinRequestsRepository(): JoinRequestsRepository {
  const db = memoryDb();
  return {
    async list() { return db.joinRequests; },
    async getById(id: string) { return db.joinRequests.find(x => x.id === id) || null; },
    async create(item: JoinRequest) {
      db.joinRequests.push({ ...item });
      return item;
    },
    async update(id: string, update: Partial<JoinRequest>) {
      const idx = db.joinRequests.findIndex(x => x.id === id);
      if (idx === -1) return null;
      db.joinRequests[idx] = { ...db.joinRequests[idx], ...update };
      return db.joinRequests[idx];
    },
    async delete(id: string) {
      const before = db.joinRequests.length;
      db.joinRequests = db.joinRequests.filter(x => x.id !== id) as any;
      return db.joinRequests.length < before;
    },
    async forMinistry(ministryId: string) { return db.joinRequests.filter(x => x.ministryId === ministryId); },
    async forMember(memberId: string) { return db.joinRequests.filter(x => x.memberId === memberId); },
  } as JoinRequestsRepository;
}

