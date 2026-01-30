/**
 * EventCard Molecule
 * 
 * Specialized card for events - wraps ContentCard with event-specific formatting.
 * Composes: ContentCard molecule with event-specific props and metadata
 */

'use client';

import { ContentCard, HStack, Text, Tag } from '@steepl/core/components';
import { formatDate, extractExcerpt } from '@steepl/core/lib';
import { formatRecurrence, isRecurringEvent, getEventUrl } from '../../utils/recurringEvents';

export interface EventCardProps {
  event: any;
}

/**
 * EventCard - Event display card
 * 
 * @example
 * ```tsx
 * <EventCard event={eventData} />
 * ```
 */
export function EventCard({ event }: EventCardProps) {
  // Determine if this is a recurring event
  const isRecurring = isRecurringEvent(event);
  const eventUrl = getEventUrl(event);
  const excerpt = extractExcerpt(event.description, 150);
  
  // Format date or recurrence pattern
  const dateDisplay = isRecurring 
    ? formatRecurrence(event, true) // Use short format for cards
    : event.start 
    ? formatDate(event.start) 
    : null;
  
  const locationName = event.location?.name || event.campus?.name || event.customLocation?.name;

  // Build metadata display
  const metadata = (
    <>
      <HStack color="fg.muted" gap={3} flexWrap="wrap">
        {dateDisplay && <Text textStyle="bodySmall">{dateDisplay}</Text>}
        {locationName && <Text textStyle="bodySmall">• {locationName}</Text>}
      </HStack>
      <HStack gap={2} mt={2}>
        {isRecurring && (
          <Tag.Root colorPalette="blue" size="sm">
            <Tag.Label>Recurring</Tag.Label>
          </Tag.Root>
        )}
        {event.externalSignupUrl && (
          <Tag.Root colorPalette="purple" size="sm">
            <Tag.Label>External Signup</Tag.Label>
          </Tag.Root>
        )}
      </HStack>
    </>
  );

  return (
    <ContentCard
      title={event.title}
      excerpt={excerpt || undefined}
      image={event.heroMedia}
      href={eventUrl}
      collectionType="events"
      itemId={event.id}
      metadata={metadata}
    />
  );
}

// Default export for backward compatibility
export default EventCard;
