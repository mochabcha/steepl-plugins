'use client';

import React from 'react';
import {
  Box,
  VStack,
  HStack,
  Text,
  Heading,
  Avatar,
  Badge,
  AspectRatio,
} from '@chakra-ui/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faThumbtack } from '@fortawesome/free-solid-svg-icons';
import Image from 'next/image';
import { formatDate } from '@/lib/date';

/**
 * UpdatesFeed Component
 * 
 * Facebook-style feed of updates attached to an event.
 * Shows text, images, and videos in chronological order.
 */

interface UpdateMedia {
  mediaType: 'image' | 'video';
  image?: {
    url: string;
    alt?: string;
    width?: number;
    height?: number;
  };
  videoUrl?: string;
  caption?: string;
}

interface Update {
  id: string;
  title?: string;
  content: any; // Lexical rich text
  author?: {
    id: string;
    name?: string;
    email: string;
    profile?: {
      displayName?: string;
      avatar?: {
        url: string;
      };
    };
  };
  media?: UpdateMedia[];
  isPinned: boolean;
  createdAt: string;
  updatedAt: string;
}

interface UpdatesFeedProps {
  updates: Update[];
  eventTitle?: string;
}

// Extract plain text from Lexical rich text
function extractPlainText(richText: any): string {
  if (!richText || typeof richText !== 'object') return '';
  if (typeof richText === 'string') return richText;
  
  try {
    const traverse = (node: any): string => {
      if (!node) return '';
      if (node.text) return node.text;
      if (node.children && Array.isArray(node.children)) {
        return node.children.map(traverse).join('');
      }
      return '';
    };
    
    if (richText.root) {
      return traverse(richText.root);
    }
    return '';
  } catch {
    return '';
  }
}

export const UpdatesFeed: React.FC<UpdatesFeedProps> = ({ updates, eventTitle }) => {
  if (!updates || updates.length === 0) {
    return (
      <Box p={8} textAlign="center" borderWidth="1px" borderColor="border.default" borderRadius="lg" bg="surface.subtle">
        <Text color="text.muted">No updates yet for this event.</Text>
      </Box>
    );
  }

  // Sort: pinned first, then by date (newest first)
  const sortedUpdates = [...updates].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return (
    <VStack align="stretch" gap={4}>
      {sortedUpdates.map((update) => {
        const authorName = update.author?.profile?.displayName || update.author?.name || update.author?.email || 'Church Staff';
        const authorAvatar = update.author?.profile?.avatar?.url;
        const contentText = extractPlainText(update.content);

        return (
          <Box
            key={update.id}
            borderWidth="1px"
            borderColor="border.default"
            borderRadius="lg"
            bg="bg.canvas"
            overflow="hidden"
            boxShadow="sm"
            _hover={{ boxShadow: 'md' }}
            transition="box-shadow 0.2s"
          >
            {/* Header */}
            <HStack p={4} borderBottomWidth="1px" borderColor="border.default" bg="surface.subtle" justify="space-between">
              <HStack gap={3}>
                <Avatar.Root size="sm">
                  {authorAvatar ? (
                    <Avatar.Image src={authorAvatar} alt={authorName} />
                  ) : null}
                  <Avatar.Fallback>{authorName.slice(0, 1).toUpperCase()}</Avatar.Fallback>
                </Avatar.Root>
                <VStack align="start" gap={0}>
                  <Text fontWeight="semibold" fontSize="sm" color="text.default">
                    {authorName}
                  </Text>
                  <Text fontSize="xs" color="text.muted">
                    {formatDate(update.createdAt)}
                  </Text>
                </VStack>
              </HStack>
              {update.isPinned && (
                <Badge colorPalette="blue" size="sm">
                  <FontAwesomeIcon icon={faThumbtack} style={{ marginRight: '4px' }} />
                  Pinned
                </Badge>
              )}
            </HStack>

            {/* Content */}
            <Box p={4}>
              {update.title && (
                <Heading as="h4" size="md" mb={2} color="text.default">
                  {update.title}
                </Heading>
              )}
              <Text color="text.default" whiteSpace="pre-wrap" lineHeight="1.6">
                {contentText}
              </Text>
            </Box>

            {/* Media */}
            {update.media && update.media.length > 0 && (
              <VStack align="stretch" gap={2} px={4} pb={4}>
                {update.media.map((media, index) => (
                  <Box key={index}>
                    {media.mediaType === 'image' && media.image?.url && (
                      <Box>
                        <AspectRatio ratio={16 / 9} w="full">
                          <Image
                            src={media.image.url}
                            alt={media.image.alt || media.caption || 'Update image'}
                            fill
                            style={{ objectFit: 'cover', borderRadius: '8px' }}
                          />
                        </AspectRatio>
                        {media.caption && (
                          <Text fontSize="sm" color="text.muted" mt={2}>
                            {media.caption}
                          </Text>
                        )}
                      </Box>
                    )}
                    {media.mediaType === 'video' && media.videoUrl && (
                      <Box>
                        <AspectRatio ratio={16 / 9} w="full">
                          <iframe
                            src={media.videoUrl}
                            title={media.caption || 'Video'}
                            allowFullScreen
                            style={{ borderRadius: '8px', border: 'none' }}
                          />
                        </AspectRatio>
                        {media.caption && (
                          <Text fontSize="sm" color="text.muted" mt={2}>
                            {media.caption}
                          </Text>
                        )}
                      </Box>
                    )}
                  </Box>
                ))}
              </VStack>
            )}
          </Box>
        );
      })}
    </VStack>
  );
};
