'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  Box,
  VStack,
  Heading,
  Text,
  Button,
  Separator,
  Select,
  HStack,
  Spinner,
  createListCollection,
} from '@chakra-ui/react';
import { CommentThread } from './CommentThread';
import { CommentForm } from '../../molecules/community/CommentForm/CommentForm';

/**
 * CommentsSection Component
 * 
 * Complete comments section for any content type.
 * Includes comment form, sorting, and threaded display.
 */

interface Comment {
  id: string;
  author: {
    id: string;
    email: string;
    profile?: {
      displayName?: string;
      avatar?: {
        url: string;
        alt?: string;
      };
    };
  };
  content: any;
  createdAt: string;
  isEdited?: boolean;
  editedAt?: string;
  votes?: {
    upvotes?: string[];
    downvotes?: string[];
    score: number;
  };
  reactions?: Array<{
    emoji: string;
    users: string[];
    count: number;
  }>;
  parentId?: string;
  threadDepth: number;
  status: string;
}

interface CommentsSectionProps {
  contentType: string;
  contentId: string;
  blockId?: string;
  currentUser?: {
    id: string;
    email: string;
    profile?: {
      displayName?: string;
      avatar?: {
        url: string;
      };
    };
  };
  title?: string;
  allowComments?: boolean;
}

export const CommentsSection: React.FC<CommentsSectionProps> = ({
  contentType,
  contentId,
  blockId,
  currentUser,
  title = 'Comments',
  allowComments = true,
}) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'top'>('newest');
  const [showForm, setShowForm] = useState(false);

  const loadComments = useCallback(async () => {
    setIsLoading(true);
    try {
      let query = `/api/comments?where[contentType][equals]=${contentType}&where[contentId][equals]=${contentId}&where[status][equals]=published&where[parentId][exists]=false`;

      if (blockId) {
        query += `&where[blockId][equals]=${blockId}`;
      }

      // Sorting
      switch (sortBy) {
        case 'newest':
          query += '&sort=-createdAt';
          break;
        case 'oldest':
          query += '&sort=createdAt';
          break;
        case 'top':
          query += '&sort=-votes.score';
          break;
      }

      const response = await fetch(query);
      const data = await response.json();
      setComments(data.docs || []);
    } catch (error) {
      console.error('Error loading comments:', error);
    } finally {
      setIsLoading(false);
    }
  }, [contentType, contentId, blockId, sortBy]);

  useEffect(() => {
    loadComments();
  }, [loadComments]);

  const handleCommentSubmit = async () => {
    setShowForm(false);
    await loadComments();
  };

  const handleVote = async (commentId: string, voteType: 'up' | 'down') => {
    if (!currentUser) return;

    try {
      const comment = comments.find((c) => c.id === commentId);
      if (!comment) return;

      const upvotes = comment.votes?.upvotes || [];
      const downvotes = comment.votes?.downvotes || [];

      let newUpvotes = [...upvotes];
      let newDownvotes = [...downvotes];

      if (voteType === 'up') {
        if (upvotes.includes(currentUser.id)) {
          // Remove upvote
          newUpvotes = upvotes.filter((id) => id !== currentUser.id);
        } else {
          // Add upvote, remove downvote if exists
          newUpvotes.push(currentUser.id);
          newDownvotes = downvotes.filter((id) => id !== currentUser.id);
        }
      } else {
        if (downvotes.includes(currentUser.id)) {
          // Remove downvote
          newDownvotes = downvotes.filter((id) => id !== currentUser.id);
        } else {
          // Add downvote, remove upvote if exists
          newDownvotes.push(currentUser.id);
          newUpvotes = upvotes.filter((id) => id !== currentUser.id);
        }
      }

      await fetch(`/api/comments/${commentId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          votes: {
            upvotes: newUpvotes,
            downvotes: newDownvotes,
          },
        }),
      });

      await loadComments();
    } catch (error) {
      console.error('Error voting:', error);
    }
  };

  const handleReact = async (commentId: string, emoji: string) => {
    if (!currentUser) return;

    try {
      const comment = comments.find((c) => c.id === commentId);
      if (!comment) return;

      const reactions = comment.reactions || [];
      const existingReaction = reactions.find((r) => r.emoji === emoji);

      let newReactions;
      if (existingReaction) {
        // Toggle reaction
        if (existingReaction.users.includes(currentUser.id)) {
          // Remove user from reaction
          newReactions = reactions.map((r) =>
            r.emoji === emoji
              ? { ...r, users: r.users.filter((id) => id !== currentUser.id) }
              : r
          ).filter((r) => r.users.length > 0);
        } else {
          // Add user to reaction
          newReactions = reactions.map((r) =>
            r.emoji === emoji
              ? { ...r, users: [...r.users, currentUser.id] }
              : r
          );
        }
      } else {
        // Create new reaction
        newReactions = [...reactions, { emoji, users: [currentUser.id], count: 1 }];
      }

      await fetch(`/api/comments/${commentId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reactions: newReactions }),
      });

      await loadComments();
    } catch (error) {
      console.error('Error reacting:', error);
    }
  };

  const handleDelete = async (commentId: string) => {
    if (!confirm('Are you sure you want to delete this comment?')) return;

    try {
      await fetch(`/api/comments/${commentId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'deleted' }),
      });

      await loadComments();
    } catch (error) {
      console.error('Error deleting comment:', error);
    }
  };

  const handleReport = async (commentId: string) => {
    // TODO: Implement report modal
    alert('Report functionality coming soon');
  };

  if (!allowComments) {
    return null;
  }

  return (
    <Box py={8}>
      <VStack align="stretch" gap={6}>
        {/* Header */}
        <HStack justify="space-between" align="center">
          <Heading size="md">
            {title} ({comments.length})
          </Heading>

          {/* Sort dropdown */}
          <Select.Root
            size="sm"
            width="auto"
            value={[sortBy]}
            onValueChange={(e) => setSortBy(e.value[0] as any)}
            collection={createListCollection({
              items: [
                { label: 'Newest First', value: 'newest' },
                { label: 'Oldest First', value: 'oldest' },
                { label: 'Top Rated', value: 'top' },
              ],
            })}
          >
            <Select.Trigger>
              <Select.ValueText placeholder="Sort by" />
            </Select.Trigger>
            <Select.Content>
              {['newest', 'oldest', 'top'].map((value) => (
                <Select.Item key={value} item={{ label: value === 'newest' ? 'Newest First' : value === 'oldest' ? 'Oldest First' : 'Top Rated', value }}>
                  <Select.ItemText>{value === 'newest' ? 'Newest First' : value === 'oldest' ? 'Oldest First' : 'Top Rated'}</Select.ItemText>
                </Select.Item>
              ))}
            </Select.Content>
          </Select.Root>
        </HStack>

        {/* Comment form */}
        {currentUser ? (
          showForm ? (
            <CommentForm
              contentType={contentType}
              contentId={contentId}
              blockId={blockId}
              currentUser={currentUser}
              onSubmit={handleCommentSubmit}
              onCancel={() => setShowForm(false)}
            />
          ) : (
            <Button
              variant="outline"
              onClick={() => setShowForm(true)}
              justifyContent="flex-start"
            >
              Write a comment...
            </Button>
          )
        ) : (
          <Box p={4} bg="gray.50" borderRadius="md">
            <Text fontSize="sm" color="gray.600">
              Please sign in to leave a comment.
            </Text>
          </Box>
        )}

        <Separator />

        {/* Comments list */}
        {isLoading ? (
          <Box py={8} textAlign="center">
            <Spinner size="lg" color="brand.500" />
          </Box>
        ) : comments.length === 0 ? (
          <Box py={8} textAlign="center">
            <Text color="gray.500">No comments yet. Be the first to comment!</Text>
          </Box>
        ) : (
          <VStack align="stretch" gap={0}>
            {comments.map((comment) => (
              <CommentThread
                key={comment.id}
                comment={comment}
                contentType={contentType}
                contentId={contentId}
                currentUserId={currentUser?.id}
                onVote={handleVote}
                onReact={handleReact}
                onDelete={handleDelete}
                onReport={handleReport}
              />
            ))}
          </VStack>
        )}
      </VStack>
    </Box>
  );
};
