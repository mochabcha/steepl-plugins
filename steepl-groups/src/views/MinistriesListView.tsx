"use client";
import { AspectRatio, Box, Heading, Link, Tag, Text, VStack } from "@chakra-ui/react";
import { SimpleGrid } from "@/components/ui/SimpleGrid";
import NextLink from "next/link";
import Section from "@/components/ui/Section";
import { CldImage } from "next-cloudinary";
import Image from "next/image";
import RichText from "@/components/payload/RichText";
import type { PayloadMinistry } from "@/services/payloadContent";

export default function MinistriesListView({ items }: { items: PayloadMinistry[] }) {
  // Map ministry names to gradient colors
  const getMinistryGradient = (name: string) => {
    const lowerName = name.toLowerCase();
    if (lowerName.includes('youth')) return 'linear(to-br, brand.youth.from, brand.youth.to)';
    if (lowerName.includes('outreach')) return 'linear(to-br, brand.outreach.from, brand.outreach.to)';
    if (lowerName.includes('media')) return 'linear(to-br, brand.media.from, brand.media.to)';
    if (lowerName.includes('music') || lowerName.includes('worship')) return 'linear(to-br, brand.music.from, brand.music.to)';
    if (lowerName.includes('prayer')) return 'linear(to-br, brand.prayer.from, brand.prayer.to)';
    if (lowerName.includes('women')) return 'linear(to-br, brand.women.from, brand.women.to)';
    return 'linear(to-br, brand.500, brand2.500)'; // Default gradient
  };

  return (
    <Section title="Ministries">
      <SimpleGrid columns={{ base: 1, md: 2 }} gap={2}>
        {items.map((ministry) => {
          const hero = ministry.heroMedia;
          const heroUrl = hero?.url;
          const heroAlt = hero?.alt || `${ministry.name} hero image`;
          return (
            <Link
              key={ministry.id}
              as={NextLink}
              href={`/ministries/${ministry.slug}`}
              borderRadius="16px"
              overflow="hidden"
              boxShadow="md"
              _hover={{ transform: 'translateY(-2px)', boxShadow: 'lg' }}
              transition="all .2s ease"
              bg="surface.subtle"
              color="text.default"
              display="block"
              textDecoration="none"
            >
              <AspectRatio ratio={16 / 9} w="100%">
                {hero?.publicId ? (
                  <CldImage
                    src={hero.publicId}
                    alt={heroAlt}
                    width={hero.width ?? 1200}
                    height={hero.height ?? 675}
                    priority={false}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : heroUrl ? (
                  <Image src={heroUrl} alt={heroAlt} fill sizes="(max-width: 768px) 100vw, 480px" style={{ objectFit: 'cover' }} />
                ) : (
                  <Box w="100%" h="100%" bgGradient={getMinistryGradient(ministry.name)} />
                )}
              </AspectRatio>
              <VStack align="start" gap={2} p={4} bg="surface.subtle">
                <Heading size="md" color="text.default">
                  {ministry.name}
                </Heading>
                {ministry.categoryKey ? (
                  <Tag.Root size="sm" colorPalette="purple"><Tag.Label>{ministry.categoryKey}</Tag.Label></Tag.Root>
                ) : null}
                {ministry.description ? (
                  <Text color="text.muted" lineClamp={2}>
                    {typeof ministry.description === 'string' ? ministry.description : (
                      <RichText value={ministry.description} className="prose prose-sm prose-invert" />
                    )}
                  </Text>
                ) : null}
              </VStack>
            </Link>
          );
        })}
      </SimpleGrid>
    </Section>
  );
}
