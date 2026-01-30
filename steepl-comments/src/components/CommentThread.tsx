'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Box, VStack, HStack, Text, Avatar, Button, IconButton, Flex, Badge } from '@chakra-ui/react';
import { CommentForm } from '../../molecules/community/CommentForm/CommentForm';
import { CommentReplyList } from './CommentReplyList';

/**
 * CommentThread Component
 * 
 * Displays a threaded comment with author info, content, reactions,
 * voting, and nested replies.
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
  content: any; // Lexical rich text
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

interface CommentThreadProps {
  comment: Comment;
  contentType: string;
  contentId: string;
  currentUserId?: string;
  onReply?: (commentId: string) => void;
  onEdit?: (commentId: string) => void;
  onDelete?: (commentId: string) => void;
  onVote?: (commentId: string, voteType: 'up' | 'down') => void;
  onReact?: (commentId: string, emoji: string) => void;
  onReport?: (commentId: string) => void;
  maxDepth?: number;
}

export const CommentThread: React.FC<CommentThreadProps> = ({
  comment,
  contentType,
  contentId,
  currentUserId,
  onReply,
  onEdit,
  onDelete,
  onVote,
  onReact,
  onReport,
  maxDepth = 5,
}) => {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [showReplies, setShowReplies] = useState(true);
  const [replies, setReplies] = useState<Comment[]>([]);
  const [isLoadingReplies, setIsLoadingReplies] = useState(false);

  const authorName = comment.author?.profile?.displayName || comment.author?.email || 'Anonymous';
  const avatarUrl = comment.author?.profile?.avatar?.url;
  const isAuthor = currentUserId === comment.author?.id;
  const canReply = comment.threadDepth < maxDepth;

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  // Load replies
  const loadReplies = useCallback(async () => {
    setIsLoadingReplies(true);
    try {
      const response = await fetch(
        `/api/comments?where[parentId][equals]=${comment.id}&sort=createdAt`
      );
      const data = await response.json();
      setReplies(data.docs || []);
    } catch (error) {
      console.error('Error loading replies:', error);
    } finally {
      setIsLoadingReplies(false);
    }
  }, [comment.id]);

  useEffect(() => {
    if (showReplies) {
      loadReplies();
    }
  }, [showReplies, loadReplies]);

  const handleReplySubmit = async () => {
    setShowReplyForm(false);
    await loadReplies();
    if (onReply) onReply(comment.id);
  };

  const handleVote = (voteType: 'up' | 'down') => {
    if (onVote) onVote(comment.id, voteType);
  };

  const handleReaction = (emoji: string) => {
    if (onReact) onReact(comment.id, emoji);
  };

  // Check if user has voted
  const hasUpvoted = comment.votes?.upvotes?.includes(currentUserId || '');
  const hasDownvoted = comment.votes?.downvotes?.includes(currentUserId || '');

  return (
    <Box
      pl={comment.threadDepth > 0 ? { base: 4, md: 8 } : 0}
      py={4}
      borderLeft={comment.threadDepth > 0 ? '2px solid' : 'none'}
      borderColor="gray.200"
    >
      <HStack align="start" gap={3}>
        {/* Avatar */}
        <Avatar.Root size="sm" bg="brand.500">
          <Avatar.Image src={avatarUrl} alt={authorName} />
          <Avatar.Fallback>{authorName.slice(0, 1)}</Avatar.Fallback>
        </Avatar.Root>

        <VStack align="stretch" flex={1} gap={2}>
          {/* Header */}
          <Flex justify="space-between" align="center" flexWrap="wrap">
            <HStack gap={2}>
              <Text fontWeight="bold" fontSize="sm">
                {authorName}
              </Text>
              <Text fontSize="xs" color="gray.500">
                {formatDate(comment.createdAt)}
              </Text>
              {comment.isEdited && (
                <Badge colorScheme="gray" fontSize="xs">
                  edited
                </Badge>
              )}
              {isAuthor && (
                <Badge colorScheme="blue" fontSize="xs">
                  you
                </Badge>
              )}
            </HStack>

            {/* Actions menu */}
            {currentUserId && (
              <HStack gap={1}>
                {isAuthor && (
                  <>
                    <Button
                      size="xs"
                      variant="ghost"
                      onClick={() => onEdit && onEdit(comment.id)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="xs"
                      variant="ghost"
                      colorScheme="red"
                      onClick={() => onDelete && onDelete(comment.id)}
                    >
                      Delete
                    </Button>
                  </>
                )}
                {!isAuthor && (
                  <Button
                    size="xs"
                    variant="ghost"
                    onClick={() => onReport && onReport(comment.id)}
                  >
                    Report
                  </Button>
                )}
              </HStack>
            )}
          </Flex>

          {/* Content */}
          <Box fontSize="sm" color="gray.800">
            {/* Render Lexical content - simplified for now */}
            <Text>{JSON.stringify(comment.content)}</Text>
          </Box>

          {/* Reactions */}
          {comment.reactions && comment.reactions.length > 0 && (
            <HStack gap={2} flexWrap="wrap">
              {comment.reactions.map((reaction, idx) => (
                <Button
                  key={idx}
                  size="xs"
                  variant="outline"
                  onClick={() => handleReaction(reaction.emoji)}
                  colorScheme={
                    reaction.users.includes(currentUserId || '') ? 'blue' : 'gray'
                  }
                >
                  {reaction.emoji} {reaction.count}
                </Button>
              ))}
            </HStack>
          )}

          {/* Action buttons */}
          <HStack gap={3} fontSize="sm">
            {/* Voting */}
            {currentUserId && (
              <HStack gap={1}>
                <IconButton
                  aria-label="Upvote"
                  size="xs"
                  variant={hasUpvoted ? 'solid' : 'ghost'}
                  colorScheme={hasUpvoted ? 'blue' : 'gray'}
                  onClick={() => handleVote('up')}
                >
                  <Text>👍</Text>
                </IconButton>
                <Text fontSize="xs" fontWeight="bold">
                  {comment.votes?.score || 0}
                </Text>
                <IconButton
                  aria-label="Downvote"
                  size="xs"
                  variant={hasDownvoted ? 'solid' : 'ghost'}
                  colorScheme={hasDownvoted ? 'red' : 'gray'}
                  onClick={() => handleVote('down')}
                >
                  <Text>👎</Text>
                </IconButton>
              </HStack>
            )}

            {/* Reply button */}
            {canReply && currentUserId && (
              <Button
                size="xs"
                variant="ghost"
                onClick={() => setShowReplyForm(!showReplyForm)}
              >
                Reply
              </Button>
            )}

            {/* Quick reactions */}
            {currentUserId && (
              <HStack gap={1}>
                {['❤️', '😂', '🙏', '👏'].map((emoji) => (
                  <IconButton
                    key={emoji}
                    aria-label={`React with ${emoji}`}
                    size="xs"
                    variant="ghost"
                    onClick={() => handleReaction(emoji)}
                  >
                    <Text>{emoji}</Text>
                  </IconButton>
                ))}
              </HStack>
            )}

            {/* Share */}
            <Button
              size="xs"
              variant="ghost"
              onClick={() => {
                navigator.clipboard.writeText(comment.id);
                // TODO: Show toast notification
              }}
            >
              Share
            </Button>
          </HStack>

          {/* Reply form */}
          {showReplyForm && (
            <Box mt={2}>
              <CommentForm
                contentType={contentType}
                contentId={contentId}
                parentId={comment.id}
                onSubmit={handleReplySubmit}
                onCancel={() => setShowReplyForm(false)}
                placeholder="Write a reply..."
              />
            </Box>
          )}

          {/* Nested replies */}
          {replies.length > 0 && (
            <Box mt={2}>
              <Button
                size="xs"
                variant="plain"
                onClick={() => setShowReplies(!showReplies)}
                mb={2}
              >
                {showReplies ? 'Hide' : 'Show'} {replies.length} {replies.length === 1 ? 'reply' : 'replies'}
              </Button>

              {showReplies && (
                <CommentReplyList
                  replies={replies}
                  contentType={contentType}
                  contentId={contentId}
                  currentUserId={currentUserId}
                  onReply={onReply}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  onVote={onVote}
                  onReact={onReact}
                  onReport={onReport}
                  maxDepth={maxDepth}
                />
              )}
            </Box>
          )}
        </VStack>
      </HStack>
    </Box>
  );
};
