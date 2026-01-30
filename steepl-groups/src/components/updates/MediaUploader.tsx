'use client';

import React, { useState, useRef } from 'react';
import { Box, VStack, HStack, Text, Button, IconButton, Image, AspectRatio } from '@chakra-ui/react';
import { CldUploadWidget } from 'next-cloudinary';

export interface MediaItem {
  id: string;
  kind: 'image' | 'video';
  src: string;
  alt?: string;
}

interface MediaUploaderProps {
  media: MediaItem[];
  onMediaChange: (media: MediaItem[]) => void;
  maxFiles?: number;
}

export function MediaUploader({ media, onMediaChange, maxFiles = 10 }: MediaUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);

  const handleUploadSuccess = (result: any) => {
    const newMedia: MediaItem = {
      id: result.info.public_id,
      kind: result.info.resource_type === 'video' ? 'video' : 'image',
      src: result.info.secure_url,
      alt: result.info.original_filename,
    };

    onMediaChange([...media, newMedia]);
    setIsUploading(false);
  };

  const handleRemove = (id: string) => {
    onMediaChange(media.filter((m) => m.id !== id));
  };

  const canAddMore = media.length < maxFiles;

  return (
    <VStack align="stretch" gap={3}>
      {/* Media Grid */}
      {media.length > 0 && (
        <Box
          display="grid"
          gridTemplateColumns="repeat(auto-fill, minmax(120px, 1fr))"
          gap={2}
        >
          {media.map((item) => (
            <Box 
              key={item.id} 
              position="relative" 
              borderRadius="md" 
              overflow="hidden"
              bg="bg.muted"
              border="1px solid"
              borderColor="border.default"
            >
              {item.kind === 'image' ? (
                <AspectRatio ratio={1}>
                  <Image src={item.src} alt={item.alt || 'Upload'} objectFit="cover" />
                </AspectRatio>
              ) : (
                <AspectRatio ratio={16 / 9}>
                  <video src={item.src} style={{ objectFit: 'cover' }} />
                </AspectRatio>
              )}
              <IconButton
                position="absolute"
                top={1}
                right={1}
                size="xs"
                variant="solid"
                colorPalette="red"
                aria-label="Remove"
                onClick={() => handleRemove(item.id)}
              >
                ×
              </IconButton>
            </Box>
          ))}
        </Box>
      )}

      {/* Upload Button */}
      {canAddMore && (
        <CldUploadWidget
          uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'steepl-uploads'}
          onSuccess={handleUploadSuccess}
          onQueuesEnd={() => setIsUploading(false)}
          options={{
            multiple: true,
            maxFiles: maxFiles - media.length,
            resourceType: 'auto',
            clientAllowedFormats: ['jpg', 'jpeg', 'png', 'gif', 'webp', 'mp4', 'mov'],
            maxFileSize: 10485760, // 10MB
          }}
        >
          {({ open }) => (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setIsUploading(true);
                open();
              }}
              disabled={isUploading}
            >
              {isUploading ? '📤 Uploading...' : '📷 Add Photos/Videos'}
            </Button>
          )}
        </CldUploadWidget>
      )}

      {/* Info Text */}
      {media.length > 0 && (
        <Text textStyle="caption" color="fg.muted">
          {media.length} / {maxFiles} files • Click × to remove
        </Text>
      )}
    </VStack>
  );
}
