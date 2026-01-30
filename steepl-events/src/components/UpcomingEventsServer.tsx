import React from 'react';
import { resolveCollectionQuery } from '@/lib/collectionQueryResolver';
import { processTextWithVariables } from '@/lib/variableResolver';
import { UpcomingEventsView } from './UpcomingEventsView';

/**
 * Server Component Wrapper for UpcomingEvents
 * 
 * Resolves event queries server-side with filters and sorting
 */

interface UpcomingEventsServerProps {
  variables?: Array<any>;
  title?: string;
  subtitle?: string;
  filters?: Array<{
    field: string;
    operator: string;
    value?: string;
  }>;
  sortField?: string;
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  layout?: 'carousel' | 'grid' | 'list';
  showViewAllButton?: boolean;
  sectionWidth?: string;
  sectionPadding?: string;
  backgroundScheme?: string;
  customBackground?: string;
  customForeground?: string;
  anchorId?: string;
}

export async function UpcomingEventsServer(props: UpcomingEventsServerProps) {
  const {
    variables = [],
    title,
    subtitle,
    filters,
    sortField = 'startDate',
    sortOrder = 'asc',
    limit = 6,
    ...viewProps
  } = props;

  // Process variables in title and subtitle
  const processedTitle = await processTextWithVariables(title, variables);
  const processedSubtitle = await processTextWithVariables(subtitle, variables);

  // Query events collection server-side
  const events = await resolveCollectionQuery({
    collection: 'events',
    filters,
    sortField,
    sortOrder,
    limit,
  });

  // Render client component with resolved data
  return (
    <UpcomingEventsView
      {...viewProps}
      title={processedTitle}
      subtitle={processedSubtitle}
      limit={limit}
      events={events}
    />
  );
}
