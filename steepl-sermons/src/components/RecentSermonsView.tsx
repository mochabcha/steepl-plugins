/**
 * @deprecated Use ContentGrid block with collection query instead
 * This block is maintained for backward compatibility only
 */

'use client';

import React from 'react';
import { Box, Container, Text } from '@chakra-ui/react';
import { ContentGrid } from '@/components/organisms/ContentGrid/ContentGrid';
import { ContentList } from '@/components/organisms/ContentList/ContentList';
import { TypeStack } from '@/components/cms/shared/TypeStack';
import { getSectionStyles } from '../utils/sectionStyles';
import { getImageUrl, getImageAlt } from '@/lib/getImageUrl';
import { formatDate } from '@/lib/date';

// Helper to get excerpt as string
function getExcerptAsString(excerpt: any): string {
  if (typeof excerpt === 'string') return excerpt;
  // Handle rich text or other formats
  return '';
}

interface RecentSermonsViewProps {
  title?: string;
  subtitle?: string;
  limit?: number;
  layout?: 'grid' | 'list' | 'carousel';
  columns?: '2' | '3' | '4';
  showPreacher?: boolean;
  showDate?: boolean;
  showSeries?: boolean;
  sermons?: any[];
  sectionWidth?: string;
  sectionPadding?: string;
  backgroundScheme?: string;
  customBackground?: string;
  customForeground?: string;
  anchorId?: string;
  [key: string]: any;
}

export const RecentSermonsView: React.FC<RecentSermonsViewProps> = (props) => {
  const { 
    title = 'Recent Sermons',
    subtitle,
    limit = 3,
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
  
  const sermons = props.sermons || (props as any)._sermons || [];
  const limitedSermons = sermons.slice(0, limit);

  if (limitedSermons.length === 0) {
    return null;
  }

  // Transform sermons to ContentList format
  const items = limitedSermons.map((sermon: any) => ({
    id: sermon.id,
    image: getImageUrl(sermon.heroMedia, 'sermon', sermon.id || sermon.slug),
    imageAlt: getImageAlt(sermon.heroMedia, `${sermon.title} image`),
    eyebrow: sermon.preachedAt ? formatDate(sermon.preachedAt) : undefined,
    title: sermon.title,
    excerpt: getExcerptAsString(sermon.summary),
    ctaLabel: 'Watch',
    ctaUrl: `/sermons/${sermon.slug}`,
    metadata: sermon.preacher?.name,
  }));

  return (
    <Box as="section" id={anchorId} py={paddingMap[sectionPadding] || '8'} {...styles.container}>
      <Container maxW={widthMap[sectionWidth] || 'container.xl'} px={{ base: 4, md: 8 }}>
        {(title || subtitle) && (
          <Box mb={12} display="flex" justifyContent="center">
            <TypeStack
              heading={title || ''}
              headingLevel="h2"
              headingSize="2xl"
              subtitle={subtitle}
              align="center"
              spacing="reasonable"
              maxWidth="3xl"
            />
          </Box>
        )}
        <ContentList
          items={items}
          itemStyle="standard"
          dividers={false}
        />
      </Container>
    </Box>
  );
};
