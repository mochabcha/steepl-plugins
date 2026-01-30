'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Box,
  Drawer,
  VStack,
  HStack,
  Text,
  Input,
  IconButton,
  Avatar,
  Badge,
  Tabs,
  Button,
  Spinner,
  Link,
} from '@chakra-ui/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faComments, faUsers, faRobot, faMagnifyingGlass, faPaperPlane, faArrowLeft, faXmark, faHouse, faCircleQuestion } from '@fortawesome/free-solid-svg-icons';
import { useToaster } from '@/components/ui/Toaster';
import { ChatBubble } from '@/components/molecules/community/ChatBubble/ChatBubble';
import { UserDirectory } from '@/components/organisms/community/UserDirectory';
import type { RevSearchHit } from '@/domain/rev';

/**
 * ChatDrawer Component
 * 
 * Side drawer for chat interface with:
 * - Conversation list
 * - Active chat view
 * - User directory
 * - RevSearch tab (conversational search)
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
    isOnline?: boolean;
    lastSeen?: string;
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
}

interface Conversation {
  userId: string;
  user: User;
  lastMessage?: Message;
  unreadCount: number;
}

interface ChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser?: User;
  selectedUserId?: string | null;
}

export const ChatDrawer: React.FC<ChatDrawerProps> = ({
  isOpen,
  onClose,
  currentUser,
  selectedUserId,
}) => {
  const [activeTab, setActiveTab] = useState(0);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversation, setActiveConversation] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [messageInput, setMessageInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const toast = useToaster();
  const [revQuery, setRevQuery] = useState('');
  const [revResults, setRevResults] = useState<RevSearchHit[]>([]);
  const [revLoading, setRevLoading] = useState(false);
  const [revError, setRevError] = useState<string | null>(null);

  // Load conversations
  const loadConversations = useCallback(async () => {
    if (!currentUser?.id) {
      // Unauthenticated users have no conversations
      setConversations([]);
      return;
    }

    try {
      // Get all messages for current user
      const response = await fetch(
        `/api/chats?or[0][sender][equals]=${currentUser.id}&or[1][recipient][equals]=${currentUser.id}&sort=-createdAt&limit=100`
      );
      const data = await response.json();

      // Group by conversation
      const conversationMap = new Map<string, Conversation>();

      for (const msg of data.docs || []) {
        const senderId = typeof msg.sender === 'object' ? msg.sender.id : msg.sender;
        const recipientId = typeof msg.recipient === 'object' ? msg.recipient.id : msg.recipient;
        const otherUserId = senderId === currentUser.id ? recipientId : senderId;
        const otherUser = senderId === currentUser.id ? msg.recipient : msg.sender;

        if (!conversationMap.has(otherUserId)) {
          conversationMap.set(otherUserId, {
            userId: otherUserId,
            user: otherUser,
            lastMessage: msg,
            unreadCount: 0,
          });
        }

        // Count unread messages
        if (!msg.isRead && recipientId === currentUser.id) {
          const conv = conversationMap.get(otherUserId)!;
          conv.unreadCount++;
        }
      }

      setConversations(Array.from(conversationMap.values()));
    } catch (error) {
      console.error('Error loading conversations:', error);
    }
  }, [currentUser?.id]);

  useEffect(() => {
    if (isOpen) {
      loadConversations();
      // Poll for new messages every 10 seconds (only if authenticated)
      if (currentUser?.id) {
        const interval = setInterval(loadConversations, 10000);
        return () => clearInterval(interval);
      }
    }
  }, [isOpen, currentUser?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Handle selectedUserId from external trigger
  useEffect(() => {
    if (selectedUserId && isOpen) {
      handleUserSelect(selectedUserId);
    }
  }, [selectedUserId, isOpen]);

  // Load messages when conversation changes
  const markMessagesAsRead = useCallback(async (senderId: string) => {
    try {
      // Update unread messages
      const unreadMessages = messages.filter(
        (msg) =>
          !msg.isRead &&
          (typeof msg.sender === 'object' ? msg.sender.id : msg.sender) === senderId
      );

      for (const msg of unreadMessages) {
        await fetch(`/api/chats/${msg.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            isRead: true,
            readAt: new Date().toISOString(),
          }),
        });
      }
    } catch (error) {
      console.error('Error marking messages as read:', error);
    }
  }, [messages]);

  const loadMessages = useCallback(
    async (userId: string) => {
      if (!currentUser?.id) return;

      setIsLoadingMessages(true);
      try {
        const conversationId = [currentUser.id, userId].sort().join('_');
        const response = await fetch(
          `/api/chats?where[conversationId][equals]=${conversationId}&sort=createdAt&limit=100`
        );
        const data = await response.json();
        setMessages(data.docs || []);

        // Mark messages as read
        await markMessagesAsRead(userId);
      } catch (error) {
        console.error('Error loading messages:', error);
      } finally {
        setIsLoadingMessages(false);
      }
    },
    [currentUser?.id, markMessagesAsRead]
  );

  useEffect(() => {
    if (activeConversation) {
      loadMessages(activeConversation);
      // Poll for new messages in active conversation every 5 seconds
      const interval = setInterval(() => loadMessages(activeConversation), 5000);
      return () => clearInterval(interval);
    }
  }, [activeConversation]); // eslint-disable-line react-hooks/exhaustive-deps

  // Scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  const sendMessage = async () => {
    if (!messageInput.trim() || !activeConversation) return;

    setIsSending(true);
    try {
      const response = await fetch('/api/chats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender: currentUser?.id,
          recipient: activeConversation,
          message: messageInput,
          messageType: 'text',
        }),
      });

      if (!response.ok) throw new Error('Failed to send message');

      setMessageInput('');
      await loadMessages(activeConversation);
      
      toast({
        title: 'Message sent',
        status: 'success',
        timeout: 2000,
      });
    } catch (error) {
      console.error('Error sending message:', error);
      toast({
        title: 'Failed to send message',
        status: 'error',
        timeout: 3000,
      });
    } finally {
      setIsSending(false);
    }
  };

  const [activeUser, setActiveUser] = useState<User | null>(null);

  const handleUserSelect = async (userId: string) => {
    setActiveConversation(userId);
    setActiveTab(0); // Switch to messages tab
    
    // Find user in conversations first
    const existingUser = conversations.find((c) => c.userId === userId)?.user;
    if (existingUser) {
      setActiveUser(existingUser);
    } else {
      // Fetch user data from members API
      try {
        const response = await fetch(`/api/members`);
        const data = await response.json();
        const user = data.docs?.find((u: User) => u.id === userId);
        if (user) {
          setActiveUser(user);
        }
      } catch (error) {
        console.error('Error fetching user:', error);
      }
    }
  };

  const performRevSearch = useCallback(async () => {
    if (!revQuery.trim()) {
      setRevResults([]);
      return;
    }
    setRevLoading(true);
    setRevError(null);
    try {
      const response = await fetch('/api/rev/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ q: revQuery }),
      });
      if (!response.ok) {
        throw new Error('Failed to search Rev');
      }
      const data = await response.json();
      setRevResults(data.hits || []);
    } catch (error: any) {
      setRevError(error?.message || 'Search failed');
    } finally {
      setRevLoading(false);
    }
  }, [revQuery]);

  useEffect(() => {
    if (!isOpen) {
      setRevQuery('');
      setRevResults([]);
      setRevError(null);
    }
  }, [isOpen]);

  return (
    <>
      {isOpen && (
        <Box
          position="fixed"
          bottom={{ base: 0, md: 24 }}
          right={{ base: 0, md: 8 }}
          w={{ base: '100%', md: '400px' }}
          h={{ base: '100vh', md: '600px' }}
          bg="bg.canvas"
          color="text.default"
          borderWidth={{ base: 0, md: '1px' }}
          borderColor="border.default"
          borderRadius={{ base: 0, md: '16px' }}
          boxShadow="2xl"
          zIndex={1001}
          display="flex"
          flexDirection="column"
          overflow="hidden"
        >
          {/* Header */}
          <Box 
            borderBottomWidth="1px" 
            borderColor="border.default" 
            bg="bg.canvas"
            p={4}
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <HStack gap={2}>
              {activeConversation && (
                <IconButton
                  aria-label="Back"
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setActiveConversation(null);
                    setActiveUser(null);
                  }}
                >
                  <FontAwesomeIcon icon={faArrowLeft} />
                </IconButton>
              )}
              <Text fontSize="xl" fontWeight="bold" color="text.default">
                {activeConversation && activeUser 
                  ? activeUser.profile?.displayName || activeUser.name || activeUser.email
                  : activeConversation 
                  ? 'Loading...'
                  : ['Conversations', 'Directory', 'Help'][activeTab]}
              </Text>
            </HStack>
            <IconButton
              aria-label="Close"
              size="sm"
              variant="ghost"
              onClick={onClose}
            >
              <FontAwesomeIcon icon={faXmark} />
            </IconButton>
          </Box>

          {/* Body */}
          <Box flex={1} overflow="hidden" bg="bg.canvas">
          {activeConversation ? (
            // Active conversation view
            <VStack h="full" gap={0}>
              {/* Messages */}
              <Box flex={1} w="full" overflowY="auto" p={4}>
                <VStack align="stretch" gap={2}>
                  {messages.map((msg) => (
                    <ChatBubble
                      key={msg.id}
                      message={msg}
                      isOwn={
                        (typeof msg.sender === 'object' ? msg.sender.id : msg.sender) ===
                        currentUser?.id
                      }
                    />
                  ))}
                  <div ref={messagesEndRef} />
                </VStack>
              </Box>

              {/* Input */}
              <Box w="full" p={4} borderTopWidth="1px" borderColor={{ base: 'gray.200', _dark: 'gray.700' }} bg={{ base: 'white', _dark: 'gray.900' }}>
                <HStack>
                  <Input
                    value={messageInput}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setMessageInput(e.target.value)}
                    placeholder="Type a message..."
                    bg={{ base: 'white', _dark: 'gray.800' }}
                    borderColor={{ base: 'gray.300', _dark: 'gray.600' }}
                    color={{ base: 'gray.900', _dark: 'gray.100' }}
                    _placeholder={{ color: { base: 'gray.400', _dark: 'gray.500' } }}
                    onKeyPress={(e: React.KeyboardEvent<HTMLInputElement>) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        sendMessage();
                      }
                    }}
                  />
                  <IconButton
                    aria-label="Send"
                    colorScheme="brand"
                    onClick={sendMessage}
                    loading={isSending}
                  >
                    <FontAwesomeIcon icon={faPaperPlane} />
                  </IconButton>
                </HStack>
              </Box>
            </VStack>
          ) : (
            // Tabs view (controlled by bottom nav)
            <Box h="full">
              {activeTab === 0 && (
                // Conversations
                <Box p={0} h="full" overflowY="auto" bg="bg.canvas">
                  <VStack align="stretch" gap={0}>
                    {conversations.length === 0 ? (
                      <Box p={8} textAlign="center">
                        <Text color="text.muted" fontSize="sm">
                          {!currentUser 
                            ? "Sign in to view your conversations" 
                            : "No conversations yet"}
                        </Text>
                        <Button
                          mt={4}
                          size="sm"
                          onClick={() => setActiveTab(1)}
                        >
                          {!currentUser ? "Contact church staff" : "Start a conversation"}
                        </Button>
                      </Box>
                    ) : (
                      conversations.map((conv) => (
                        <HStack
                          key={conv.userId}
                          p={4}
                          cursor="pointer"
                          _hover={{ bg: 'surface.subtle' }}
                          onClick={() => handleUserSelect(conv.userId)}
                        >
                          <Avatar.Root size="md">
                            <Avatar.Image 
                              src={conv.user.profile?.avatar?.url} 
                              alt={conv.user.profile?.displayName || conv.user.name || conv.user.email} 
                            />
                            <Avatar.Fallback>
                              {(conv.user.profile?.displayName || conv.user.name || conv.user.email).slice(0, 1)}
                            </Avatar.Fallback>
                          </Avatar.Root>
                          <VStack align="start" flex={1} gap={1}>
                            <HStack justify="space-between" w="full">
                              <Text fontWeight="semibold" fontSize="sm" color="text.default">
                                {conv.user.profile?.displayName || conv.user.name || conv.user.email}
                              </Text>
                              {conv.unreadCount > 0 && (
                                <Badge colorScheme="blue">{conv.unreadCount}</Badge>
                              )}
                            </HStack>
                            {conv.lastMessage && (
                              <Text fontSize="xs" color="text.muted" lineClamp={1}>
                                {conv.lastMessage.message}
                              </Text>
                            )}
                          </VStack>
                        </HStack>
                      ))
                    )}
                  </VStack>
                </Box>
              )}

              {activeTab === 1 && (
                // User Directory
                <Box p={0} h="full" bg="bg.canvas">
                  <UserDirectory
                    currentUserId={currentUser?.id}
                    onUserSelect={handleUserSelect}
                    showHeading={false}
                  />
                </Box>
              )}

              {activeTab === 2 && (
                // RevSearch / Help
                <Box p={4} h="full" overflowY="auto" bg="bg.canvas">
                  <VStack align="stretch" gap={4}>
                    <HStack gap={2} align="start">
                      <Input
                        value={revQuery}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setRevQuery(e.target.value)}
                        placeholder="Search sermons or notes..."
                        bg="surface.subtle"
                        borderColor="border.default"
                        color="text.default"
                        _placeholder={{ color: 'text.muted' }}
                        onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            performRevSearch();
                          }
                        }}
                      />
                      <Button
                        colorScheme="brand"
                        onClick={performRevSearch}
                        loading={revLoading}
                        disabled={!revQuery.trim()}
                      >
                        <FontAwesomeIcon icon={faMagnifyingGlass} style={{ marginRight: '8px' }} />
                        Search
                      </Button>
                    </HStack>
                    {revError ? (
                      <Box borderWidth="1px" borderColor="border.default" bg="surface.subtle" color="red.500" p={3} borderRadius="md">
                        <Text fontSize="sm">{revError}</Text>
                      </Box>
                    ) : null}
                    {revLoading ? (
                      <VStack py={6}>
                        <Spinner size="sm" color="brand.500" />
                        <Text fontSize="xs" color="text.muted">Searching Rev…</Text>
                      </VStack>
                    ) : (
                      <VStack align="stretch" gap={3}>
                        {revResults.length === 0 && !revError && revQuery.trim() ? (
                          <Text fontSize="sm" color="text.muted">
                            No matches found yet. Try another phrase or scripture reference.
                          </Text>
                        ) : null}
                        {revResults.map((hit, index) => (
                          <Box key={`${hit.kind}-${index}`} borderWidth="1px" borderRadius="lg" borderColor="border.default" p={3} bg="surface.subtle">
                            <VStack align="stretch" gap={1}>
                              <HStack justify="space-between">
                                <Badge colorScheme={hit.kind === 'sermon' ? 'blue' : 'green'} textTransform="capitalize">
                                  {hit.kind}
                                </Badge>
                                {hit.kind === 'sermon' && 'date' in hit ? (
                                  <Text fontSize="xs" color="text.muted">
                                    {new Date(hit.date).toLocaleDateString()}
                                  </Text>
                                ) : null}
                              </HStack>
                              <Link
                                href={hit.kind === 'sermon' ? `/sermons/${hit.slug}` : `/sermon-notes/${hit.path?.split('/').pop()?.replace('.mdx', '')}`}
                                fontWeight="semibold"
                                color="brand.500"
                              >
                                {'title' in hit ? hit.title : 'View result'}
                              </Link>
                              {'scriptures' in hit && hit.scriptures?.length ? (
                                <Text fontSize="xs" color="text.muted">
                                  Scriptures: {hit.scriptures.join(', ')}
                                </Text>
                              ) : null}
                              {'scriptureRefs' in hit && hit.scriptureRefs?.length ? (
                                <Text fontSize="xs" color="text.muted">
                                  Scriptures: {hit.scriptureRefs.join(', ')}
                                </Text>
                              ) : null}
                            </VStack>
                          </Box>
                        ))}
                      </VStack>
                    )}
                  </VStack>
                </Box>
              )}
            </Box>
          )}
          </Box>

          {/* Bottom Navigation Bar */}
          {!activeConversation && (
            <Box
              borderTopWidth="1px"
              borderColor="border.default"
              bg="surface.subtle"
              py={3}
            >
              <HStack justify="space-around" px={2} gap={0}>
                <VStack
                  gap={1.5}
                  cursor="pointer"
                  onClick={() => setActiveTab(0)}
                  color={activeTab === 0 ? 'brand.500' : 'text.muted'}
                  _hover={{ color: 'brand.500' }}
                  transition="all 0.2s"
                  flex={1}
                  py={2}
                  borderRadius="md"
                  _active={{ bg: 'surface.tonal' }}
                  alignItems="center"
                  justifyContent="center"
                >
                  <Box fontSize="xl">
                    <FontAwesomeIcon icon={faComments} />
                  </Box>
                  <Text fontSize="xs" fontWeight={activeTab === 0 ? 'semibold' : 'normal'} lineHeight="1">
                    Messages
                  </Text>
                </VStack>
                <VStack
                  gap={1.5}
                  cursor="pointer"
                  onClick={() => setActiveTab(1)}
                  color={activeTab === 1 ? 'brand.500' : 'text.muted'}
                  _hover={{ color: 'brand.500' }}
                  transition="all 0.2s"
                  flex={1}
                  py={2}
                  borderRadius="md"
                  _active={{ bg: 'surface.tonal' }}
                  alignItems="center"
                  justifyContent="center"
                >
                  <Box fontSize="xl">
                    <FontAwesomeIcon icon={faUsers} />
                  </Box>
                  <Text fontSize="xs" fontWeight={activeTab === 1 ? 'semibold' : 'normal'} lineHeight="1">
                    Directory
                  </Text>
                </VStack>
                <VStack
                  gap={1.5}
                  cursor="pointer"
                  onClick={() => setActiveTab(2)}
                  color={activeTab === 2 ? 'brand.500' : 'text.muted'}
                  _hover={{ color: 'brand.500' }}
                  transition="all 0.2s"
                  flex={1}
                  py={2}
                  borderRadius="md"
                  _active={{ bg: 'surface.tonal' }}
                  alignItems="center"
                  justifyContent="center"
                >
                  <Box fontSize="xl">
                    <FontAwesomeIcon icon={faCircleQuestion} />
                  </Box>
                  <Text fontSize="xs" fontWeight={activeTab === 2 ? 'semibold' : 'normal'} lineHeight="1">
                    Help
                  </Text>
                </VStack>
              </HStack>
            </Box>
          )}
        </Box>
      )}
    </>
  );
};
