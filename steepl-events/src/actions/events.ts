"use server";
import { getCurrentMember } from "@/services/authService";
import { eventSignupSchema } from "@/lib/validation";
import { signupForEvent } from "@/services/eventsService";

export async function signupEvent(input: { eventId: string }) {
  const parsed = eventSignupSchema.safeParse(input);
  if (!parsed.success) return { ok: false as const, error: 'Invalid input' };
  const member = await getCurrentMember();
  if (!member) return { ok: false as const, error: 'Not authenticated' };
  const res = await signupForEvent(parsed.data.eventId, member);
  if ('redirect' in res) return { redirect: res.redirect } as const;
  return { ok: true as const };
}

