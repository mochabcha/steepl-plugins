import type { Meta, StoryObj } from '@storybook/react';
import { StoreTemplate } from './StoreTemplate';
import { Box, Heading, Text, SimpleGrid, Button } from '@chakra-ui/react';

const meta: Meta<typeof StoreTemplate> = {
  title: 'Templates/StoreTemplate',
  component: StoreTemplate,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof StoreTemplate>;

const mockProducts = (
  <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={6}>
    {[1, 2, 3, 4, 5, 6].map((i) => (
      <Box key={i} bg="surface.subtle" p={6} borderRadius="xl">
        <Box w="full" h="200px" bg="gray.300" borderRadius="lg" mb={4} />
        <Heading textStyle="h6" mb={2}>Product {i}</Heading>
        <Text textStyle="bodySmall" color="fg.muted" mb={3}>
          $19.99
        </Text>
        <Button size="sm" width="full">Add to Cart</Button>
      </Box>
    ))}
  </SimpleGrid>
);

const mockFilters = (
  <Box bg="surface.subtle" p={6} borderRadius="xl">
    <Heading textStyle="h6" mb={4}>Filters</Heading>
    <Text textStyle="bodySmall" color="fg.muted">
      Category<br />
      Price Range<br />
      Sort By
    </Text>
  </Box>
);

export const Default: Story = {
  args: {
    children: mockProducts,
  },
};

export const WithFilters: Story = {
  args: {
    filters: mockFilters,
    children: mockProducts,
  },
};

export const WithCart: Story = {
  args: {
    showCart: true,
    children: mockProducts,
  },
};
