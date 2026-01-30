"use client";
import { useEffect, useState } from "react";
import { Box, Container, Heading, Text, Link, Separator, chakra, HStack, VStack, Grid, Badge, AspectRatio } from "@chakra-ui/react";
import { CardRoot, CardBody, CardTitle, CardDescription } from "@/components/ui/card";
import RichText from "@/components/payload/RichText";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import NextLink from "next/link";
import type { ReactNode } from "react";
import { CommentsSection } from "@/components/organisms/community/CommentsSection";
import { MemberBadge } from "@/components/organisms/sermon/MemberBadge";
import { MemberBioCard } from "@/components/organisms/sermon/MemberBioCard";
import { convertToYouTubeEmbed } from "@/lib/youtubeEmbed";
import { SimpleBibleLink } from "@/components/molecules/bible/SimpleBibleLink";
import { formatScriptureFromPayload } from "@/lib/bibleUtils";
import { lexicalToPlainText } from "@/lib/lexicalUtils";

type RichTextValue = SerializedEditorState | string | null | undefined;

function renderRich(value: RichTextValue, options?: { className?: string; color?: string }): ReactNode {
  if (!value) return null;
  if (typeof value === 'string') {
    return (
      <Text color={options?.color ?? "gray.300"} whiteSpace="pre-wrap">
        {value}
      </Text>
    );
  }
  return <RichText value={value} className={options?.className} />;
}

export default function SermonDetailView({ sermon, relatedPosts }: { sermon: any; relatedPosts: any[] }) {
  const VideoFrame = chakra('iframe');
  const AudioPlayer = chakra('audio');
  const [currentUser, setCurrentUser] = useState<any | undefined>(undefined);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch('/api/me', { cache: 'no-store' });
        const data = await res.json();
        if (active) setCurrentUser(data.user || undefined);
      } catch {
        if (active) setCurrentUser(undefined);
      }
    })();
    return () => { active = false; };
  }, []);

  const body = renderRich(sermon.body, { className: "prose prose-invert", color: "gray.200" });
  const minister = sermon.raw?.minister || sermon.raw?.preacher; // Support legacy preacher field
  const ministry = sermon.ministry || sermon.raw?.ministry;
  
  // Helper to safely extract title string from member
  const getMinisterTitle = (member: any): string | undefined => {
    if (!member) return undefined;
    // If titles array exists, get first value
    if (Array.isArray(member.titles) && member.titles.length > 0) {
      const firstTitle = member.titles[0];
      return typeof firstTitle === 'string' ? firstTitle : firstTitle?.value;
    }
    // Fallback to title field if it's a string
    if (typeof member.title === 'string') return member.title;
    return undefined;
  };
  const videoEmbedUrl = sermon.videoUrl ? convertToYouTubeEmbed(sermon.videoUrl) : null;
  
  const scriptureRefs = sermon.scripture ? formatScriptureFromPayload(sermon.scripture) : null;

  return (
    <Box py={8} bg="bg.canvas" minH="100vh">
      {/* Wide format container for title area */}
      <Container maxW="container.xl" mb={8}>
        <VStack align="start" gap={4}>
          {/* Series eyebrow */}
          {sermon.series && (
            <Text
              fontSize="sm"
              fontWeight="semibold"
              textTransform="uppercase"
              letterSpacing="wide"
              color="brand.500"
            >
              {sermon.series}
            </Text>
          )}
          
          {/* Title */}
          <Heading as="h1" size="2xl" lineHeight="1.2">
            {sermon.title}
          </Heading>
          
          {/* Metadata line */}
          <HStack gap={4} flexWrap="wrap" color="text.muted" fontSize="sm">
            {minister && (
              <MemberBadge
                name={minister.name || minister.email}
                title={getMinisterTitle(minister)}
                avatar={minister.avatar}
              />
            )}
            {sermon.date && (
              <Text>
                {new Date(sermon.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </Text>
            )}
            {scriptureRefs && (
              <Box>
                <SimpleBibleLink reference={scriptureRefs.apiRef} displayText={scriptureRefs.displayRef} />
              </Box>
            )}
          </HStack>
        </VStack>
      </Container>

      {/* Video section - wide format with aspect ratio */}
      {videoEmbedUrl && (
        <Container maxW="container.xl" mb={8}>
          <Box
            position="relative"
            paddingBottom="56.25%" // 16:9 aspect ratio
            height={0}
            overflow="hidden"
            borderRadius="lg"
          >
            <VideoFrame
              src={videoEmbedUrl}
              position="absolute"
              top={0}
              left={0}
              width="100%"
              height="100%"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </Box>
        </Container>
      )}

      {/* Audio player if no video */}
      {!videoEmbedUrl && sermon.audioUrl && (
        <Container maxW="container.xl" mb={8}>
          <AudioPlayer src={sermon.audioUrl} controls width="100%" />
        </Container>
      )}

      {/* Two-column content layout */}
      <Container maxW="container.xl" mb={8}>
        <Grid
          templateColumns={{ base: '1fr', lg: '1fr 300px' }}
          gap={8}
          alignItems="start"
        >
          {/* Main content column - reader width */}
          <VStack align="start" gap={6} maxW="reader">
            {/* Body */}
            {body && <Box width="100%">{body}</Box>}


            {/* OSIS Scriptures */}
            {sermon.scriptures && sermon.scriptures.length > 0 && (
              <Box width="100%">
                <Heading size="md" mb={3}>Referenced Scriptures</Heading>
                <VStack align="start" gap={2}>
                  {sermon.scriptures.map((scripture: any, idx: number) => (
                    <Badge key={idx} colorScheme="purple" fontSize="sm">
                      {scripture.ref}
                    </Badge>
                  ))}
                </VStack>
              </Box>
            )}

            {/* Tags */}
            {sermon.tags && sermon.tags.length > 0 && (
              <HStack gap={2} flexWrap="wrap" width="100%">
                {sermon.tags.map((tag: any, idx: number) => (
                  <Badge key={idx} colorScheme="gray">
                    {tag.tag || tag}
                  </Badge>
                ))}
              </HStack>
            )}
          </VStack>

          {/* Sidebar with Scripture and Key Points */}
          <VStack align="stretch" gap={6}>
            {/* Scripture Reference */}
            {scriptureRefs && (
              <Box
                position="sticky"
                top={8}
                p={6}
                bg="surface.subtle"
                borderLeft="4px solid"
                borderColor="brand.500"
                borderRadius="md"
                display={{ base: 'none', lg: 'block' }}
              >
                <Text
                  fontSize="sm"
                  fontWeight="semibold"
                  textTransform="uppercase"
                  letterSpacing="wide"
                  color="brand.500"
                  mb={3}
                >
                  Main Scripture
                </Text>
                <SimpleBibleLink
                  reference={scriptureRefs.apiRef}
                  displayText={scriptureRefs.displayRef}
                />
              </Box>
            )}

            {/* Key Points Box */}
            {sermon.derivedPoints && sermon.derivedPoints.length > 0 && (
              <Box
                position="sticky"
                top={scriptureRefs ? "200px" : 8}
                p={6}
                bg="surface.subtle"
                borderLeft="4px solid"
                borderColor="brand.500"
                borderRadius="md"
                display={{ base: 'none', lg: 'block' }}
              >
                <Text
                  fontSize="sm"
                  fontWeight="semibold"
                  textTransform="uppercase"
                  letterSpacing="wide"
                  color="brand.500"
                  mb={4}
                >
                  Key Points
                </Text>
                <VStack align="start" gap={3} as="ul" css={{ listStyleType: 'disc', paddingLeft: '1rem' }}>
                  {sermon.derivedPoints.map((point: any, idx: number) => (
                    <Box as="li" key={idx}>
                      <Text fontWeight="medium" color="text.default">
                        {point.title}
                      </Text>
                      <Text fontSize="sm" color="text.muted" mt={1}>
                        {point.summary}
                      </Text>
                    </Box>
                  ))}
                </VStack>
              </Box>
            )}
          </VStack>
        </Grid>
      </Container>

      {/* Member bio card - reader width centered */}
      {minister && (
        <Container maxW="container.xl" mb={8}>
          <MemberBioCard
            name={minister.name || minister.email}
            title={getMinisterTitle(minister)}
            avatar={minister.avatar}
            bio={minister.bio || minister.profile?.bio}
          />
        </Container>
      )}

      {/* Sermon notes - wide format */}
      <Container maxW="container.xl" mb={8}>
        <Box>
          <Heading size="lg" mb={6}>Sermon Notes</Heading>
          {sermon.sermonNotes && sermon.sermonNotes.length > 0 ? (
            <Grid
              templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }}
              gap={6}
            >
              {sermon.sermonNotes.map((note: any) => (
                <Link
                  key={note.id || note.slug}
                  as={NextLink}
                  href={`/sermon-notes/${note.slug}`}
                  _hover={{ textDecoration: 'none' }}
                >
                  <CardRoot
                    height="100%"
                    transition="all 0.2s"
                    _hover={{
                      borderColor: 'brand.500',
                      transform: 'translateY(-2px)',
                      boxShadow: 'lg',
                    }}
                  >
                    <CardBody display="flex" flexDirection="column">
                      <CardTitle mb={3}>
                        {note.title}
                      </CardTitle>
                      <CardDescription fontSize="sm" lineClamp={3} flex={1}>
                        {lexicalToPlainText(note.body) || 'Read more...'}
                      </CardDescription>
                      <Text color="brand.500" fontSize="sm" fontWeight="medium" mt={4}>
                        Read Notes →
                      </Text>
                    </CardBody>
                  </CardRoot>
                </Link>
              ))}
            </Grid>
          ) : sermon.notesSlug ? (
            <Link as={NextLink} href={`/sermon-notes/${sermon.notesSlug}`} color="brand.500">
              Read Notes →
            </Link>
          ) : (
            <Text color="text.muted">No notes available for this sermon.</Text>
          )}
        </Box>
      </Container>

      {/* Comments - wide format */}
      <Container maxW="container.xl">
        <Box>
          <Heading size="lg" mb={4}>Comments</Heading>
          <CommentsSection
            contentType="sermons"
            contentId={sermon?.id || sermon?.slug}
            currentUser={currentUser}
            allowComments={true}
          />
        </Box>
      </Container>
    </Box>
  );
}
