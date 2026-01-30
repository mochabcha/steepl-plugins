'use client';

import React from 'react';
import { HStack, Text, Box, Avatar } from '@chakra-ui/react';
import { Tooltip } from '@/components/ui/Tooltip';
import { CardRoot, CardBody, CardHeader } from '@/components/ui/card';

interface Member {
  id: string;
  name: string;
  avatar?: string;
  role?: string;
}

interface AvatarListProps {
  members: Member[];
  max?: number;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  showCount?: boolean;
  loading?: boolean;
}

export function AvatarList({ members = [], max = 10, size = 'sm', showCount = true, loading = false }: AvatarListProps) {
  const displayMembers = members.slice(0, max);
  const remainingCount = members.length - max;

  if (loading) {
    return (
      <CardRoot boxShadow="md" borderRadius="xl">
        <CardBody>
          <Text fontSize="sm" color="fg.muted">
            No members yet
          </Text>
        </CardBody>
      </CardRoot>
    );
  }

  if (members.length === 0) {
    return (
      <CardRoot boxShadow="md" borderRadius="xl">
        <CardBody>
          <Text fontSize="sm" color="fg.muted">
            No members yet
          </Text>
        </CardBody>
      </CardRoot>
    );
  }

  return (
    <CardRoot boxShadow="md" borderRadius="xl">
      <CardHeader>
        <HStack gap={-2}>
          {displayMembers.map((member) => (
            <Tooltip key={member.id} content={member.name}>
              <Avatar.Root
                size={size}
                borderWidth="2px"
                borderColor="bg.panel"
                cursor="pointer"
                _hover={{ transform: 'scale(1.1)', zIndex: 10 }}
                transition="transform 0.2s"
              >
                <Avatar.Image 
                  src={member.avatar || `/api/unsplash?type=avatar&key=${member.id}`}
                  alt={member.name}
                />
                <Avatar.Fallback>{member.name.slice(0, 1).toUpperCase()}</Avatar.Fallback>
              </Avatar.Root>
            </Tooltip>
          ))}
          {remainingCount > 0 && showCount && (
            <Box
              as="span"
              display="inline-flex"
              alignItems="center"
              justifyContent="center"
              w={size === 'xs' ? '24px' : size === 'sm' ? '32px' : size === 'md' ? '40px' : '48px'}
              h={size === 'xs' ? '24px' : size === 'sm' ? '32px' : size === 'md' ? '40px' : '48px'}
              borderRadius="full"
              bg="bg.muted"
              borderWidth="2px"
              borderColor="bg.panel"
              fontSize={size === 'xs' ? 'xs' : 'sm'}
              fontWeight="semibold"
              color="fg.muted"
            >
              +{remainingCount}
            </Box>
          )}
        </HStack>
      </CardHeader>
    </CardRoot>
  );
}
