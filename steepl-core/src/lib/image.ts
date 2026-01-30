/**
 * Image utilities for handling Payload media
 */

export interface MediaObject {
  url?: string;
  alt?: string;
  filename?: string;
  mimeType?: string;
  width?: number;
  height?: number;
  cloudinary?: {
    public_id?: string;
    secure_url?: string;
  };
}

/**
 * Get image URL from various media formats
 */
export function getImageUrl(
  media: MediaObject | string | null | undefined,
  fallbackType?: 'event' | 'sermon' | 'blog' | 'ministry' | 'member',
  fallbackId?: string
): string {
  if (!media) {
    return getFallbackImage(fallbackType, fallbackId);
  }
  
  if (typeof media === 'string') {
    return media;
  }
  
  // Prefer Cloudinary URL
  if (media.cloudinary?.secure_url) {
    return media.cloudinary.secure_url;
  }
  
  // Fall back to standard URL
  if (media.url) {
    return media.url;
  }
  
  return getFallbackImage(fallbackType, fallbackId);
}

/**
 * Get alt text from media object
 */
export function getImageAlt(
  media: MediaObject | string | null | undefined,
  fallback: string = 'Image'
): string {
  if (!media || typeof media === 'string') {
    return fallback;
  }
  
  return media.alt || media.filename || fallback;
}

/**
 * Get fallback image URL
 */
export function getFallbackImage(
  type?: 'event' | 'sermon' | 'blog' | 'ministry' | 'member',
  id?: string
): string {
  const seed = id || Math.random().toString(36).slice(2);
  
  // Use Unsplash with relevant keywords based on type
  const keywords: Record<string, string> = {
    event: 'church,gathering,community',
    sermon: 'church,faith,spiritual',
    blog: 'nature,peaceful,inspiring',
    ministry: 'helping,community,service',
    member: 'portrait,person',
  };
  
  const query = keywords[type || 'blog'] || 'church';
  return `https://source.unsplash.com/800x600/?${query}&sig=${seed}`;
}

/**
 * Check if media is a video
 */
export function isVideo(media: MediaObject | null | undefined): boolean {
  if (!media) return false;
  return media.mimeType?.startsWith('video/') || false;
}

/**
 * Check if media is an image
 */
export function isImage(media: MediaObject | null | undefined): boolean {
  if (!media) return false;
  return media.mimeType?.startsWith('image/') || false;
}
