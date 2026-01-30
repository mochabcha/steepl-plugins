"use client";
import { useTransition } from "react";
import { Button, HStack } from "@chakra-ui/react";
import { signupEvent } from "@/server-actions/events";
import { useToaster } from "@/components/ui/Toaster";

export default function EventSignupForm({ eventId }: { eventId: string }) {
  const [isPending, start] = useTransition();
  const toast = useToaster();
  return (
    <HStack>
      <Button loading={isPending} onClick={() => start(async () => {
        const res = await signupEvent({ eventId });
        if (res?.redirect) {
          window.location.href = res.redirect;
        } else if (res?.ok) {
          toast({ status: 'success', title: 'Signed up' });
        } else {
          toast({ status: 'error', title: res?.error || 'Failed to signup' });
        }
      })}>Sign Up</Button>
    </HStack>
  );
}
