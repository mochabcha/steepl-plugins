/**
 * ContentCard Molecule
 * 
 * A reusable content card that displays an image, title, and excerpt.
 * Used across ContentGrid, ContentList, search results, and related content.
 * 
 * Composes: Image + Heading + Text atoms
 */

'use client';

import { Box, AspectRatio, Heading, Text, Link, Stack } from '../atoms';
import NextLink from 'next/link';
import { getImageUrl, getImageAlt, type MediaObject } from '../../lib/image';

export interface ContentCardProps {
  /**
   * Card title
   */
  title: string;
  
  /**
   * Card excerpt/description
   */
  excerpt?: string | null;
  
  /**
   * Hero image
   */
  image?: MediaObject | string | null;
  
  /**
   * Link URL
   */
  href?: string;
  
  /**
   * Image aspect ratio (default: 16/9)
   */
  aspectRatio?: number;
  
  /**
   * Collection type for image fallback
   */
  collectionType?: 'event' | 'sermon' | 'blog' | 'ministry' | 'member';
  
  /**
   * Item ID for image fallback
   */
  itemId?: string;
  
  /**
   * Additional metadata to display
   */
  metadata?: React.ReactNode;
  
  /**
   * Show hover effect
   */
  hoverable?: boolean;
  
  /**
   * Layout orientation
   */
  orientation?: 'vertical' | 'horizontal';
  
  /**
   * Horizontal layout image width (default: 40%)
   */
  horizontalImageRatio?: number;
}

/**
 * ContentCard - Reusable content display card
 * 
 * @example
 * ```tsx
 * <ContentCard
 *   title="Article Title"
 *   excerpt="Article description..."
 *   image={heroImage}
 *   href="/blog/article-slug"
 *   metadata={<Text>Published on Jan 1, 2024</Text>}
 * />
 * ```
 */
export function ContentCard({
  title,
  excerpt,
  image,
  href,
  aspectRatio = 16 / 9,
  collectionType = 'blog',
  itemId = '',
  metadata,
  hoverable = true,
  orientation = 'vertical',
  horizontalImageRatio = 0.4,
}: ContentCardProps) {
  const imageUrl = getImageUrl(image, collectionType, itemId);
  const imageAlt = getImageAlt(image, `${title} image`);

  const isHorizontal = orientation === 'horizontal';

  const renderImage = (
    <AspectRatio ratio={aspectRatio} w="full" h="full">
      <Box
        backgroundImage={`url(${imageUrl})`}
        backgroundSize="cover"
        backgroundPosition="center"
        w="100%"
        h="100%"
      />
    </AspectRatio>
  );

  const contentBody = (
    <Box p={4} flex="1">
      <Heading
        as="h3"
        textStyle="h4"
        color="fg.default"
        mb={2}
        lineClamp={2}
      >
        {title}
      </Heading>

      {metadata && (
        <Box mb={2} color="fg.muted">
          {metadata}
        </Box>
      )}

      {excerpt && (
        <Text
          textStyle="bodySmall"
          color="fg.muted"
          lineClamp={3}
        >
          {excerpt}
        </Text>
      )}
    </Box>
  );

  const cardContent = (
    <Box
      bg="surface.subtle"
      borderRadius="xl"
      overflow="hidden"
      boxShadow="md"
      transition="all 0.2s ease"
      w="full"
      _hover={hoverable ? {
        transform: 'translateY(-2px)',
        boxShadow: 'lg',
      } : undefined}
    >
      {isHorizontal ? (
        <Stack
          direction={{ base: 'column', md: 'row' }}
          gap={0}
          align="stretch"
        >
          <Box
            w={{ base: '100%', md: `${horizontalImageRatio * 100}%` }}
            flex={{ base: '0 0 auto', md: '0 0 auto' }}
            minW={{ md: 0 }}
          >
            {renderImage}
          </Box>
          <Box flex="1" minW={0}>
            {contentBody}
          </Box>
        </Stack>
      ) : (
        <>
          {renderImage}
          {contentBody}
        </>
      )}
    </Box>
  );

  // If href provided, wrap in link
  if (href) {
    return (
      <Link as={NextLink} href={href} textDecoration="none" _hover={{ textDecoration: 'none' }}>
        {cardContent}
      </Link>
    );
  }

  return cardContent;
}
