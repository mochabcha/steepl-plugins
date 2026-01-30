import { getRepositories } from "@/repositories/factory";
import { Member } from "@/domain/member";

export async function getUpcomingEvents(limit = 6) {
  const { events } = getRepositories();
  return events.upcoming(limit);
}

export async function signupForEvent(eventId: string, member: Member) {
  const { events } = getRepositories();
  const ev = await events.getById(eventId);
  if (!ev) throw new Error("Event not found");
  if (ev.externalSignupUrl) return { redirect: ev.externalSignupUrl } as const;
  if (ev.capacity && ev.signups.length >= ev.capacity) throw new Error("Event full");
  await events.addSignup(eventId, member.id);
  return { success: true } as const;
}

export async function canViewEventRoster(member: Member | null, ministryId?: string) {
  if (!member || !ministryId) return false;
  const { ministries } = getRepositories();
  const min = await ministries.getById(ministryId);
  if (!min) return false;
  return min.leaderId === member.id || min.teamIds.includes(member.id) || member.roles.includes('admin');
}

