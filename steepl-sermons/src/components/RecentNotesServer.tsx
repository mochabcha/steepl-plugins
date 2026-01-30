import React from 'react';
import { resolveCollectionQuery } from '@/lib/collectionQueryResolver';
import { processTextWithVariables } from '@/lib/variableResolver';
import { RecentNotesView } from './RecentNotesView';

/**
 * Server Component Wrapper for RecentNotes
 * 
 * Resolves sermon notes queries server-side with filters and sorting
 */

interface RecentNotesServerProps {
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
  layout?: 'grid' | 'list';
  columns?: '2' | '3' | '4';
  sectionWidth?: string;
  sectionPadding?: string;
  backgroundScheme?: string;
  customBackground?: string;
  customForeground?: string;
  anchorId?: string;
}

export async function RecentNotesServer(props: RecentNotesServerProps) {
  const {
    variables = [],
    title,
    subtitle,
    filters,
    sortField = 'updatedAt',
    sortOrder = 'desc',
    limit = 3,
    ...viewProps
  } = props;

  // Process variables in title and subtitle
  const processedTitle = await processTextWithVariables(title, variables);
  const processedSubtitle = await processTextWithVariables(subtitle, variables);

  // Query sermon-notes collection server-side
  const notes = await resolveCollectionQuery({
    collection: 'sermon-notes',
    filters,
    sortField,
    sortOrder,
    limit,
  });

  // Render client component with resolved data
  return (
    <RecentNotesView
      {...viewProps}
      title={processedTitle}
      subtitle={processedSubtitle}
      limit={limit}
      notes={notes}
    />
  );
}
