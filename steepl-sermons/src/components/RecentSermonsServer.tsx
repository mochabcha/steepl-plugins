import React from 'react';
import { resolveCollectionQuery } from '@/lib/collectionQueryResolver';
import { processTextWithVariables } from '@/lib/variableResolver';
import { RecentSermonsView } from './RecentSermonsView';

/**
 * Server Component Wrapper for RecentSermons
 * 
 * Resolves sermon queries server-side with filters and sorting
 */

interface RecentSermonsServerProps {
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
  layout?: 'grid' | 'list' | 'carousel';
  columns?: '2' | '3' | '4';
  showPreacher?: boolean;
  showDate?: boolean;
  showSeries?: boolean;
  sectionWidth?: string;
  sectionPadding?: string;
  backgroundScheme?: string;
  customBackground?: string;
  customForeground?: string;
  anchorId?: string;
}

export async function RecentSermonsServer(props: RecentSermonsServerProps) {
  const {
    variables = [],
    title,
    subtitle,
    filters,
    sortField = 'date',
    sortOrder = 'desc',
    limit = 3,
    ...viewProps
  } = props;

  // Process variables in title and subtitle
  const processedTitle = await processTextWithVariables(title, variables);
  const processedSubtitle = await processTextWithVariables(subtitle, variables);

  // Query sermons collection server-side
  const sermons = await resolveCollectionQuery({
    collection: 'sermons',
    filters,
    sortField,
    sortOrder,
    limit,
  });

  // Render client component with resolved data
  return (
    <RecentSermonsView
      {...viewProps}
      title={processedTitle}
      subtitle={processedSubtitle}
      limit={limit}
      sermons={sermons}
    />
  );
}
