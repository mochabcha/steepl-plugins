'use client';

import { Box, Image, Text, Badge, Button, Card } from '@chakra-ui/react';
import Link from 'next/link';
import { Product } from '@/domain/product';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const formatPrice = (cents: number) => {
    return `$${(cents / 100).toFixed(2)}`;
  };

  const primaryImage = product.images?.[0];
  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price;

  return (
    <Link href={`/store/${product.slug}`} style={{ textDecoration: 'none' }}>
      <Card.Root
        overflow="hidden"
        _hover={{ transform: 'translateY(-4px)', shadow: 'lg' }}
        transition="all 0.2s"
        cursor="pointer"
      >
        <Box position="relative" bg="bg.muted" aspectRatio={4 / 3}>
          {primaryImage ? (
            <Image
              src={primaryImage}
              alt={product.title}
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
              bg="bg.muted"
            >
              <Text color="fg.muted" textStyle="bodySmall">No image</Text>
            </Box>
          )}
          
          {product.inventory === 0 && (
            <Badge
              position="absolute"
              top={2}
              right={2}
              colorPalette="red"
              size="lg"
            >
              Out of Stock
            </Badge>
          )}
          
          {hasDiscount && (
            <Badge
              position="absolute"
              top={2}
              left={2}
              colorPalette="green"
              size="lg"
            >
              Sale
            </Badge>
          )}
        </Box>

        <Card.Body>
          <Card.Title lineClamp={2} mb={2}>
            {product.title}
          </Card.Title>

          <Card.Description lineClamp={2} mb={4}>
            {product.description}
          </Card.Description>

          <Box display="flex" alignItems="center" gap={2}>
            <Text textStyle="h5" color="brand.600">
              {formatPrice(product.price)}
            </Text>
            
            {hasDiscount && (
              <Text
                textStyle="bodySmall"
                textDecoration="line-through"
                color="fg.muted"
              >
                {formatPrice(product.compareAtPrice!)}
              </Text>
            )}
          </Box>

          {product.category && (
            <Badge mt={2} colorPalette="blue" size="sm">
              {product.category}
            </Badge>
          )}
        </Card.Body>

        <Card.Footer>
          <Button
            width="100%"
            colorPalette="brand"
            disabled={product.inventory === 0}
          >
            {product.inventory === 0 ? 'Out of Stock' : 'View Details'}
          </Button>
        </Card.Footer>
      </Card.Root>
    </Link>
  );
}
