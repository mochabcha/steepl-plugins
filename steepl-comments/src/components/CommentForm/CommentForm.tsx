'use client';

import React, { useState, useRef } from 'react';
import { Box, Button, Textarea, VStack, HStack, Text, Avatar } from '@chakra-ui/react';
import { useToaster } from '@/components/ui/Toaster';

/**
 * CommentForm Component
 * 
 * Form for creating new comments or replies.
 * Supports @mentions with user lookup.
 */

interface CommentFormProps {
  contentType: string;
  contentId: string;
  parentId?: string;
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
  onSubmit?: () => void;
  onCancel?: () => void;
  placeholder?: string;
}

export const CommentForm: React.FC<CommentFormProps> = ({
  contentType,
  contentId,
  parentId,
  blockId,
  currentUser,
  onSubmit,
  onCancel,
  placeholder = 'Write a comment...',
}) => {
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showMentionSuggestions, setShowMentionSuggestions] = useState(false);
  const [mentionQuery, setMentionQuery] = useState('');
  const [mentionSuggestions, setMentionSuggestions] = useState<any[]>([]);
  const [cursorPosition, setCursorPosition] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const toast = useToaster();

  // Handle textarea change and detect @mentions
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    const cursorPos = e.target.selectionStart;
    
    setContent(value);
    setCursorPosition(cursorPos);

    // Detect @mention
    const textBeforeCursor = value.substring(0, cursorPos);
    const mentionMatch = textBeforeCursor.match(/@(\w*)$/);
    
    if (mentionMatch) {
      const query = mentionMatch[1];
      setMentionQuery(query);
      setShowMentionSuggestions(true);
      searchUsers(query);
    } else {
      setShowMentionSuggestions(false);
      setMentionSuggestions([]);
    }
  };

  // Search members for mentions
  const searchUsers = async (query: string) => {
    try {
      const response = await fetch(
        `/api/members?where[or][0][email][contains]=${query}&where[or][1][name][contains]=${query}&where[or][2][profile.displayName][contains]=${query}&limit=5`
      );
      const data = await response.json();
      setMentionSuggestions(data.docs || []);
    } catch (error) {
      console.error('Error searching users:', error);
    }
  };

  // Insert mention
  const insertMention = (user: any) => {
    const displayName = user.profile?.displayName || user.name || user.email;
    const textBeforeCursor = content.substring(0, cursorPosition);
    const textAfterCursor = content.substring(cursorPosition);
    
    // Replace @query with @displayName
    const newTextBefore = textBeforeCursor.replace(/@\w*$/, `@${displayName} `);
    const newContent = newTextBefore + textAfterCursor;
    
    setContent(newContent);
    setShowMentionSuggestions(false);
    setMentionSuggestions([]);
    
    // Focus back on textarea
    if (textareaRef.current) {
      textareaRef.current.focus();
      const newCursorPos = newTextBefore.length;
      textareaRef.current.setSelectionRange(newCursorPos, newCursorPos);
    }
  };

  // Extract mentions from content
  const extractMentions = () => {
    const mentionRegex = /@(\w+)/g;
    const mentions: Array<{ user: string; position: number }> = [];
    let match;

    while ((match = mentionRegex.exec(content)) !== null) {
      // Find user by display name or email
      // This is simplified - in production, you'd need to match against actual users
      mentions.push({
        user: match[1], // This should be user ID in production
        position: match.index,
      });
    }

    return mentions;
  };

  // Submit comment
  const handleSubmit = async () => {
    if (!content.trim()) {
      toast({
        title: 'Comment is empty',
        status: 'warning',
        timeout: 3000,
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const mentions = extractMentions();
      
      const response = await fetch('/api/comments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contentType,
          contentId,
          parentId,
          blockId,
          content: {
            root: {
              type: 'root',
              children: [
                {
                  type: 'paragraph',
                  children: [
                    {
                      type: 'text',
                      text: content,
                    },
                  ],
                },
              ],
            },
          },
          mentions: mentions.length > 0 ? mentions : undefined,
          author: currentUser?.id,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to post comment');
      }

      toast({
        title: 'Comment posted',
        status: 'success',
        timeout: 3000,
      });

      setContent('');
      if (onSubmit) onSubmit();
    } catch (error) {
      console.error('Error posting comment:', error);
      toast({
        title: 'Error posting comment',
        description: 'Please try again.',
        status: 'error',
        timeout: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const authorName = currentUser?.profile?.displayName || currentUser?.email || 'You';
  const avatarUrl = currentUser?.profile?.avatar?.url;

  return (
    <Box position="relative">
      <VStack align="stretch" gap={3}>
        <HStack align="start" gap={3}>
          <Avatar.Root size="sm" bg="brand.500">
            <Avatar.Image src={avatarUrl} alt={authorName} />
            <Avatar.Fallback>{authorName.slice(0, 1)}</Avatar.Fallback>
          </Avatar.Root>

          <VStack align="stretch" flex={1} gap={2}>
            <Textarea
              ref={textareaRef}
              value={content}
              onChange={handleChange}
              placeholder={placeholder}
              minH="80px"
              resize="vertical"
              fontSize="sm"
            />

            {/* Mention suggestions */}
            {showMentionSuggestions && mentionSuggestions.length > 0 && (
              <Box
                position="absolute"
                top="100%"
                left={0}
                right={0}
                bg="surface.subtle"
                border="1px solid"
                borderColor="border.default"
                borderRadius="md"
                zIndex="dropdown"
                boxShadow="lg"
                maxH="200px"
                overflowY="auto"
              >
                <VStack align="stretch" gap={0}>
                  {mentionSuggestions.map((user) => (
                    <HStack
                      key={user.id}
                      p={2}
                      cursor="pointer"
                      _hover={{ bg: 'bg.hover' }}
                      onClick={() => insertMention(user)}
                    >
                      <Avatar.Root size="xs">
                        <Avatar.Image 
                          src={user.profile?.avatar?.url} 
                          alt={user.profile?.displayName || user.name || user.email} 
                        />
                        <Avatar.Fallback>
                          {(user.profile?.displayName || user.name || user.email).slice(0, 1).toUpperCase()}
                        </Avatar.Fallback>
                      </Avatar.Root>
                      <VStack align="start" gap={0}>
                        <Text fontSize="sm" fontWeight="medium">
                          {user.profile?.displayName || user.name || user.email}
                        </Text>
                        {(user.profile?.displayName || user.name) && (
                          <Text fontSize="xs" color="gray.500">
                            {user.email}
                          </Text>
                        )}
                      </VStack>
                    </HStack>
                  ))}
                </VStack>
              </Box>
            )}

            <HStack justify="space-between">
              <Text fontSize="xs" color="gray.500">
                Tip: Use @ to mention someone
              </Text>

              <HStack gap={2}>
                {onCancel && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={onCancel}
                    disabled={isSubmitting}
                  >
                    Cancel
                  </Button>
                )}
                <Button
                  size="sm"
                  colorScheme="brand"
                  onClick={handleSubmit}
                  loading={isSubmitting}
                  loadingText="Posting..."
                >
                  {parentId ? 'Reply' : 'Comment'}
                </Button>
              </HStack>
            </HStack>
          </VStack>
        </HStack>
      </VStack>
    </Box>
  );
};
