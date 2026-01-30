import React from 'react';
import { getPayload } from 'payload';
import { FeaturedBlogView } from './FeaturedBlogView';

/**
 * Server Component Wrapper for FeaturedBlog
 * 
 * Resolves blog post queries server-side with filters
 */

interface FeaturedBlogServerProps {
  variables?: Array<any>;
  title?: string;
  subtitle?: string;
  filters?: Array<{
    field: string;
    operator: string;
    value?: string;
  }>;
  autoFetch?: boolean;
  specificPost?: string;
  layout?: 'hero' | 'card' | 'minimal';
  showExcerpt?: boolean;
  showAuthor?: boolean;
  showDate?: boolean;
  showImage?: boolean;
  sectionWidth?: string;
  sectionPadding?: string;
  backgroundScheme?: string;
  customBackground?: string;
  customForeground?: string;
  anchorId?: string;
}

export async function FeaturedBlogServer(props: FeaturedBlogServerProps) {
  const {
    variables = [],
    title,
    subtitle,
    filters,
    autoFetch = true,
    specificPost,
    ...viewProps
  } = props;

  // Use title and subtitle directly (variable processing can be added by host)
  const processedTitle = title;
  const processedSubtitle = subtitle;

  let post = null;

  // Note: In production, this would use the host app's Payload config
  // For now, return null and let the view handle empty state
  // The host app should override this component or provide query utilities

  // Render client component with resolved data
  return (
    <FeaturedBlogView
      {...viewProps}
      title={processedTitle}
      subtitle={processedSubtitle}
      post={post}
    />
  );
}
