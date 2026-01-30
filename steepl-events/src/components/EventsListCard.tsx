'use client';

import { Heading, Text, VStack, Badge, HStack, Box, Card } from '@steepl/core/components';
import { ContentCard } from '@steepl/core/components';

export interface EventsListCardItem {
  id: string
  title: string
  slug?: string
  date?: string | Date
  image?: { publicId?: string; url?: string; alt?: string; width?: number; height?: number } | null
  excerpt?: string | null
}

export interface EventsListCardProps {
  title: string
  description?: string
  events: EventsListCardItem[]
  emptyMessage?: string
  headingLevel?: 'primary' | 'secondary' | 'tertiary' | 'quaternary'
  cardVariant?: 'default' | 'embedded'
}

function formatEventDate(date?: string | Date) {
  if (!date) return ''
  const parsed = typeof date === 'string' ? new Date(date) : date
  if (Number.isNaN(parsed.getTime())) return ''
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parsed)
}

function getRelativeBadge(date?: string | Date) {
  if (!date) {
    return { label: 'Date TBD', color: 'gray' as const }
  }

  const target = typeof date === 'string' ? new Date(date) : date
  if (Number.isNaN(target.getTime())) {
    return { label: 'Date TBD', color: 'gray' as const }
  }

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const targetNormalized = new Date(target)
  targetNormalized.setHours(0, 0, 0, 0)

  const diffMs = targetNormalized.getTime() - today.getTime()
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24))

  if (diffDays === 0) {
    return { label: 'Today', color: 'red' as const }
  }

  if (diffDays > 0) {
    if (diffDays >= 14) {
      const weeks = Math.round(diffDays / 7)
      return { label: `in ${weeks} week${weeks === 1 ? '' : 's'}`, color: weeks <= 2 ? 'yellow' : 'green' as const }
    }
    if (diffDays <= 2) {
      return { label: `in ${diffDays} day${diffDays === 1 ? '' : 's'}`, color: 'red' as const }
    }
    if (diffDays <= 7) {
      return { label: `in ${diffDays} day${diffDays === 1 ? '' : 's'}`, color: 'yellow' as const }
    }
    return { label: `in ${diffDays} day${diffDays === 1 ? '' : 's'}`, color: 'green' as const }
  }

  const pastDays = Math.abs(diffDays)
  if (pastDays >= 7) {
    const weeks = Math.round(pastDays / 7)
    return { label: `${weeks} week${weeks === 1 ? '' : 's'} ago`, color: 'gray' as const }
  }
  return { label: `${pastDays} day${pastDays === 1 ? '' : 's'} ago`, color: 'gray' as const }
}

export function EventsListCard({
  title,
  description,
  events,
  emptyMessage = 'No events to display.',
  headingLevel = 'tertiary',
  cardVariant = 'embedded',
}: EventsListCardProps) {
  const headingTextStyles: Record<NonNullable<EventsListCardProps['headingLevel']>, string> = {
    primary: 'h4',
    secondary: 'h5',
    tertiary: 'h6',
    quaternary: 'label',
  }

  const headingStyle = headingTextStyles[headingLevel]

  const cardProps =
    cardVariant === 'embedded'
      ? { boxShadow: 'none' as const, bg: 'surface.subtle', borderWidth: '0' }
      : { boxShadow: 'lg' as const, bg: 'surface.subtle', borderWidth: '0' }

  return (
    <Card.Root borderRadius="xl" {...cardProps}>
      <Card.Header>
        <Heading textStyle={headingStyle} color="fg.default">{title}</Heading>
        {description && (
          <Text textStyle="bodySmall" color="fg.muted">
            {description}
          </Text>
        )}
      </Card.Header>
      <Card.Body>
        {events.length > 0 ? (
          <VStack align="stretch" gap={4}>
            {events.map((event) => {
              const eventDate = formatEventDate(event.date)
              const urgency = getRelativeBadge(event.date)

              return (
                <Box key={event.id} w="full">
                  <ContentCard
                    title={event.title}
                    excerpt={event.excerpt}
                    image={event.image}
                    href={event.slug ? `/events/${event.slug}` : undefined}
                    orientation="horizontal"
                    metadata={(
                      <HStack gap={3} align="center">
                        {eventDate && (
                          <Text textStyle="bodySmall" color="fg.muted">
                            {eventDate}
                          </Text>
                        )}
                        <Badge colorPalette={urgency.color} textTransform="none">
                          {urgency.label}
                        </Badge>
                      </HStack>
                    )}
                  />
                </Box>
              )
            })}
          </VStack>
        ) : (
          <Box py={6} textAlign="center">
            <Text textStyle="bodySmall" color="fg.muted">{emptyMessage}</Text>
          </Box>
        )}
      </Card.Body>
    </Card.Root>
  )
}
