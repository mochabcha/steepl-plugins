'use client';

import React from 'react';
import { VStack } from '@chakra-ui/react';
import { CommentThread } from './CommentThread';

/**
 * CommentReplyList Component
 * 
 * Renders a list of comment replies recursively.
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

interface CommentReplyListProps {
  replies: Comment[];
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

export const CommentReplyList: React.FC<CommentReplyListProps> = ({
  replies,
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
  if (!replies || replies.length === 0) {
    return null;
  }

  return (
    <VStack align="stretch" gap={0}>
      {replies.map((reply) => (
        <CommentThread
          key={reply.id}
          comment={reply}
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
      ))}
    </VStack>
  );
};
