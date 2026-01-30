'use client';

import React, { useState, useTransition } from 'react';
import { Box, VStack, HStack, Text, Avatar, Textarea, Button } from '@chakra-ui/react';
import { CardRoot, CardBody } from '@/components/ui/card';
import { SelectRoot, SelectTrigger, SelectContent, SelectItem, SelectValueText } from '@/components/ui/select';
import { createListCollection } from '@chakra-ui/react';
import type { AudienceType, CreateUpdateInput } from '@/domain/update';
import { getDefaultAudience, validateUpdateText } from '@/domain/update';
import { createUpdateAction } from '@/server-actions/updates';
import { MediaUploader, type MediaItem } from './MediaUploader';
import { useCurrentUser } from '@/hooks';
import { getImageUrl } from '@/lib/getImageUrl';

interface UpdateComposerProps {
  context: {
    profileId?: string;
    ministryId?: string;
    eventId?: string;
  };
  onSuccess?: () => void;
}

export function UpdateComposer({ context, onSuccess }: UpdateComposerProps) {
  const { member, isLoading: userLoading } = useCurrentUser();
  const [text, setText] = useState('');
  const [audience, setAudience] = useState<AudienceType>(getDefaultAudience(context));
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  // Get user avatar
  const avatarUrl = member?.avatar ? getImageUrl(member.avatar, 'avatar', member.id) : undefined;

  const handleSubmit = () => {
    setError(null);

    // Validate text
    const validation = validateUpdateText(text);
    if (!validation.valid) {
      setError(validation.error || 'Invalid text');
      return;
    }

    const input: CreateUpdateInput = {
      text,
      audience,
      media: media.length > 0 ? media : undefined,
      relations: {
        profileId: context.profileId || member?.id || '',
        ministryId: context.ministryId,
        eventId: context.eventId,
      },
    };

    startTransition(async () => {
      try {
        const result = await createUpdateAction(input);

        if (result.success) {
          // Clear form
          setText('');
          setMedia([]);
          setError(null);

          // Trigger success callback (feed will refresh)
          if (onSuccess) {
            onSuccess();
          }
        } else {
          setError(result.error || 'Failed to create update');
        }
      } catch (err) {
        setError('An unexpected error occurred');
        console.error('Failed to create update:', err);
      }
    });
  };

  const canPost = text.trim().length > 0 && !isPending;

  return (
    <CardRoot bg="surface.subtle" borderRadius="xl" borderWidth="0">
      <CardBody p={4}>
        <VStack align="stretch" gap={3}>
          {/* Header */}
          <HStack gap={3}>
            <Avatar.Root size="md">
              {avatarUrl ? (
                <Avatar.Image src={avatarUrl} alt={member?.name || 'You'} />
              ) : null}
              <Avatar.Fallback>{member?.name?.slice(0, 1).toUpperCase() || 'U'}</Avatar.Fallback>
            </Avatar.Root>
            <VStack align="start" gap={0} flex={1}>
              <Text fontWeight="semibold" color="fg.default">
                What&apos;s on your mind{member?.name ? `, ${member.name.split(' ')[0]}` : ''}?
              </Text>
              <SelectRoot
                size="sm"
                collection={createListCollection({
                  items: [
                    { label: '🌐 Public', value: 'public' },
                    { label: '🔒 Private', value: 'private' },
                  ],
                })}
                value={[audience]}
                onValueChange={(e) => setAudience(e.value[0] as AudienceType)}
                positioning={{ sameWidth: true }}
              >
                <SelectTrigger width="150px" bg="bg.panel">
                  <SelectValueText />
                </SelectTrigger>
                <SelectContent bg="bg.panel">
                  <SelectItem item={{ label: '🌐 Public', value: 'public' }}>
                    🌐 Public
                  </SelectItem>
                  <SelectItem item={{ label: '🔒 Private', value: 'private' }}>
                    🔒 Private
                  </SelectItem>
                </SelectContent>
              </SelectRoot>
            </VStack>
          </HStack>

          {/* Text Input */}
          <Textarea
            placeholder={
              context.ministryId
                ? "Share an update with your ministry..."
                : context.eventId
                ? "Share an update about this event..."
                : "Share what you're thinking..."
            }
            value={text}
            onChange={(e) => setText(e.target.value)}
            minH="120px"
            disabled={isPending}
          />

          {/* Media Uploader */}
          <MediaUploader media={media} onMediaChange={setMedia} maxFiles={10} />

          {/* Error Message */}
          {error && (
            <Text color="red.500" fontSize="sm">
              {error}
            </Text>
          )}

          {/* Actions */}
          <HStack justify="flex-end">
            <Button
              size="sm"
              colorPalette="blue"
              onClick={handleSubmit}
              disabled={!canPost}
            >
              {isPending ? 'Posting...' : 'Post'}
            </Button>
          </HStack>
        </VStack>
      </CardBody>
    </CardRoot>
  );
}
