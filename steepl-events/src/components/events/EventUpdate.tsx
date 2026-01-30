"use client";
import { Box, HStack, VStack, Text, Avatar } from "@chakra-ui/react";
import { useState } from "react";
import RichText from "@/components/payload/RichText";
import { formatDistanceToNow } from "date-fns";

interface Reaction {
  type: 'like' | 'heart' | 'question';
  users: any[];
  count: number;
}

interface EventUpdateProps {
  update: {
    id: string;
    author?: {
      name?: string;
      email?: string;
      avatar?: {
        url?: string;
      };
    };
    content: any;
    createdAt: string;
    reactions?: Reaction[];
  };
  currentUserId?: string;
}

const reactionIcons = {
  like: { emoji: '👍', label: 'Like' },
  heart: { emoji: '❤️', label: 'Heart' },
  question: { emoji: '❓', label: 'Question' },
};

export default function EventUpdate({ update, currentUserId }: EventUpdateProps) {
  const [reactions, setReactions] = useState<Reaction[]>(update.reactions || []);
  const [isReacting, setIsReacting] = useState(false);

  const authorName = update.author?.name || update.author?.email || 'Anonymous';
  const authorAvatar = update.author?.avatar?.url;
  const timeAgo = formatDistanceToNow(new Date(update.createdAt), { addSuffix: true });

  const handleReaction = async (type: 'like' | 'heart' | 'question') => {
    if (!currentUserId || isReacting) return;
    
    setIsReacting(true);
    try {
      const response = await fetch(`/api/updates/${update.id}/react`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, userId: currentUserId }),
      });

      if (response.ok) {
        const data = await response.json();
        setReactions(data.reactions || []);
      }
    } catch (error) {
      console.error('Failed to react:', error);
    } finally {
      setIsReacting(false);
    }
  };

  const getUserReaction = (): string | null => {
    if (!currentUserId) return null;
    for (const reaction of reactions) {
      const userIds = reaction.users.map((u: any) => (typeof u === 'string' ? u : u.id));
      if (userIds.includes(currentUserId)) {
        return reaction.type;
      }
    }
    return null;
  };

  const userReaction = getUserReaction();

  return (
    <Box
      bg="bg.panel"
      borderRadius="lg"
      borderWidth="1px"
      borderColor="border.default"
      p={4}
      _hover={{ borderColor: "border.emphasized" }}
      transition="border-color 0.2s"
    >
      <VStack align="stretch" gap={3}>
        {/* Author header */}
        <HStack gap={3}>
          <Avatar.Root size="md">
            {authorAvatar && <Avatar.Image src={authorAvatar} alt={authorName} />}
            <Avatar.Fallback>{authorName.slice(0, 1).toUpperCase()}</Avatar.Fallback>
          </Avatar.Root>
          <VStack align="start" gap={0} flex={1}>
            <Text textStyle="body" fontWeight="semibold" color="fg.default">
              {authorName}
            </Text>
            <Text textStyle="caption" color="fg.muted">
              {timeAgo}
            </Text>
          </VStack>
        </HStack>

        {/* Content */}
        <Box color="fg.default">
          <RichText value={update.content} />
        </Box>

        {/* Reactions bar */}
        <HStack gap={2} pt={2} borderTopWidth="1px" borderColor="border.subtle">
          {(['like', 'heart', 'question'] as const).map((type) => {
            const reaction = reactions.find((r) => r.type === type);
            const count = reaction?.count || 0;
            const isActive = userReaction === type;
            const emoji = reactionIcons[type].emoji;

            return (
              <HStack
                key={type}
                as="button"
                onClick={() => !isReacting && handleReaction(type)}
                gap={1}
                px={2}
                py={1}
                borderRadius="md"
                bg={isActive ? "bg.emphasized" : "transparent"}
                color={isActive ? "fg.default" : "fg.muted"}
                opacity={isReacting ? 0.5 : 1}
                _hover={{
                  bg: isActive ? "bg.emphasized" : "bg.subtle",
                  color: "fg.default",
                }}
                transition="all 0.2s"
                cursor={isReacting ? "not-allowed" : "pointer"}
              >
                <Text fontSize="lg">{emoji}</Text>
                {count > 0 && (
                  <Text textStyle="caption" fontWeight="medium">
                    {count}
                  </Text>
                )}
              </HStack>
            );
          })}
        </HStack>
      </VStack>
    </Box>
  );
}
