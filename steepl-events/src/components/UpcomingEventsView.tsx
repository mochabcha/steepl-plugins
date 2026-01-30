/**
 * @deprecated Use ContentGrid block with collection query instead
 * This block is maintained for backward compatibility only
 */

'use client';

import React from 'react';
import { Box, Container, Heading, Text, VStack } from '@steepl/core/components';
import { EventCard } from './EventCard/EventCard';
import { getSectionStyles } from '../utils/sectionStyles';

interface UpcomingEventsViewProps {
  title?: string;
  subtitle?: string;
  limit?: number;
  layout?: 'carousel' | 'grid' | 'list';
  showViewAllButton?: boolean;
  events?: any[];
  sectionWidth?: string;
  sectionPadding?: string;
  backgroundScheme?: string;
  customBackground?: string;
  customForeground?: string;
  anchorId?: string;
  [key: string]: any;
}

export const UpcomingEventsView: React.FC<UpcomingEventsViewProps> = (props) => {
  const { 
    title = 'Upcoming Events', 
    subtitle,
    limit = 6,
    sectionWidth = 'container',
    sectionPadding = 'md',
    backgroundScheme = 'none',
    customBackground,
    customForeground,
    anchorId,
  } = props;
  
  const styles = getSectionStyles({ backgroundScheme, customBackground, customForeground });
  const paddingMap: Record<string, string> = { none: '0', sm: '4', md: '8', lg: '16', xl: '24' };
  const widthMap: Record<string, string> = { 
    full: 'full', 
    container: 'container.xl', 
    narrow: 'container.md', 
    wide: 'container.2xl' 
  };
  
  const events = props.events || (props as any)._events || [];
  const limitedEvents = events.slice(0, limit);

  if (limitedEvents.length === 0) {
    return null;
  }

  return (
    <Box as="section" id={anchorId} py={paddingMap[sectionPadding] || '8'} {...styles.container}>
      <Container maxW={widthMap[sectionWidth] || 'container.xl'} px={{ base: 4, md: 8 }}>
        {(title || subtitle) && (
          <VStack gap={4} mb={8} textAlign="center">
            {title && <Heading as="h2" size="xl" color="text.default">{title}</Heading>}
            {subtitle && <Text fontSize="lg" color="text.muted" maxW="3xl">{subtitle}</Text>}
          </VStack>
        )}
        <Box display="grid" gridTemplateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }} gap={6}>
          {limitedEvents.map((event: any) => (
            <EventCard key={event.id} event={event} />
          ))}
        </Box>
      </Container>
    </Box>
  );
};
