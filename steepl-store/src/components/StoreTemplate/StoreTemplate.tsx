/**
 * StoreTemplate - Page Template
 * 
 * E-commerce store layout with filters and product grid.
 * Used for shop pages, product listings.
 * 
 * Composes: Box atoms in grid layout
 */

'use client';

import { Box, VStack, Grid } from '@/components/atoms';
import type { ReactNode } from 'react';

export interface StoreTemplateProps {
  header?: ReactNode;
  filters: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  bg?: string;
}

export function StoreTemplate({
  header,
  filters,
  children,
  footer,
  bg = 'bg.canvas',
}: StoreTemplateProps) {
  return (
    <VStack gap={0} align="stretch" minH="100vh" bg={bg}>
      {header && (
        <Box as="header" w="full">
          {header}
        </Box>
      )}

      <Box as="main" flex="1" w="full" maxW="container.2xl" mx="auto" px={{ base: 4, md: 8 }} py={{ base: 8, md: 12 }}>
        <Grid
          templateColumns={{ base: '1fr', lg: '250px 1fr' }}
          gap={8}
        >
          <Box
            as="aside"
            display={{ base: 'none', lg: 'block' }}
            position="sticky"
            top="4"
            alignSelf="start"
          >
            {filters}
          </Box>

          <Box>
            {children}
          </Box>
        </Grid>
      </Box>

      {footer && (
        <Box as="footer" w="full">
          {footer}
        </Box>
      )}
    </VStack>
  );
}
