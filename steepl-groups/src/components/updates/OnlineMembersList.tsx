'use client';

import React from 'react';
import { VStack, HStack, Avatar, Text, Badge, Box } from '@chakra-ui/react';
import { CardRoot, CardBody, CardHeader } from '@/components/ui/card';

interface Member {
  id: string;
  name: string;
  avatar?: string;
  status: 'online' | 'offline';
  lastSeen?: string;
}

interface OnlineMembersListProps {
  members: Member[];
  onMemberClick?: (memberId: string) => void;
}

export function OnlineMembersList({ members, onMemberClick }: OnlineMembersListProps) {
  const onlineMembers = members.filter((m) => m.status === 'online');

  if (onlineMembers.length === 0) {
    return (
      <CardRoot>
        <CardHeader>
          <Text fontWeight="semibold">Online Members</Text>
        </CardHeader>
        <CardBody>
          <Text fontSize="sm" color="fg.muted" textAlign="center">
            No members online
          </Text>
        </CardBody>
      </CardRoot>
    );
  }

  return (
    <CardRoot>
      <CardHeader>
        <HStack justify="space-between">
          <Text fontWeight="semibold">Online Members</Text>
          <Badge colorPalette="green" size="sm">
            {onlineMembers.length}
          </Badge>
        </HStack>
      </CardHeader>
      <CardBody p={2}>
        <VStack align="stretch" gap={1}>
          {onlineMembers.map((member) => (
            <HStack
              key={member.id}
              p={2}
              borderRadius="md"
              cursor="pointer"
              _hover={{ bg: 'bg.muted' }}
              transition="background 0.2s"
              onClick={() => onMemberClick?.(member.id)}
            >
              <Box position="relative">
                <Avatar.Root size="sm">
                  <Avatar.Image
                    src={member.avatar || `/api/unsplash?type=avatar&key=${member.id}`}
                    alt={member.name}
                  />
                  <Avatar.Fallback>{member.name.slice(0, 1).toUpperCase()}</Avatar.Fallback>
                </Avatar.Root>
                <Box
                  position="absolute"
                  bottom={0}
                  right={0}
                  w="10px"
                  h="10px"
                  borderRadius="full"
                  bg="green.500"
                  borderWidth="2px"
                  borderColor="bg.panel"
                />
              </Box>
              <VStack align="start" gap={0} flex={1}>
                <Text fontSize="sm" fontWeight="medium" color="fg.default">
                  {member.name}
                </Text>
                <Text fontSize="xs" color="green.500">
                  Online
                </Text>
              </VStack>
              <Text fontSize="xs" color="fg.muted">
                💬
              </Text>
            </HStack>
          ))}
        </VStack>
      </CardBody>
    </CardRoot>
  );
}
