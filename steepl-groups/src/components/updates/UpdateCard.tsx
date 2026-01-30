'use client';

import React, { useState } from 'react';
import { Box, HStack, VStack, Text, Avatar, Badge, Image, AspectRatio } from '@chakra-ui/react';
import { CardRoot, CardBody } from '@/components/ui/card';
import { MenuRoot, MenuTrigger, MenuContent, MenuItem } from '@/components/ui/menu';
import { IconButton } from '@chakra-ui/react';
import { formatDistanceToNow } from 'date-fns';
import type { Update, ReactionType } from '@/domain/update';
import { ReactionBar } from './ReactionBar';
import { CommentSection } from '@/components/organisms/updates/CommentSection';

interface UpdateCardProps {
  update: Update;
  showComments?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
}

export function UpdateCard({ update, showComments = false, onEdit, onDelete }: UpdateCardProps) {
  const [isCommentsOpen, setIsCommentsOpen] = useState(showComments);
  const [userReaction, setUserReaction] = useState<ReactionType | null>(null);

  const handleReactionChange = () => {
    // Trigger refresh of user reaction
    // In a real app, this would refetch from server
  };

  const handleCommentClick = () => {
    setIsCommentsOpen(!isCommentsOpen);
  };

  return (
    <CardRoot bg="surface.subtle" borderRadius="xl" borderWidth="0">
      <CardBody p={4}>
        {/* Header */}
        <HStack justify="space-between" mb={3}>
          <HStack gap={3}>
            <Avatar.Root size="md">
              <Avatar.Image
                src="/api/unsplash?type=avatar&key=user"
                alt="User Name"
              />
              <Avatar.Fallback>U</Avatar.Fallback>
            </Avatar.Root>
            <VStack align="start" gap={0}>
              <Text fontWeight="semibold" color="fg.default">
                User Name
              </Text>
              <HStack gap={2} fontSize="sm" color="fg.muted">
                <Text>
                  {formatDistanceToNow(new Date(update.createdAt), { addSuffix: true })}
                </Text>
                {update.audience === 'private' && (
                  <Badge size="sm" colorPalette="gray">
                    🔒 Private
                  </Badge>
                )}
                {update.audience === 'public' && (
                  <Badge size="sm" colorPalette="blue">
                    🌐 Public
                  </Badge>
                )}
              </HStack>
            </VStack>
          </HStack>

          {/* Actions Menu */}
          {(update.permissions.canEdit || update.permissions.canDelete) && (
            <MenuRoot>
              <MenuTrigger asChild>
                <IconButton
                  variant="ghost"
                  size="sm"
                  aria-label="More options"
                >
                  ⋯
                </IconButton>
              </MenuTrigger>
              <MenuContent>
                {update.permissions.canEdit && (
                  <MenuItem value="edit" onClick={onEdit}>
                    ✏️ Edit
                  </MenuItem>
                )}
                {update.permissions.canDelete && (
                  <MenuItem value="delete" onClick={onDelete} color="red.500">
                    🗑️ Delete
                  </MenuItem>
                )}
              </MenuContent>
            </MenuRoot>
          )}
        </HStack>

        {/* Content */}
        <VStack align="stretch" gap={3}>
          {/* Text */}
          <Text color="fg.default" whiteSpace="pre-wrap">
            {update.text}
          </Text>

          {/* Link Preview */}
          {update.link && (
            <Box
              borderWidth="1px"
              borderColor="border.default"
              borderRadius="md"
              overflow="hidden"
              cursor="pointer"
              _hover={{ bg: 'bg.muted' }}
              onClick={() => window.open(update.link!.url, '_blank')}
              bg="bg.panel"
            >
              {update.link.image && (
                <AspectRatio ratio={16 / 9}>
                  <Image
                    src={update.link.image}
                    alt={update.link.title || 'Link preview'}
                    objectFit="cover"
                  />
                </AspectRatio>
              )}
              <Box p={3}>
                {update.link.domain && (
                  <Text fontSize="xs" color="fg.muted" mb={1}>
                    {update.link.domain}
                  </Text>
                )}
                {update.link.title && (
                  <Text fontWeight="semibold" color="fg.default" mb={1}>
                    {update.link.title}
                  </Text>
                )}
                {update.link.description && (
                  <Text fontSize="sm" color="fg.muted" lineClamp={2}>
                    {update.link.description}
                  </Text>
                )}
              </Box>
            </Box>
          )}

          {/* Media Grid */}
          {update.media && Array.isArray(update.media) && update.media.length > 0 && (
            <Box
              display="grid"
              gridTemplateColumns={
                update.media.length === 1
                  ? '1fr'
                  : update.media.length === 2
                  ? 'repeat(2, 1fr)'
                  : update.media.length === 3
                  ? 'repeat(3, 1fr)'
                  : 'repeat(2, 1fr)'
              }
              gap={2}
            >
              {update.media.slice(0, 4).map((media, index) => (
                <Box key={media.id} position="relative">
                  {media.kind === 'image' ? (
                    <AspectRatio ratio={1}>
                      <Image
                        src={media.src}
                        alt={media.alt || `Media ${index + 1}`}
                        objectFit="cover"
                      />
                    </AspectRatio>
                  ) : (
                    <AspectRatio ratio={16 / 9}>
                      <video
                        src={media.src}
                        controls
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </AspectRatio>
                  )}
                  {index === 3 && update.media && update.media.length > 4 && (
                    <Box
                      position="absolute"
                      inset={0}
                      bg="rgba(0, 0, 0, 0.7)"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                    >
                      <Text color="fg.default" fontSize="2xl" fontWeight="bold">
                        +{(update.media?.length || 0) - 4}
                      </Text>
                    </Box>
                  )}
                </Box>
              ))}
            </Box>
          )}
        </VStack>

        {/* Reaction Bar */}
        <Box mt={3}>
          <ReactionBar
            update={update}
            userReaction={userReaction}
            onReactionChange={handleReactionChange}
          />
        </Box>

        {/* Comments Section */}
        {isCommentsOpen && (
          <Box mt={4} pt={4} borderTopWidth="1px" borderColor="border.muted">
            <CommentSection updateId={update.id} />
          </Box>
        )}
      </CardBody>
    </CardRoot>
  );
}
