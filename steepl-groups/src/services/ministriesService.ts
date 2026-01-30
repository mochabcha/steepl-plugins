import { getRepositories } from "@/repositories/factory";
import { JoinRequest } from "@/domain/contact";
import { randomUUID } from "crypto";

export async function submitJoinRequest(memberId: string, ministryId: string, note?: string): Promise<JoinRequest> {
  const { joinRequests } = getRepositories();
  const jr: JoinRequest = {
    id: randomUUID(),
    memberId,
    ministryId,
    note,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  return joinRequests.create(jr);
}

export async function approveJoinRequest(reqId: string) {
  const { joinRequests, members } = getRepositories();
  const req = await joinRequests.getById(reqId);
  if (!req) return null;
  req.status = 'approved';
  req.decidedAt = new Date().toISOString();
  await joinRequests.update(reqId, req);
  const m = await members.getById(req.memberId);
  if (m && !m.ministriesJoined.includes(req.ministryId)) {
    m.ministriesJoined.push(req.ministryId);
    await members.update(m.id, { ministriesJoined: m.ministriesJoined });
  }
  return req;
}

