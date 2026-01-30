'use client';

import { useEffect, useState } from 'react';
import { CommentsSection } from '../organisms/community/CommentsSection';

type CommentsSectionWrapperProps = {
  contentType: string;
  contentId: string;
  blockId?: string;
  title?: string;
  allowComments?: boolean;
};

export default function CommentsSectionWrapper(props: CommentsSectionWrapperProps) {
  const [currentUser, setCurrentUser] = useState<any | undefined>(undefined);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch('/api/me', { cache: 'no-store' });
        const data = await res.json();
        if (active) setCurrentUser(data.user || undefined);
      } catch {
        if (active) setCurrentUser(undefined);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  return <CommentsSection {...props} currentUser={currentUser} />;
}
