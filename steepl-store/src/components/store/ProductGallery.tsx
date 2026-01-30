'use client';

import { useState } from 'react';
import { Box, Image, Grid } from '@chakra-ui/react';

interface ProductGalleryProps {
  images: string[];
  alt: string;
}

export function ProductGallery({ images, alt }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (!images || images.length === 0) {
    return (
      <Box
        bg="bg.muted"
        aspectRatio={1}
        display="flex"
        alignItems="center"
        justifyContent="center"
        borderRadius="lg"
      >
        <Box color="fg.muted" textStyle="body">
          No image available
        </Box>
      </Box>
    );
  }

  const selectedImage = images[selectedIndex];

  return (
    <Box>
      {/* Main Image */}
      <Box
        mb={4}
        borderRadius="lg"
        overflow="hidden"
        bg="bg.muted"
        aspectRatio={1}
      >
        <Image
          src={selectedImage}
          alt={alt}
          objectFit="cover"
          width="100%"
          height="100%"
        />
      </Box>

      {/* Thumbnail Grid */}
      {images.length > 1 && (
        <Grid templateColumns="repeat(auto-fill, minmax(80px, 1fr))" gap={2}>
          {images.map((image, index) => (
            <Box
              key={index}
              borderRadius="md"
              overflow="hidden"
              cursor="pointer"
              border="2px solid"
              borderColor={index === selectedIndex ? 'brand.500' : 'transparent'}
              _hover={{ borderColor: 'brand.500' }}
              onClick={() => setSelectedIndex(index)}
              aspectRatio={1}
              bg="bg.muted"
            >
              <Image
                src={image}
                alt={`${alt} ${index + 1}`}
                objectFit="cover"
                width="100%"
                height="100%"
              />
            </Box>
          ))}
        </Grid>
      )}
    </Box>
  );
}
