import React from 'react';
import { resolveCollectionQuery } from '@/lib/collectionQueryResolver';
import { processTextWithVariables } from '@/lib/variableResolver';
import { HeroSermonView } from './HeroSermonView';

/**
 * Server Component Wrapper for HeroSermon
 * 
 * Resolves sermon queries server-side with filters and variables
 */

interface HeroSermonServerProps {
  variables?: Array<any>;
  title?: string;
  subtitle?: string;
  filters?: Array<{
    field: string;
    operator: string;
    value?: string;
  }>;
  autoFetch?: boolean;
  specificSermon?: string;
  showWatchButton?: boolean;
  showListenButton?: boolean;
  showNotesButton?: boolean;
  sectionWidth?: string;
  sectionPadding?: string;
  backgroundScheme?: string;
  customBackground?: string;
  customForeground?: string;
  anchorId?: string;
}

export async function HeroSermonServer(props: HeroSermonServerProps) {
  const {
    variables = [],
    title,
    subtitle,
    filters,
    autoFetch = true,
    specificSermon,
    ...viewProps
  } = props;

  // Process variables in title and subtitle
  const processedTitle = await processTextWithVariables(title, variables);
  const processedSubtitle = await processTextWithVariables(subtitle, variables);

  let sermon = null;

  if (autoFetch) {
    // Query sermons collection server-side for latest sermon
    const sermons = await resolveCollectionQuery({
      collection: 'sermons',
      filters,
      sortField: 'date',
      sortOrder: 'desc',
      limit: 1,
    });
    sermon = sermons[0] || null;
  } else if (specificSermon) {
    // Query specific sermon by slug
    const sermons = await resolveCollectionQuery({
      collection: 'sermons',
      filters: [{ field: 'slug', operator: 'equals', value: specificSermon }],
      limit: 1,
    });
    sermon = sermons[0] || null;
  }

  // Render client component with resolved data
  return (
    <HeroSermonView
      {...viewProps}
      title={processedTitle}
      subtitle={processedSubtitle}
      sermon={sermon}
    />
  );
}
