"use client";
import { HStack, VStack, Text, Avatar } from "@chakra-ui/react";
import type { PayloadMedia } from "@/services/payloadContent";
import { CldImage } from "next-cloudinary";

interface MemberBadgeProps {
  name: string;
  title?: string;
  avatar?: PayloadMedia | null;
}

export function MemberBadge({ name, title, avatar }: MemberBadgeProps) {
  return (
    <HStack gap={3}>
      <Avatar.Root size="md">
        {avatar?.publicId ? (
          <CldImage
            src={avatar.publicId}
            alt={avatar.alt || name}
            fill
            style={{ objectFit: 'cover' }}
          />
        ) : avatar?.url ? (
          <Avatar.Image src={avatar.url} alt={name} />
        ) : null}
        <Avatar.Fallback>{name.slice(0, 1)}</Avatar.Fallback>
      </Avatar.Root>
      <VStack align="start" gap={0}>
        <Text fontWeight="semibold" fontSize="md" lineHeight="1.2">
          {name}
        </Text>
        {title && (
          <Text fontSize="sm" color="gray.400" lineHeight="1.2">
            {title}
          </Text>
        )}
      </VStack>
    </HStack>
  );
}
