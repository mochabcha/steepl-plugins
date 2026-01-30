/**
 * MapEmbed Molecule
 * 
 * Map embed (Google Maps, etc.).
 * Composes: AspectRatio + iframe
 */

'use client';

import { Box, AspectRatio } from '@/components/atoms';

export interface MapEmbedProps {
  location: string;
  zoom?: number;
  mapType?: 'roadmap' | 'satellite' | 'hybrid' | 'terrain';
  aspectRatio?: number;
}

export function MapEmbed({
  location,
  zoom = 14,
  mapType = 'roadmap',
  aspectRatio = 16 / 9,
}: MapEmbedProps) {
  const embedUrl = `https://www.google.com/maps/embed/v1/place?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ''}&q=${encodeURIComponent(location)}&zoom=${zoom}&maptype=${mapType}`;

  return (
    <AspectRatio ratio={aspectRatio}>
      <iframe
        src={embedUrl}
        title={`Map of ${location}`}
        loading="lazy"
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '8px',
          border: 'none',
        }}
      />
    </AspectRatio>
  );
}
