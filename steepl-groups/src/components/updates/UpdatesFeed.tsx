'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { VStack, Text, Button, Spinner, Box } from '@chakra-ui/react';
import type { Update, UpdatesQueryOptions } from '@/domain/update';
import { listUpdatesAction } from '@/server-actions/updates';
import { UpdateCard } from '@/components/molecules/updates/UpdateCard';

interface UpdatesFeedProps {
  queryOptions: UpdatesQueryOptions;
  emptyMessage?: string;
}

export function UpdatesFeed({ queryOptions, emptyMessage = 'No updates yet' }: UpdatesFeedProps) {
  const [updates, setUpdates] = useState<Update[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [nextCursor, setNextCursor] = useState<string | undefined>();
  const [error, setError] = useState<string | null>(null);

  const loadUpdates = useCallback(async (cursor?: string) => {
    const isInitialLoad = !cursor;
    if (isInitialLoad) {
      setIsLoading(true);
    } else {
      setIsLoadingMore(true);
    }
    setError(null);

    try {
      const result = await listUpdatesAction({
        ...queryOptions,
        after: cursor,
      });

      if (result.success && result.updates) {
        if (isInitialLoad) {
          setUpdates(result.updates);
        } else {
          setUpdates((prev) => [...prev, ...result.updates!]);
        }
        setHasMore(result.hasMore || false);
        setNextCursor(result.nextCursor);
      } else {
        setError(result.error || 'Failed to load updates');
      }
    } catch (err) {
      setError('An unexpected error occurred');
      console.error('Failed to load updates:', err);
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
    }
  }, [queryOptions]);

  useEffect(() => {
    loadUpdates();
  }, [loadUpdates]);

  const handleLoadMore = () => {
    if (nextCursor && !isLoadingMore) {
      loadUpdates(nextCursor);
    }
  };

  const handleRefresh = () => {
    loadUpdates();
  };

  if (isLoading) {
    return (
      <Box textAlign="center" py={8}>
        <Spinner size="lg" />
        <Text mt={4} color="fg.muted">
          Loading updates...
        </Text>
      </Box>
    );
  }

  if (error) {
    return (
      <Box textAlign="center" py={8}>
        <Text color="red.500" mb={4}>
          {error}
        </Text>
        <Button onClick={handleRefresh} size="sm">
          Try Again
        </Button>
      </Box>
    );
  }

  if (updates.length === 0) {
    return (
      <Box textAlign="center" py={8}>
        <Text fontSize="lg" color="fg.muted">
          {emptyMessage}
        </Text>
      </Box>
    );
  }

  return (
    <VStack align="stretch" gap={4}>
      {updates.map((update) => (
        <UpdateCard
          key={update.id}
          update={update}
          onEdit={() => {
            // TODO: Implement edit modal
            console.log('Edit update:', update.id);
          }}
          onDelete={async () => {
            // TODO: Implement delete confirmation
            console.log('Delete update:', update.id);
            handleRefresh();
          }}
        />
      ))}

      {hasMore && (
        <Box textAlign="center" py={4}>
          <Button
            onClick={handleLoadMore}
            disabled={isLoadingMore}
            variant="outline"
          >
            {isLoadingMore ? (
              <>
                <Spinner size="sm" mr={2} />
                Loading...
              </>
            ) : (
              'Load More'
            )}
          </Button>
        </Box>
      )}
    </VStack>
  );
}
