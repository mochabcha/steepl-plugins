/**
 * @deprecated Use Hero block with variables instead
 * This block is maintained for backward compatibility only
 */

'use client';

import React from 'react';
import { Box, Container } from '@chakra-ui/react';
import { getSectionStyles } from '../utils/sectionStyles';
import SermonHero from '@/components/organisms/sermon/SermonHero';

interface HeroSermonViewProps {
  title?: string;
  subtitle?: string;
  autoFetch?: boolean;
  specificSermon?: string;
  showWatchButton?: boolean;
  showListenButton?: boolean;
  showNotesButton?: boolean;
  sermon?: any;
  sectionWidth?: string;
  sectionPadding?: string;
  backgroundScheme?: string;
  customBackground?: string;
  customForeground?: string;
  anchorId?: string;
  [key: string]: any;
}

export const HeroSermonView: React.FC<HeroSermonViewProps> = (props) => {
  const {
    sectionWidth = 'full',
    sectionPadding = 'none',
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
  
  const sermon = props.sermon || (props as any)._sermon;
  
  if (!sermon) {
    return null;
  }

  return (
    <Box as="section" id={anchorId} py={paddingMap[sectionPadding] || '0'} {...styles.container}>
      <Container maxW={widthMap[sectionWidth] || 'full'} px={sectionWidth === 'full' ? 0 : { base: 4, md: 8 }}>
        <SermonHero sermon={sermon} />
      </Container>
    </Box>
  );
};
