'use client';

import type { PayloadMedia } from '@/services/payloadContent';
import { EventsListCard, type EventsListCardItem, type EventsListCardProps } from './EventsListCard';

export interface EventSignup {
  id: string;
  title: string;
  slug?: string;
  date?: string | Date;
  image?: PayloadMedia | { publicId?: string; url?: string; alt?: string; width?: number; height?: number } | null;
  excerpt?: string | null;
}

export interface EventSignupsCardProps {
  signups: EventSignup[];
  emptyMessage?: string;
  headingLevel?: EventsListCardProps['headingLevel'];
  cardVariant?: EventsListCardProps['cardVariant'];
}

export function EventSignupsCard({
  signups,
  emptyMessage = 'No upcoming signups yet.',
  headingLevel,
  cardVariant,
}: EventSignupsCardProps) {
  const events: EventsListCardItem[] = signups.map((signup) => ({
    id: signup.id,
    title: signup.title,
    slug: signup.slug,
    date: signup.date,
    image: signup.image,
    excerpt: signup.excerpt,
  }));

  return (
    <EventsListCard
      title="Event Signups"
      description="Stay ready for what you have coming up next."
      events={events}
      emptyMessage={emptyMessage}
      headingLevel={headingLevel ?? 'quaternary'}
      cardVariant={cardVariant ?? 'embedded'}
    />
  );
}
