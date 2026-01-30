'use client';

import { useState } from 'react';
import {
  Box,
  Grid,
  Heading,
  Text,
  Badge,
  Button,
  VStack,
  HStack,
  Separator,
} from '@chakra-ui/react';
import { Product, ProductVariant } from '@/domain/product';
import { ProductGallery } from './ProductGallery';
import { VariantSelector } from './VariantSelector';
import { useCart } from '@/contexts/CartContext';
import { useToaster } from '@/components/ui/Toaster';

interface ProductDetailProps {
  product: Product;
  variants: ProductVariant[];
}

export function ProductDetail({ product, variants }: ProductDetailProps) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    variants[0] || null
  );
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const toast = useToaster();

  const formatPrice = (cents: number) => {
    return `$${(cents / 100).toFixed(2)}`;
  };

  const currentPrice = selectedVariant?.price || product.price;
  const comparePrice = selectedVariant?.compareAtPrice || product.compareAtPrice;
  const hasDiscount = comparePrice && comparePrice > currentPrice;
  const currentInventory = selectedVariant?.inventory || product.inventory;
  const isOutOfStock = currentInventory === 0;

  const handleAddToCart = () => {
    if (!selectedVariant) {
      toast({
        title: 'Please select a variant',
        status: 'error',
      });
      return;
    }

    if (isOutOfStock) {
      toast({
        title: 'Out of stock',
        description: 'This item is currently unavailable',
        status: 'error',
      });
      return;
    }

    for (let i = 0; i < quantity; i++) {
      addItem({
        variantId: selectedVariant.id,
        productId: product.id,
        productTitle: product.title,
        variantName: selectedVariant.name,
        price: selectedVariant.price,
        image: selectedVariant.images?.[0] || product.images?.[0],
      });
    }

    toast({
      title: 'Added to cart',
      description: `${quantity} × ${product.title} (${selectedVariant.name})`,
      status: 'success',
    });
  };

  return (
    <Grid
      templateColumns={{ base: '1fr', lg: '1fr 1fr' }}
      gap={8}
    >
      {/* Left: Gallery */}
      <Box>
        <ProductGallery
          images={selectedVariant?.images || product.images || []}
          alt={product.title}
        />
      </Box>

      {/* Right: Product Info */}
      <VStack align="stretch" gap={4}>
        <Box>
          {product.category && (
            <Badge colorPalette="blue" mb={2}>
              {product.category}
            </Badge>
          )}
          
          <Heading size="2xl" mb={2}>
            {product.title}
          </Heading>

          <HStack gap={3} mb={4}>
            <Text fontSize="3xl" fontWeight="bold" color="brand.600">
              {formatPrice(currentPrice)}
            </Text>
            
            {hasDiscount && (
              <Text
                fontSize="xl"
                textDecoration="line-through"
                color="gray.500"
              >
                {formatPrice(comparePrice!)}
              </Text>
            )}
          </HStack>

          {isOutOfStock ? (
            <Badge colorPalette="red" size="lg">
              Out of Stock
            </Badge>
          ) : (
            <Text color="gray.600">
              {currentInventory} in stock
            </Text>
          )}
        </Box>

        <Separator />

        <Box>
          <Text fontSize="lg" lineHeight="tall">
            {product.description}
          </Text>
        </Box>

        {variants.length > 0 && (
          <>
            <Separator />
            <VariantSelector
              variants={variants}
              selectedVariant={selectedVariant}
              onSelectVariant={setSelectedVariant}
            />
          </>
        )}

        <Separator />

        <Box>
          <Text fontWeight="semibold" mb={2}>
            Quantity
          </Text>
          <HStack>
            <Button
              size="sm"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
            >
              −
            </Button>
            <Text minW="50px" textAlign="center" fontWeight="semibold">
              {quantity}
            </Text>
            <Button
              size="sm"
              onClick={() => setQuantity(Math.min(currentInventory, quantity + 1))}
              disabled={quantity >= currentInventory}
            >
              +
            </Button>
          </HStack>
        </Box>

        <Button
          size="lg"
          colorPalette="brand"
          onClick={handleAddToCart}
          disabled={isOutOfStock || !selectedVariant}
        >
          {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
        </Button>

        {product.requiresShipping && (
          <Text fontSize="sm" color="gray.600">
            🚚 This item requires shipping
          </Text>
        )}

        {product.digitalDownload && (
          <Text fontSize="sm" color="gray.600">
            📥 Digital download available after purchase
          </Text>
        )}
      </VStack>
    </Grid>
  );
}
