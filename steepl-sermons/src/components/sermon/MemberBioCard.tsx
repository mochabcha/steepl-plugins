"use client";
import { Box, HStack, Avatar, VStack, Text, Heading } from "@chakra-ui/react";
import type { PayloadMedia } from "@/services/payloadContent";
import { CldImage } from "next-cloudinary";
import RichText from "@/components/payload/RichText";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";

interface MemberBioCardProps {
  name: string;
  title?: string;
  avatar?: PayloadMedia | null;
  bio?: SerializedEditorState | string | null;
}

export function MemberBioCard({ name, title, avatar, bio }: MemberBioCardProps) {
  return (
    <Box
      p={6}
      borderRadius="lg"
      bg="gray.800"
      borderWidth="1px"
      borderColor="gray.700"
      maxW="reader"
      mx="auto"
    >
      <HStack gap={4} align="start">
        <Avatar.Root size="xl" flexShrink={0}>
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
        <VStack align="start" gap={2} flex={1}>
          <Box>
            <Heading size="md" mb={0}>
              {name}
            </Heading>
            {title && (
              <Text fontSize="sm" color="gray.400">
                {title}
              </Text>
            )}
          </Box>
          {bio && (
            <Box color="gray.300" fontSize="sm">
              {typeof bio === 'string' ? (
                <Text>{bio}</Text>
              ) : (
                <RichText value={bio} className="prose prose-sm prose-invert" />
              )}
            </Box>
          )}
        </VStack>
      </HStack>
    </Box>
  );
}
