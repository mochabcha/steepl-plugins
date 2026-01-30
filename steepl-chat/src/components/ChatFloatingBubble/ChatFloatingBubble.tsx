'use client';

import React, { useState, useEffect } from 'react';
import { Box, IconButton, Badge, useDisclosure } from '@chakra-ui/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCommentDots, faSearch } from '@fortawesome/free-solid-svg-icons';
import { ChatDrawer } from '../../../organisms/community/ChatDrawer';
import { useRouter } from 'next/navigation';

/**
 * ChatFloatingBubble Component
 * 
 * Floating chat bubble in bottom right corner that opens the chat drawer.
 * Shows unread message count badge.
 */

interface User {
  id: string;
  email: string;
  profile?: {
    displayName?: string;
    avatar?: {
      url: string;
    };
  };
  presence?: {
    isOnline: boolean;
    status: string;
  };
}

interface ChatFloatingBubbleProps {
  currentUser?: User;
  unreadCount?: number;
}

export const ChatFloatingBubble: React.FC<ChatFloatingBubbleProps> = ({
  currentUser,
  unreadCount = 0,
}) => {
  const { open, onOpen, onClose } = useDisclosure();
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  // Listen for custom events to open chat with specific user
  useEffect(() => {
    const handleOpenChatDrawer = (event: CustomEvent) => {
      setSelectedUserId(event.detail.userId);
      onOpen();
    };

    window.addEventListener('openChatDrawer', handleOpenChatDrawer as EventListener);
    return () => {
      window.removeEventListener('openChatDrawer', handleOpenChatDrawer as EventListener);
    };
  }, [onOpen]);

  // Show drawer for all users - authenticated see full chat, unauthenticated see admins only
  const handleClick = () => {
    if (open) {
      onClose();
      setSelectedUserId(null); // Clear selected user when closing
    } else {
      onOpen();
    }
  };

  return (
    <>
      {/* Floating bubble */}
      <Box
        position="fixed"
        bottom={{ base: 24, md: 8 }}
        right={8}
        zIndex={1000}
      >
        <Box position="relative">
          <IconButton
            aria-label="Open chat and search"
            size="xl"
            colorPalette="brand"
            borderRadius="full"
            boxShadow="lg"
            onClick={handleClick}
            w={16}
            h={16}
            _hover={{
              transform: 'scale(1.05)',
              boxShadow: 'xl',
            }}
            transition="all 0.2s"
          >
            <FontAwesomeIcon icon={faCommentDots} size="lg" />
          </IconButton>
          
          {unreadCount > 0 && (
            <Badge
              position="absolute"
              top={-1}
              right={-1}
              colorScheme="red"
              borderRadius="full"
              fontSize="xs"
              minW={5}
              h={5}
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              {unreadCount > 99 ? '99+' : unreadCount}
            </Badge>
          )}
        </Box>
      </Box>

      {/* Chat drawer - for all users */}
      <ChatDrawer
        isOpen={open}
        onClose={() => {
          onClose();
          setSelectedUserId(null);
        }}
        currentUser={currentUser}
        selectedUserId={selectedUserId}
      />
    </>
  );
};
