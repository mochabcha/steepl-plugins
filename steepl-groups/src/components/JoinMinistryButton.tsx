"use client";
import { useTransition } from "react";
import { Button } from "@chakra-ui/react";
import { useToaster } from "@/components/ui/Toaster";

type JoinInput = { ministryId: string; note?: string };

type JoinResult = { ok: true } | { ok: false; error?: string };

async function defaultSubmitJoin(input: JoinInput): Promise<JoinResult> {
  if (typeof window !== "undefined" && (window as any).STORYBOOK_ENV) {
    // Storybook: bypass server actions
    return { ok: true };
  }

  const mod = await import('@/server-actions/join');
  return mod.submitJoin(input);
}

interface JoinMinistryButtonProps {
  ministryId: string;
  onSubmit?: (input: JoinInput) => Promise<JoinResult>;
}

export default function JoinMinistryButton({ ministryId, onSubmit }: JoinMinistryButtonProps) {
  const [isPending, start] = useTransition();
  const toast = useToaster();
  const submit = onSubmit ?? defaultSubmitJoin;

  return (
    <Button onClick={() => start(async () => {
      const res = await submit({ ministryId });
      if (res?.ok) toast({ status: 'success', title: 'Join request sent' });
      else toast({ status: 'error', title: res?.error || 'Failed to send join request' });
    })} loading={isPending}>
      Join Ministry
    </Button>
  );
}
