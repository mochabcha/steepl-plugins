/**
 * @deprecated Use ContentGrid block with collection query instead
 * This block is maintained for backward compatibility only
 */

'use client';

import React from 'react';
import { Box, Container, Text } from '@chakra-ui/react';
import { ContentGrid } from '@/components/organisms/ContentGrid/ContentGrid';
import { getSectionStyles } from '../utils/sectionStyles';
import { ContentList } from '../shared/ContentList';
import { TypeStack } from '../shared/TypeStack';

interface RecentNotesViewProps {
  title?: string;
  subtitle?: string;
  limit?: number;
  layout?: 'grid' | 'list';
  columns?: '2' | '3' | '4';
  notes?: any[];
  sectionWidth?: string;
  sectionPadding?: string;
  backgroundScheme?: string;
  customBackground?: string;
  customForeground?: string;
  anchorId?: string;
  [key: string]: any;
}

export const RecentNotesView: React.FC<RecentNotesViewProps> = (props) => {
  const { 
    title = 'Latest Sermon Notes',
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
  
  const notes = props.notes || (props as any)._notes || [];
  const limitedNotes = notes.slice(0, limit);

  if (limitedNotes.length === 0) {
    return null;
  }

  // Transform notes to ContentList format
  const items = limitedNotes.map((note: any) => ({
    id: note.id,
    title: note.title,
    ctaLabel: 'Read Notes',
    ctaUrl: `/sermon-notes/${note.slug}`,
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
          itemsPerRow={3}
          wrap={true}
          gap={8}
          itemSize="md"
          itemOrientation="vertical"
          showImages={false}
          showExcerpts={false}
          showCTAs={true}
        />
      </Container>
    </Box>
  );
};
