'use client';

import { IconButton, Box, Badge } from '@chakra-ui/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import Link from 'next/link';
import { useCart } from '@/contexts/CartContext';

export function CartIcon() {
  const { itemCount } = useCart();

  return (
    <Box position="relative">
      <Link href="/cart">
        <IconButton
          aria-label="Shopping cart"
          variant="ghost"
          size="lg"
        >
          <FontAwesomeIcon icon={faShoppingCart} />
        </IconButton>
      </Link>
      
      {itemCount > 0 && (
        <Badge
          position="absolute"
          top="-2px"
          right="-2px"
          colorPalette="red"
          borderRadius="full"
          fontSize="xs"
          minW="20px"
          h="20px"
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          {itemCount > 99 ? '99+' : itemCount}
        </Badge>
      )}
    </Box>
  );
}
