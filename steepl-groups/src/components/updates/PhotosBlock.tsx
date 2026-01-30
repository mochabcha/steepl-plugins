'use client';

import React, { useState, useEffect } from 'react';
import { Box, VStack, Text, Image, AspectRatio, SimpleGrid } from '@chakra-ui/react';
import { CardRoot, CardBody, CardHeader } from '@/components/ui/card';
import type { Update } from '@/domain/update';
import { listUpdatesAction } from '@/server-actions/updates';

interface PhotosBlockProps {
  context: {
    ministryId?: string;
    eventId?: string;
    profileId?: string;
  };
  limit?: number;
}

interface MediaItem {
  id: string;
  src: string;
  alt?: string;
  updateId: string;
}

export function PhotosBlock({ context, limit = 9 }: PhotosBlockProps) {
  const [photos, setPhotos] = useState<MediaItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadPhotos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [context.ministryId, context.eventId, context.profileId]);

  const loadPhotos = async () => {
    setIsLoading(true);
    try {
      const result = await listUpdatesAction({
        where: {
          ministryId: context.ministryId,
          eventId: context.eventId,
          profileId: context.profileId,
        },
        limit: 50, // Load more updates to find photos
      });

      if (result.success && result.updates) {
        // Extract all photos from updates
        const allPhotos: MediaItem[] = [];
        result.updates.forEach((update) => {
          if (update.media) {
            update.media
              .filter((m) => m.kind === 'image')
              .forEach((media) => {
                allPhotos.push({
                  id: media.id,
                  src: media.src,
                  alt: media.alt,
                  updateId: update.id,
                });
              });
          }
        });
        setPhotos(allPhotos.slice(0, limit));
      }
    } catch (error) {
      console.error('Failed to load photos:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <CardRoot bg="surface.subtle" borderRadius="xl" borderWidth="0">
        <CardHeader>
          <Text textStyle="h6" color="fg.default">Photos</Text>
        </CardHeader>
        <CardBody>
          <Text textStyle="bodySmall" color="fg.muted" textAlign="center">
            Loading photos...
          </Text>
        </CardBody>
      </CardRoot>
    );
  }

  if (photos.length === 0) {
    return (
      <CardRoot bg="surface.subtle" borderRadius="xl" borderWidth="0">
        <CardHeader>
          <Text textStyle="h6" color="fg.default">Photos</Text>
        </CardHeader>
        <CardBody>
          <Text textStyle="bodySmall" color="fg.muted" textAlign="center">
            No photos yet
          </Text>
        </CardBody>
      </CardRoot>
    );
  }

  return (
    <CardRoot bg="surface.subtle" borderRadius="xl" borderWidth="0">
      <CardHeader>
        <Text textStyle="h6" color="fg.default">Photos ({photos.length})</Text>
      </CardHeader>
      <CardBody p={2}>
        <SimpleGrid columns={3} gap={2}>
          {photos.map((photo) => (
            <AspectRatio
              key={photo.id}
              ratio={1}
              borderRadius="md"
              overflow="hidden"
              cursor="pointer"
              _hover={{ opacity: 0.8 }}
              transition="opacity 0.2s"
              onClick={() => {
                // TODO: Open photo modal with update context
                console.log('Open photo:', photo.id, 'from update:', photo.updateId);
              }}
            >
              <Image
                src={photo.src}
                alt={photo.alt || 'Photo'}
                objectFit="cover"
              />
            </AspectRatio>
          ))}
        </SimpleGrid>
      </CardBody>
    </CardRoot>
  );
}
