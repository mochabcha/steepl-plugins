/**
 * Atoms - Basic UI Elements
 * 
 * Atoms are the foundational building blocks that cannot be broken down further.
 * All atoms use theme tokens and enforce theme consistency.
 * 
 * Chakra UI provides most atoms, but we extend them with:
 * - Theme token enforcement
 * - Custom variants
 * - Site-specific behavior
 */

'use client';

// Layout atoms
export { Box, Flex, Grid, GridItem, Stack, HStack, VStack, Spacer, Container, Center } from '@chakra-ui/react';

// Typography atoms
export { Text, Heading } from '@chakra-ui/react';

// Interactive atoms
export { Button, IconButton, CloseButton } from '@chakra-ui/react';

// Form atoms
export { Input, Textarea } from '@chakra-ui/react';

// Media atoms
export { Image, AspectRatio } from '@chakra-ui/react';

// Navigation atoms
export { Link } from '@chakra-ui/react';

// Display atoms
export { Badge, Tag, Avatar, Card } from '@chakra-ui/react';

// Feedback atoms
export { Spinner, Skeleton } from '@chakra-ui/react';

// Misc atoms
export { Separator, Separator as Divider, Icon } from '@chakra-ui/react';
