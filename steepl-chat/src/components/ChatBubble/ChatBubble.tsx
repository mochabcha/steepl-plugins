'use client';

import React from 'react';
import { Box, HStack, Text, Avatar, VStack } from '@chakra-ui/react';

/**
 * ChatBubble Component
 * 
 * Individual chat message bubble with sender info and timestamp.
 */

interface User {
  id: string;
  email: string;
  name?: string;
  profile?: {
    displayName?: string;
    avatar?: {
      url: string;
    };
  };
}

interface Message {
  id: string;
  sender: User | string;
  recipient: User | string;
  message: string;
  createdAt: string;
  isRead: boolean;
  messageType: string;
  attachment?: any;
  isEdited?: boolean;
}

interface ChatBubbleProps {
  message: Message;
  isOwn: boolean;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ message, isOwn }) => {
  const sender = typeof message.sender === 'object' ? message.sender : null;
  const senderName = sender?.profile?.displayName || sender?.name || sender?.email || 'Unknown';
  const avatarUrl = sender?.profile?.avatar?.url;

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <HStack
      align="flex-end"
      justify={isOwn ? 'flex-end' : 'flex-start'}
      gap={3}
      w="full"
    >
      {!isOwn && (
        <Avatar.Root size="sm" bg="brand.500" color="white">
          <Avatar.Image src={avatarUrl} alt={senderName} />
          <Avatar.Fallback>{senderName.slice(0, 1).toUpperCase()}</Avatar.Fallback>
        </Avatar.Root>
      )}

      <VStack
        align={isOwn ? 'flex-end' : 'flex-start'}
        gap={1}
        maxW="70%"
      >
        {!isOwn && (
          <Text textStyle="caption" color="fg.muted" px={1} fontWeight="medium" textTransform="uppercase" letterSpacing="widest">
            {senderName}
          </Text>
        )}
        
        <Box
          bg={isOwn ? 'brand.500' : 'surface.subtle'}
          color={isOwn ? 'white' : 'fg.default'}
          px={4}
          py={3}
          borderRadius="xl"
          borderBottomRightRadius={isOwn ? 'sm' : 'xl'}
          borderBottomLeftRadius={isOwn ? 'xl' : 'sm'}
          boxShadow="md"
        >
          <Text textStyle="bodySmall" whiteSpace="pre-wrap">
            {message.message}
          </Text>
        </Box>

        <HStack gap={2} px={2}>
          <Text textStyle="caption" color="fg.muted">
            {formatTime(message.createdAt)}
          </Text>
          {isOwn && (
            <Text textStyle="caption" color="fg.muted">
              {message.isRead ? '✓✓' : '✓'}
            </Text>
          )}
          {message.isEdited && (
            <Text textStyle="caption" color="fg.muted">
              edited
            </Text>
          )}
        </HStack>
      </VStack>

      {isOwn && (
        <Avatar.Root size="sm" bg="brand.500" color="white">
          <Avatar.Image src={avatarUrl} alt={senderName} />
          <Avatar.Fallback>{senderName.slice(0, 1).toUpperCase()}</Avatar.Fallback>
        </Avatar.Root>
      )}
    </HStack>
  );
};
