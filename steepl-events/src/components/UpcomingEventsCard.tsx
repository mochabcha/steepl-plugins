'use client';

import type { PayloadMedia } from '@/services/payloadContent';
import { EventsListCard, type EventsListCardItem } from './EventsListCard';

export interface UpcomingEvent {
  id: string;
  title: string;
  slug?: string;
  date?: string | Date;
  image?: PayloadMedia | { publicId?: string; url?: string; alt?: string; width?: number; height?: number } | null;
  excerpt?: string | null;
}

export interface UpcomingEventsCardProps {
  events: UpcomingEvent[];
  emptyMessage?: string;
}

export function UpcomingEventsCard({ events, emptyMessage = 'No upcoming events yet.' }: UpcomingEventsCardProps) {
  const normalized: EventsListCardItem[] = events.map((event) => ({
    id: event.id,
    title: event.title,
    slug: event.slug,
    date: event.date,
    image: event.image,
    excerpt: event.excerpt,
  }));

  return (
    <EventsListCard
      title="Upcoming Events"
      description="Mark your calendar for what's coming next."
      events={normalized}
      emptyMessage={emptyMessage}
    />
  );
}
