'use client';

import React, { useState, useTransition } from 'react';
import { Box, HStack, Text, Button } from '@chakra-ui/react';
import { MenuRoot, MenuTrigger, MenuContent, MenuItem } from '@/components/ui/menu';
import type { Update, ReactionType } from '@/domain/update';
import { getReactionEmoji, getReactionLabel } from '@/domain/update';

type AddReactionHandler = (input: { updateId: string; type: ReactionType }) => Promise<void>;
type RemoveReactionHandler = (updateId: string) => Promise<void>;

async function defaultAddReaction(input: { updateId: string; type: ReactionType }) {
  if (typeof window !== 'undefined' && (window as any).STORYBOOK_ENV) {
    return;
  }
  const actions = await import('@/server-actions/updates');
  await actions.addReactionAction(input);
}

async function defaultRemoveReaction(updateId: string) {
  if (typeof window !== 'undefined' && (window as any).STORYBOOK_ENV) {
    return;
  }
  const actions = await import('@/server-actions/updates');
  await actions.removeReactionAction(updateId);
}

interface ReactionBarProps {
  update: Update;
  userReaction?: ReactionType | null;
  onReactionChange?: () => void;
  onAddReaction?: AddReactionHandler;
  onRemoveReaction?: RemoveReactionHandler;
}

const allReactionTypes: ReactionType[] = [
  'like',
  'love',
  'praying',
  'amen',
  'celebrate',
  'letsgo',
  'condolences',
];

export function ReactionBar({
  update,
  userReaction,
  onReactionChange,
  onAddReaction,
  onRemoveReaction,
}: ReactionBarProps) {
  const [isPending, startTransition] = useTransition();
  const [optimisticReaction, setOptimisticReaction] = useState<ReactionType | null>(
    userReaction || null
  );

  const addReaction = onAddReaction ?? defaultAddReaction;
  const removeReaction = onRemoveReaction ?? defaultRemoveReaction;

  const handleReaction = (type: ReactionType) => {
    // Optimistic update
    const newReaction = optimisticReaction === type ? null : type;
    setOptimisticReaction(newReaction);

    startTransition(async () => {
      try {
        if (optimisticReaction === type) {
          // Remove reaction
          await removeReaction(update.id);
        } else {
          // Add or switch reaction
          await addReaction({ updateId: update.id, type });
        }
        onReactionChange?.();
      } catch (error) {
        // Revert on error
        setOptimisticReaction(optimisticReaction);
        console.error('Failed to update reaction:', error);
      }
    });
  };

  const handleQuickLike = () => {
    handleReaction('like');
  };

  // Calculate total reactions
  const totalReactions = Object.values(update.stats.reactions).reduce((sum, count) => sum + count, 0);

  // Get top reactions to display
  const topReactions = Object.entries(update.stats.reactions)
    .filter(([_, count]) => count > 0)
    .sort(([_, a], [__, b]) => b - a)
    .slice(0, 3)
    .map(([type]) => type as ReactionType);

  return (
    <Box>
      {/* Reaction Summary */}
      {totalReactions > 0 && (
        <HStack gap={1} mb={2} fontSize="sm" color="fg.muted">
          {topReactions.map((type) => (
            <Text key={type}>{getReactionEmoji(type)}</Text>
          ))}
          <Text>{totalReactions}</Text>
        </HStack>
      )}

      {/* Action Buttons */}
      <HStack gap={2} borderTopWidth="1px" borderColor="border.muted" pt={2}>
        {/* Quick Like Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={handleQuickLike}
          disabled={isPending}
          colorPalette={optimisticReaction === 'like' ? 'blue' : 'gray'}
          flex={1}
        >
          <HStack gap={1}>
            <Text>{getReactionEmoji('like')}</Text>
            <Text>{optimisticReaction === 'like' ? 'Liked' : 'Like'}</Text>
          </HStack>
        </Button>

        {/* All Reactions Menu */}
        <MenuRoot positioning={{ placement: 'top-start' }}>
          <MenuTrigger asChild>
            <Button variant="ghost" size="sm" disabled={isPending} flex={1}>
              <HStack gap={1}>
                {optimisticReaction && optimisticReaction !== 'like' ? (
                  <>
                    <Text>{getReactionEmoji(optimisticReaction)}</Text>
                    <Text>{getReactionLabel(optimisticReaction)}</Text>
                  </>
                ) : (
                  <>
                    <Text>😊</Text>
                    <Text>React</Text>
                  </>
                )}
              </HStack>
            </Button>
          </MenuTrigger>
          <MenuContent>
            {allReactionTypes.map((type) => (
              <MenuItem
                key={type}
                value={type}
                onClick={() => handleReaction(type)}
                bg={optimisticReaction === type ? 'bg.muted' : 'bg.panel'}
              >
                <HStack gap={2}>
                  <Text fontSize="lg">{getReactionEmoji(type)}</Text>
                  <Text>{getReactionLabel(type)}</Text>
                  {update.stats.reactions[type] > 0 && (
                    <Text color="fg.muted" fontSize="sm">
                      {update.stats.reactions[type]}
                    </Text>
                  )}
                </HStack>
              </MenuItem>
            ))}
          </MenuContent>
        </MenuRoot>

        {/* Comment Count */}
        <Button variant="ghost" size="sm" flex={1}>
          <HStack gap={1}>
            <Text>💬</Text>
            <Text>
              {update.stats.comments > 0
                ? `${update.stats.comments} Comment${update.stats.comments !== 1 ? 's' : ''}`
                : 'Comment'}
            </Text>
          </HStack>
        </Button>
      </HStack>
    </Box>
  );
}
