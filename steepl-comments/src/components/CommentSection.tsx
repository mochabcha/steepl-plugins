'use client';

import React, { useState, useEffect, useTransition } from 'react';
import { Box, VStack, HStack, Text, Avatar, Textarea, Button, IconButton } from '@chakra-ui/react';
import { formatDistanceToNow } from 'date-fns';
import type { Comment } from '@/domain/update';
import { canCommentHaveReplies } from '@/domain/update';
import {
  listCommentsAction,
  createCommentAction,
  deleteCommentAction,
  voteCommentAction,
} from '@/server-actions/updates';

interface CommentSectionProps {
  updateId: string;
}

interface CommentItemProps {
  comment: Comment;
  onReply: (parentId: string) => void;
  onDelete: (commentId: string) => void;
  onVote: (commentId: string, direction: 'up' | 'down') => void;
}

function CommentItem({ comment, onReply, onDelete, onVote }: CommentItemProps) {
  const netVotes = comment.votes.up - comment.votes.down;
  const canReply = canCommentHaveReplies(comment);

  return (
    <HStack align="start" gap={2} pl={comment.depth * 8}>
      <Avatar.Root size="sm">
        <Avatar.Image src="/api/unsplash?type=avatar&key=commenter" alt="Commenter" />
        <Avatar.Fallback>C</Avatar.Fallback>
      </Avatar.Root>
      <VStack align="stretch" flex={1} gap={1}>
        <HStack gap={2}>
          <Text fontWeight="semibold" fontSize="sm" color="fg.default">
            Commenter Name
          </Text>
          <Text fontSize="xs" color="fg.muted">
            {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
          </Text>
        </HStack>
        <Text fontSize="sm" color="fg.default">
          {comment.text}
        </Text>
        <HStack gap={3} fontSize="xs">
          {/* Vote Buttons */}
          <HStack gap={1}>
            <IconButton
              size="xs"
              variant="ghost"
              aria-label="Upvote"
              onClick={() => onVote(comment.id, 'up')}
            >
              👍
            </IconButton>
            <Text color={netVotes > 0 ? 'green.500' : netVotes < 0 ? 'red.500' : 'fg.muted'}>
              {netVotes}
            </Text>
            <IconButton
              size="xs"
              variant="ghost"
              aria-label="Downvote"
              onClick={() => onVote(comment.id, 'down')}
            >
              👎
            </IconButton>
          </HStack>

          {/* Reply Button */}
          {canReply && (
            <Button
              size="xs"
              variant="ghost"
              onClick={() => onReply(comment.id)}
            >
              Reply
            </Button>
          )}

          {/* Delete Button (if owner) */}
          <Button
            size="xs"
            variant="ghost"
            color="red.500"
            onClick={() => onDelete(comment.id)}
          >
            Delete
          </Button>
        </HStack>
      </VStack>
    </HStack>
  );
}

export function CommentSection({ updateId }: CommentSectionProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newCommentText, setNewCommentText] = useState('');
  const [replyToId, setReplyToId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [isLoading, setIsLoading] = useState(true);

  // Load comments
  useEffect(() => {
    loadComments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [updateId]);

  const loadComments = async () => {
    setIsLoading(true);
    try {
      const result = await listCommentsAction({ updateId, limit: 50 });
      if (result.success && result.comments) {
        setComments(result.comments);
      }
    } catch (error) {
      console.error('Failed to load comments:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmitComment = () => {
    if (!newCommentText.trim()) return;

    startTransition(async () => {
      try {
        const result = await createCommentAction({
          updateId,
          text: newCommentText,
          parentId: replyToId || undefined,
        });

        if (result.success) {
          setNewCommentText('');
          setReplyToId(null);
          await loadComments();
        }
      } catch (error) {
        console.error('Failed to create comment:', error);
      }
    });
  };

  const handleReply = (parentId: string) => {
    setReplyToId(parentId);
  };

  const handleCancelReply = () => {
    setReplyToId(null);
  };

  const handleDelete = async (commentId: string) => {
    startTransition(async () => {
      try {
        const result = await deleteCommentAction(commentId);
        if (result.success) {
          await loadComments();
        }
      } catch (error) {
        console.error('Failed to delete comment:', error);
      }
    });
  };

  const handleVote = async (commentId: string, direction: 'up' | 'down') => {
    startTransition(async () => {
      try {
        await voteCommentAction(commentId, direction);
        await loadComments();
      } catch (error) {
        console.error('Failed to vote on comment:', error);
      }
    });
  };

  // Organize comments into tree structure
  const topLevelComments = comments.filter((c) => !c.parentId);
  const getReplies = (parentId: string) => comments.filter((c) => c.parentId === parentId);

  return (
    <VStack align="stretch" gap={3}>
      {/* Comment Input */}
      <HStack align="start" gap={2}>
        <Avatar.Root size="sm">
          <Avatar.Image src="/api/unsplash?type=avatar&key=you" alt="You" />
          <Avatar.Fallback>Y</Avatar.Fallback>
        </Avatar.Root>
        <VStack flex={1} gap={2}>
          {replyToId && (
            <HStack w="full" justify="space-between" bg="bg.muted" p={2} borderRadius="md">
              <Text fontSize="sm" color="fg.muted">
                Replying to comment...
              </Text>
              <Button size="xs" variant="ghost" onClick={handleCancelReply}>
                Cancel
              </Button>
            </HStack>
          )}
          <Textarea
            placeholder="Write a comment..."
            value={newCommentText}
            onChange={(e) => setNewCommentText(e.target.value)}
            size="sm"
            disabled={isPending}
          />
          <HStack justify="flex-end" w="full">
            <Button
              size="sm"
              onClick={handleSubmitComment}
              disabled={!newCommentText.trim() || isPending}
              colorPalette="blue"
            >
              {isPending ? 'Posting...' : 'Post Comment'}
            </Button>
          </HStack>
        </VStack>
      </HStack>

      {/* Comments List */}
      {isLoading ? (
        <Text fontSize="sm" color="fg.muted" textAlign="center">
          Loading comments...
        </Text>
      ) : comments.length === 0 ? (
        <Text fontSize="sm" color="fg.muted" textAlign="center">
          No comments yet. Be the first to comment!
        </Text>
      ) : (
        <VStack align="stretch" gap={3}>
          {topLevelComments.map((comment) => (
            <Box key={comment.id}>
              <CommentItem
                comment={comment}
                onReply={handleReply}
                onDelete={handleDelete}
                onVote={handleVote}
              />
              {/* Render replies */}
              {getReplies(comment.id).map((reply) => (
                <Box key={reply.id} mt={2}>
                  <CommentItem
                    comment={reply}
                    onReply={handleReply}
                    onDelete={handleDelete}
                    onVote={handleVote}
                  />
                  {/* Render nested replies (depth 2) */}
                  {getReplies(reply.id).map((nestedReply) => (
                    <Box key={nestedReply.id} mt={2}>
                      <CommentItem
                        comment={nestedReply}
                        onReply={handleReply}
                        onDelete={handleDelete}
                        onVote={handleVote}
                      />
                    </Box>
                  ))}
                </Box>
              ))}
            </Box>
          ))}
        </VStack>
      )}
    </VStack>
  );
}
