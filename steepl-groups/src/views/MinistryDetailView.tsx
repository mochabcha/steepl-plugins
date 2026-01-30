/**
 * MinistryDetailView
 * 
 * View for ministry detail pages
 * Uses: CommunityDetailTemplate (Template layer)
 * 
 * Atomic Design Level: Page/View (uses Templates)
 */

"use client";

import { useState } from "react";
import { Tag, Box, Text, Heading, Container } from "@chakra-ui/react";
import JoinMinistryButton from "@/components/molecules/cards/JoinMinistryButton";
import { CommunityDetailTemplate } from "@/components/templates";
import type { PayloadEvent, PayloadMinistry } from "@/services/payloadContent";
import { formatDate } from "@/lib/date";
import { getImageUrl } from "@/lib/getImageUrl";

type LeaderInfo = {
  id: string;
  name: string;
} | null;

interface MinistryDetailProps {
  ministry: PayloadMinistry;
  leader: LeaderInfo;
  teamCount: number;
  upcoming: PayloadEvent[];
  isAuthed: boolean;
  currentUserId?: string;
}

export default function MinistryDetailView({ ministry, leader, teamCount, upcoming, isAuthed, currentUserId }: MinistryDetailProps) {
  const [feedKey, setFeedKey] = useState(0);
  
  const handleUpdateSuccess = () => {
    // Trigger feed refresh by changing key
    setFeedKey(prev => prev + 1);
  };

  // Get avatar and cover image URLs
  const avatarUrl = ministry.heroMedia ? getImageUrl(ministry.heroMedia, 'ministry', ministry.id) : undefined;
  const coverUrl = ministry.heroMedia ? getImageUrl(ministry.heroMedia, 'ministry', `${ministry.id}-cover`) : undefined;

  // Prepare about items
  const aboutItems = [
    { label: 'Description', value: ministry.description && typeof ministry.description === 'string' ? ministry.description : 'No description available' },
    ...(leader ? [{ label: 'Leader', value: leader.name }] : []),
    { label: 'Team Members', value: teamCount.toString() },
  ];

  // Prepare upcoming events for sidebar
  const eventSignups = upcoming.map((ev) => ({
    id: ev.id,
    title: ev.title,
    slug: ev.slug,
    date: ev.start || ev.end,
  }));

  // Prepare header children (action buttons)
  const headerChildren = isAuthed ? (
    <JoinMinistryButton ministryId={ministry.id} />
  ) : null;

  const subtitle = ministry.description && typeof ministry.description === 'string' 
    ? ministry.description.length > 100 
      ? ministry.description.substring(0, 100) + '...'
      : ministry.description
    : 'Your community space';

  return (
    <CommunityDetailTemplate
      id={ministry.id}
      name={ministry.name}
      subtitle={subtitle}
      avatarUrl={avatarUrl}
      coverUrl={coverUrl}
      headerChildren={headerChildren}
      aboutItems={aboutItems}
      photosContext={{ ministryId: ministry.id }}
      eventSignups={eventSignups}
      currentUserId={currentUserId}
      communityContext={{ ministryId: ministry.id }}
      showUpdateComposer={isAuthed}
      updateComposerContext={{ profileId: ministry.id, ministryId: ministry.id }}
      feedQueryOptions={{
        where: { ministryId: ministry.id },
        orderBy: 'createdAt',
        order: 'desc',
        limit: 10,
      }}
      feedEmptyMessage="No updates yet. Be the first to share!"
    />
  );
}
