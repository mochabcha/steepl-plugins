'use client';

import { useEffect, useState } from 'react';
import { ChatFloatingBubble } from '../molecules/community/ChatFloatingBubble/ChatFloatingBubble';

export default function ChatBootstrap() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch('/api/me', { cache: 'no-store' });
        const data = await res.json();
        if (active) setUser(data.user || null);
      } catch {
        if (active) setUser(null);
      }
    })();
    return () => { active = false; };
  }, []);

  return <ChatFloatingBubble currentUser={user ?? undefined} />;
}
