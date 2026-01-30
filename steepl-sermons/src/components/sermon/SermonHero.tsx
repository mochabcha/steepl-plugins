"use client";
import { Box, HStack, VStack, chakra, Text } from "@chakra-ui/react";
import type { PayloadSermon } from "@/services/payloadContent";
import { getImageUrl, getImageAlt } from "@/lib/getImageUrl";
import { CldImage } from "next-cloudinary";
import type { PayloadMedia } from "@/services/payloadContent";
import RichText from "@/components/payload/RichText";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import { TypeStack } from "@/components/cms/shared/TypeStack";
import { CTAButton } from "@/components/cms/shared/CTAButton";
import { MemberBadge } from "@/components/organisms/sermon/MemberBadge";
import { formatDate } from "@/lib/date";

const HeroImage = chakra("img");

type SermonWithMedia = PayloadSermon & {
  summaryRich?: SerializedEditorState | string | null;
};

function getSubtitleText(summary?: SerializedEditorState | string | null): string | undefined {
  if (!summary) return undefined;
  if (typeof summary === 'string') return summary;
  // For rich text, we'll just show it in the TypeStack subtitle
  // You could extract plain text here if needed
  return undefined;
}

export default function SermonHero({ sermon }: { sermon: SermonWithMedia }) {
  const heroMedia = sermon.heroMedia;
  const imageUrl = getImageUrl(heroMedia, 'sermon', sermon.id);
  const alt = getImageAlt(heroMedia, `${sermon.title} – sermon image`);

  return (
    <Box position="relative" borderRadius="2xl" overflow="hidden" boxShadow="2xl" h={{ base: '45dvh', md: '50dvh' }}>
      <Box position="absolute" inset={0}>
        {heroMedia?.publicId ? (
          <CldImage
            src={heroMedia.publicId}
            alt={alt}
            fill
            priority={false}
            style={{ objectFit: 'cover' }}
          />
        ) : (
          <HeroImage src={imageUrl} alt={alt} position="absolute" inset={0} w="100%" h="100%" objectFit="cover" />
        )}
      </Box>
      {/* gradient bottom overlay */}
      <Box
        position="absolute"
        bottom={0}
        left={0}
        right={0}
        h={{ base: '55%', md: '60%' }}
        backgroundImage="linear-gradient(to top, rgba(7, 10, 21, 0.92) 0%, rgba(7, 10, 21, 0.75) 45%, rgba(7, 10, 21, 0.1) 100%)"
        pointerEvents="none"
      />
      <VStack 
        position="absolute" 
        bottom={0} 
        left={0} 
        right={0} 
        align="start" 
        gap={4} 
        p={{ base: 4, md: 6 }} 
        zIndex={1}
        css={{
          '& h1, & h2, & h3, & h4, & h5, & h6': {
            color: 'white !important',
          },
          '& p, & span': {
            color: 'white',
          },
        }}
      >
        <TypeStack
          eyebrow="LATEST SERMON"
          heading={sermon.title}
          headingLevel="h1"
          headingSize="2xl"
          subtitle={getSubtitleText(sermon.summaryRich ?? sermon.summary)}
          align="left"
          spacing="compact"
          eyebrowColor="whiteAlpha.800"
        />
        {sermon.summaryRich && typeof sermon.summaryRich === 'object' && (
          <Box color="whiteAlpha.900" maxW={{ md: '70%' }}>
            <RichText value={sermon.summaryRich} className="prose prose-invert" />
          </Box>
        )}
        {/* Metadata line with date and minister */}
        <HStack gap={4} flexWrap="wrap" color="whiteAlpha.800" fontSize="sm">
          {sermon.date && (
            <Text color="white">
              {formatDate(sermon.date)}
            </Text>
          )}
          {sermon.minister && (
            <MemberBadge
              name={sermon.minister.name || sermon.minister.email}
              title={sermon.minister.titles?.[0]}
              avatar={sermon.minister.avatar}
            />
          )}
        </HStack>
        <HStack gap={3} pt={2}>
          {sermon.notesSlug && (
            <CTAButton
              label="Read Notes"
              url={`/sermon-notes/${sermon.notesSlug}`}
              variant="primary"
              size="md"
            />
          )}
          <CTAButton
            label="Watch"
            url={`/sermons/${sermon.slug}`}
            variant="outline"
            size="md"
          />
          <CTAButton
            label="All Sermons"
            url="/sermons"
            variant="ghost"
            size="md"
          />
        </HStack>
      </VStack>
    </Box>
  );
}
