"use client";
import { Box, Container, Heading, Text, HStack, VStack, Grid, AspectRatio, Avatar, Button } from "@chakra-ui/react";
import { useState, useEffect } from "react";
import { formatDate } from "@/lib/date";
import { CldImage } from "next-cloudinary";
import Image from "next/image";
import RichText from "@/components/payload/RichText";
import EventUpdate from "@/components/molecules/events/EventUpdate";
import UpcomingEventsCarousel from "@/components/home/UpcomingEventsCarousel";
import { CardRoot, CardBody } from "@/components/ui/card";
import { Alert } from "@/components/ui/Alert";
import { UpdateComposer, UpdatesFeed, PhotosBlock } from "@/components/updates";

interface EventDetailViewProps {
  ev: any;
  canView: boolean;
  roster: any[];
  updates?: any[];
  upcomingEvents?: any[];
}

export default function EventDetailView({ ev, canView, roster, updates = [], upcomingEvents = [] }: EventDetailViewProps) {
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

  const start = ev.start ? new Date(ev.start) : null;
  const end = ev.end ? new Date(ev.end) : null;
  const hero = ev.heroMedia;
  const heroUrl = hero?.url;
  const heroAlt = hero?.alt || `${ev.title} hero image`;
  const ministry = ev.ministry;
  const manager = ministry?.manager;

  // Get location display
  const campus = ev.campus || ev.raw?.campus;
  const customLocation = ev.customLocation || ev.raw?.customLocation;
  const room = ev.room || ev.raw?.room;
  const locationName = customLocation?.name || campus?.name || null;
  const locationAddress = customLocation?.address || campus?.address || null;

  // Format date and time
  const formatDateTime = (date: Date | null) => {
    if (!date) return null;
    const dateStr = date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    const timeStr = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    return { date: dateStr, time: timeStr };
  };

  const startFormatted = formatDateTime(start);
  const endFormatted = formatDateTime(end);

  return (
    <Box bg="bg.canvas" minH="100vh" py={8}>
      <Container maxW="container.xl">
        <Grid
          templateColumns={{ base: "1fr", lg: "2fr 3fr" }}
          gap={8}
        >
          {/* Left column - Hero and Updates */}
          <VStack align="stretch" gap={8}>
            {/* Hero Image */}
            <Box
              borderRadius="lg"
              overflow="hidden"
              bg="bg.panel"
              borderWidth="1px"
              borderColor="border.default"
            >
              <AspectRatio ratio={16 / 9}>
                {hero?.publicId ? (
                  <CldImage
                    src={hero.publicId}
                    alt={heroAlt}
                    width={hero.width ?? 1200}
                    height={hero.height ?? 675}
                    priority
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : heroUrl ? (
                  <Image
                    src={heroUrl}
                    alt={heroAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    style={{ objectFit: 'cover' }}
                    priority
                  />
                ) : (
                  <Box
                    w="100%"
                    h="100%"
                    bgGradient="to-br"
                    gradientFrom="brand.sand"
                    gradientTo="brand.sky"
                  />
                )}
              </AspectRatio>
            </Box>

            {/* Updates Section */}
            {updates.length > 0 && (
              <Box>
                <Heading as="h2" textStyle="h2" mb={4} color="fg.default">
                  Updates
                </Heading>
                <VStack align="stretch" gap={4}>
                  {updates.map((update) => (
                    <EventUpdate
                      key={update.id}
                      update={update}
                      currentUserId={currentUser?.id}
                    />
                  ))}
                </VStack>
              </Box>
            )}
          </VStack>

          {/* Right column - Event Info and Bio Card */}
          <VStack align="stretch" gap={6}>
            {/* Event Info */}
            <Box>
              <Text textStyle="overline" color="fg.muted" mb={2}>
                {startFormatted?.date || 'DATE TBD'}
              </Text>
              <Heading as="h1" textStyle="h1" mb={3} color="fg.default">
                {ev.title}
              </Heading>
              <HStack gap={2} mb={4} flexWrap="wrap" color="fg.muted" textStyle="caption">
                {ministry?.name && <Text>{ministry.name}</Text>}
                {ministry?.name && manager?.name && <Text>•</Text>}
                {manager?.name && <Text>Event Manager</Text>}
                {(ministry?.name || manager?.name) && ev.raw?.category && <Text>•</Text>}
                {ev.raw?.category && <Text>{ev.raw.category}</Text>}
              </HStack>
              {ev.description && (
                <Box color="fg.default" mb={4}>
                  {typeof ev.description === 'string' ? (
                    <Text textStyle="body">{ev.description}</Text>
                  ) : (
                    <RichText value={ev.description} />
                  )}
                </Box>
              )}

              {/* Event Details Alert Box */}
              <Alert.Root status="info" mb={4}>
                <Alert.Indicator />
                <VStack align="stretch" gap={2} flex={1}>
                  <Alert.Title>Event Details</Alert.Title>
                  <VStack align="stretch" gap={1} textStyle="caption">
                    {startFormatted && (
                      <HStack justify="space-between">
                        <Text fontWeight="semibold">Start:</Text>
                        <Text>{startFormatted.time}</Text>
                      </HStack>
                    )}
                    {endFormatted && (
                      <HStack justify="space-between">
                        <Text fontWeight="semibold">End:</Text>
                        <Text>{endFormatted.time}</Text>
                      </HStack>
                    )}
                    {locationName && (
                      <HStack justify="space-between">
                        <Text fontWeight="semibold">Location:</Text>
                        <Text>{locationName}</Text>
                      </HStack>
                    )}
                    {room && (
                      <HStack justify="space-between">
                        <Text fontWeight="semibold">Room:</Text>
                        <Text>{room}</Text>
                      </HStack>
                    )}
                    {locationAddress && (
                      <HStack justify="space-between">
                        <Text fontWeight="semibold">Address:</Text>
                        <Text textAlign="right">{locationAddress}</Text>
                      </HStack>
                    )}
                    {campus?.name && (
                      <HStack justify="space-between">
                        <Text fontWeight="semibold">Campus:</Text>
                        <Text>{campus.name}</Text>
                      </HStack>
                    )}
                    {manager?.name && (
                      <HStack justify="space-between">
                        <Text fontWeight="semibold">Event Manager:</Text>
                        <Text>{manager.name}</Text>
                      </HStack>
                    )}
                  </VStack>
                </VStack>
              </Alert.Root>

              <Button
                colorPalette="red"
                size="lg"
                width="full"
                onClick={() => {
                  const signupSection = document.getElementById('event-signup');
                  if (signupSection) {
                    signupSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                Sign Up
              </Button>
            </Box>

            {/* Bio Card */}
            {manager && (
              <CardRoot bg="bg.muted">
                <CardBody>
                  <HStack gap={4}>
                    <Avatar.Root size="xl">
                      {manager.avatar?.url && <Avatar.Image src={manager.avatar.url} alt={manager.name || manager.email} />}
                      <Avatar.Fallback>{(manager.name || manager.email).slice(0, 1).toUpperCase()}</Avatar.Fallback>
                    </Avatar.Root>
                    <VStack align="start" gap={1}>
                      <Heading as="h3" textStyle="h3" color="fg.default">
                        {manager.name || manager.email}
                      </Heading>
                      <Text textStyle="caption" color="fg.muted">
                        Member since {manager.createdAt ? new Date(manager.createdAt).getFullYear() : '2019'}
                      </Text>
                    </VStack>
                  </HStack>
                </CardBody>
              </CardRoot>
            )}
          </VStack>
        </Grid>

        {/* Updates Feed Section */}
        <Box mt={12}>
          <Heading as="h2" textStyle="h2" mb={6} color="fg.default">
            Event Updates
          </Heading>
          <Grid templateColumns={{ base: '1fr', lg: '2fr 1fr' }} gap={6}>
            <Box>
              {currentUser && (
                <Box mb={4}>
                  <UpdateComposer
                    context={{
                      profileId: currentUser.id || 'current-user',
                      eventId: ev.id,
                    }}
                  />
                </Box>
              )}
              <UpdatesFeed
                queryOptions={{
                  where: { eventId: ev.id },
                  orderBy: 'createdAt',
                  order: 'desc',
                  limit: 10,
                }}
                emptyMessage="No updates yet. Be the first to share!"
              />
            </Box>
            <Box>
              <PhotosBlock context={{ eventId: ev.id }} limit={9} />
            </Box>
          </Grid>
        </Box>

        {/* Upcoming Events Section */}
        {upcomingEvents.length > 0 && (
          <Box mt={12}>
            <Heading as="h2" textStyle="h2" mb={6} color="fg.default">
              Upcoming Events
            </Heading>
            <UpcomingEventsCarousel items={upcomingEvents} />
          </Box>
        )}
      </Container>
    </Box>
  );
}

