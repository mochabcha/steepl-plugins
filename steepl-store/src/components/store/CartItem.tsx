'use client';

import { Box, Image, Text, Button, HStack, VStack } from '@chakra-ui/react';
import Link from 'next/link';
import { CartItem } from '@/domain/product';
import { useCart } from '@/contexts/CartContext';

interface CartItemProps {
  item: CartItem;
}

export function CartItemComponent({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart();

  const formatPrice = (cents: number) => {
    return `$${(cents / 100).toFixed(2)}`;
  };

  const subtotal = item.price * item.quantity;

  return (
    <Box
      borderWidth="1px"
      borderRadius="lg"
      p={4}
      display="grid"
      gridTemplateColumns={{ base: '80px 1fr', md: '100px 1fr auto' }}
      gap={4}
      alignItems="center"
    >
      {/* Product Image */}
      <Box
        borderRadius="md"
        overflow="hidden"
        bg="bg.muted"
        aspectRatio={1}
      >
        {item.image ? (
          <Image
            src={item.image}
            alt={item.productTitle}
            objectFit="cover"
            width="100%"
            height="100%"
          />
        ) : (
          <Box
            display="flex"
            alignItems="center"
            justifyContent="center"
            height="100%"
          >
            <Text textStyle="caption" color="fg.muted">
              No image
            </Text>
          </Box>
        )}
      </Box>

      {/* Product Info */}
      <VStack align="start" gap={1}>
        <Text textStyle="h6">
          {item.productTitle}
        </Text>
        <Text color="fg.muted" textStyle="bodySmall">
          {item.variantName}
        </Text>
        <Text color="brand.600" fontWeight="semibold">
          {formatPrice(item.price)}
        </Text>
      </VStack>

      {/* Quantity Controls & Remove */}
      <VStack align={{ base: 'start', md: 'end' }} gap={2}>
        <HStack>
          <Button
            size="sm"
            onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
            disabled={item.quantity <= 1}
          >
            −
          </Button>
          <Text minW="40px" textAlign="center" fontWeight="semibold">
            {item.quantity}
          </Text>
          <Button
            size="sm"
            onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
          >
            +
          </Button>
        </HStack>

        <Text fontWeight="bold" fontSize="lg">
          {formatPrice(subtotal)}
        </Text>

        <Button
          size="sm"
          variant="ghost"
          colorPalette="red"
          onClick={() => removeItem(item.variantId)}
        >
          Remove
        </Button>
      </VStack>
    </Box>
  );
}
