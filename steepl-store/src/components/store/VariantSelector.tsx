'use client';

import { Box, Text, Button, VStack, HStack } from '@chakra-ui/react';
import { ProductVariant } from '@/domain/product';
import { useMemo } from 'react';

interface VariantSelectorProps {
  variants: ProductVariant[];
  selectedVariant: ProductVariant | null;
  onSelectVariant: (variant: ProductVariant) => void;
}

export function VariantSelector({
  variants,
  selectedVariant,
  onSelectVariant,
}: VariantSelectorProps) {
  // Group variants by option type
  const optionGroups = useMemo(() => {
    if (variants.length === 0) return {};

    const groups: Record<string, Set<string>> = {};
    
    variants.forEach((variant) => {
      Object.entries(variant.options).forEach(([key, value]) => {
        if (!groups[key]) {
          groups[key] = new Set();
        }
        groups[key].add(value);
      });
    });

    return Object.entries(groups).reduce((acc, [key, values]) => {
      acc[key] = Array.from(values);
      return acc;
    }, {} as Record<string, string[]>);
  }, [variants]);

  const handleOptionSelect = (optionName: string, optionValue: string) => {
    // Find a variant that matches the selected option
    const newOptions = {
      ...selectedVariant?.options,
      [optionName]: optionValue,
    };

    // Try to find exact match
    let matchingVariant = variants.find((v) =>
      Object.entries(newOptions).every(
        ([key, value]) => v.options[key] === value
      )
    );

    // If no exact match, find closest match
    if (!matchingVariant) {
      matchingVariant = variants.find((v) => v.options[optionName] === optionValue);
    }

    if (matchingVariant) {
      onSelectVariant(matchingVariant);
    }
  };

  if (Object.keys(optionGroups).length === 0) {
    return null;
  }

  return (
    <VStack align="stretch" gap={4}>
      {Object.entries(optionGroups).map(([optionName, values]) => {
        const selectedValue = selectedVariant?.options[optionName];

        return (
          <Box key={optionName}>
            <Text fontWeight="semibold" mb={2} textTransform="capitalize">
              {optionName}
            </Text>
            <HStack gap={2} flexWrap="wrap">
              {values.map((value) => {
                const isSelected = selectedValue === value;
                
                // Check if this option is available
                const isAvailable = variants.some(
                  (v) =>
                    v.options[optionName] === value &&
                    v.inventory > 0
                );

                return (
                  <Button
                    key={value}
                    size="md"
                    variant={isSelected ? 'solid' : 'outline'}
                    colorPalette={isSelected ? 'brand' : 'gray'}
                    onClick={() => handleOptionSelect(optionName, value)}
                    disabled={!isAvailable}
                    opacity={isAvailable ? 1 : 0.5}
                  >
                    {value}
                  </Button>
                );
              })}
            </HStack>
          </Box>
        );
      })}

      {selectedVariant && (
        <Text fontSize="sm" color="gray.600">
          Selected: {selectedVariant.name}
        </Text>
      )}
    </VStack>
  );
}
