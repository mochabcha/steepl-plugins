'use client';

import React from 'react';
import { VStack, Text } from '@chakra-ui/react';
import { CardRoot, CardBody, CardHeader } from '@/components/ui/card';

interface FilesBrowserProps {
  context: {
    ministryId?: string;
    eventId?: string;
  };
}

export function FilesBrowser({ context }: FilesBrowserProps) {
  return (
    <CardRoot>
      <CardHeader>
        <Text fontWeight="semibold">Files</Text>
      </CardHeader>
      <CardBody>
        <VStack align="center" py={8} gap={2}>
          <Text fontSize="4xl">📁</Text>
          <Text fontSize="sm" color="fg.muted" textAlign="center">
            File attachments coming soon
          </Text>
          <Text fontSize="xs" color="fg.subtle" textAlign="center">
            Share documents, PDFs, and other files with your group
          </Text>
        </VStack>
      </CardBody>
    </CardRoot>
  );
}
