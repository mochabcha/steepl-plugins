/**
 * MapEmbedView - CMS Block Integration Layer
 */

'use client';

import React from 'react';
import { Box, Container, Heading } from '@chakra-ui/react';
import { MapEmbed } from '@/components/molecules/MapEmbed/MapEmbed';
import { getSectionStyles } from '../utils/sectionStyles';

interface MapEmbedViewProps {
  address?: string;
  title?: string;
  zoom?: number;
  height?: string;
  sectionWidth?: string;
  sectionPadding?: string;
  contentAlignment?: string;
  textAlign?: string;
  backgroundScheme?: string;
  customBackground?: string;
  customForeground?: string;
  backgroundImage?: any;
  backgroundOverlay?: boolean;
  overlayOpacity?: number;
  overlayColor?: string;
  enableBorderRadius?: boolean;
  borderRadius?: string;
  enableShadow?: boolean;
  shadowSize?: string;
  anchorId?: string;
  embedUrl?: string;
  caption?: string;
}

export const MapEmbedView: React.FC<MapEmbedViewProps> = (props) => {
  const { address, title, zoom = 14, height = '400px', sectionWidth = 'container', sectionPadding = 'md', contentAlignment = 'center', textAlign = 'center', backgroundScheme = 'none', customBackground, customForeground, backgroundImage, backgroundOverlay = false, overlayOpacity = 50, overlayColor = '#000000', enableBorderRadius = false, borderRadius = 'md', enableShadow = false, shadowSize = 'md', anchorId, embedUrl, caption } = props;
  const styles = getSectionStyles({ backgroundScheme, customBackground, customForeground, backgroundImage, backgroundOverlay, overlayOpacity, overlayColor, enableBorderRadius, borderRadius, enableShadow, shadowSize });
  const paddingMap: Record<string, string> = { none: '0', sm: '4', md: '8', lg: '16', xl: '24' };
  const widthMap: Record<string, string> = { full: 'full', container: 'container.xl', narrow: 'container.md', wide: 'container.2xl' };
  const heightMap: Record<string, string> = { sm: '300px', md: '450px', lg: '600px' };

  return (
    <Box as="section" id={anchorId} py={paddingMap[sectionPadding] || '8'} {...styles.container}>
      <Container maxW={widthMap[sectionWidth] || 'container.xl'}>
        {title && <Heading as="h2" size="lg" mb={4} textAlign={textAlign}>{title}</Heading>}
        <MapEmbed location={address || ''} zoom={zoom} />
        {caption && <Box mt={2} textAlign="center" fontSize="sm" color="fg.muted">{caption}</Box>}
      </Container>
    </Box>
  );
};
