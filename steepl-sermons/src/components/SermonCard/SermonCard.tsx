/**
 * SermonCard Molecule
 * 
 * Specialized card for sermons - wraps ContentCard with sermon-specific formatting.
 * Composes: ContentCard molecule with sermon-specific props and metadata
 */

'use client';

import { ContentCard } from '@/components/molecules/ContentCard/ContentCard';
import { HStack, Text } from '@/components/atoms';
import { formatDate } from '@/lib/date';
import { extractPlainText } from '@/lib/extractPlainText';
import type { Sermon } from '@/domain/sermon';
import { formatScriptureFromPayload } from '@/lib/bibleUtils';

export interface SermonCardProps {
  sermon: Sermon | any;
}

/**
 * SermonCard - Sermon display card
 * 
 * @example
 * ```tsx
 * <SermonCard sermon={sermonData} />
 * ```
 */
export function SermonCard({ sermon }: SermonCardProps) {
  const summaryText = extractPlainText(sermon.summary);

  const scriptureRef = sermon.scripture ? formatScriptureFromPayload(sermon.scripture)?.displayRef : undefined;
  const ministerName = sermon.minister?.name ?? sermon.ministerName;
  const ministryName = sermon.ministry?.name ?? sermon.ministryName;

  const metadataItems = [
    formatDate(sermon.date),
    ministerName,
    ministryName,
    scriptureRef,
  ].filter(Boolean);

  const metadata = (
    <HStack gap={3} color="fg.muted" wrap="wrap">
      {metadataItems.map((item, index) => (
        <Text key={index} textStyle="bodySmall">
          {index > 0 ? '• ' : ''}{item}
        </Text>
      ))}
    </HStack>
  );

  return (
    <ContentCard
      title={sermon.title}
      excerpt={summaryText}
      image={sermon.heroMedia}
      href={`/sermons/${sermon.slug}`}
      collectionType="sermons"
      itemId={sermon.id}
      metadata={metadata}
    />
  );
}

// Default export for backward compatibility
export default SermonCard;
