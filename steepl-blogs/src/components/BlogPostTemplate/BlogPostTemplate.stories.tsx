import type { Meta, StoryObj } from '@storybook/react';
import { BlogPostTemplate } from './BlogPostTemplate';
import { Box, Heading, Text, Tag, HStack } from '@chakra-ui/react';

const meta: Meta<typeof BlogPostTemplate> = {
  title: 'Templates/BlogPostTemplate',
  component: BlogPostTemplate,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof BlogPostTemplate>;

const mockContent = (
  <Box>
    <Text textStyle="body" mb={4}>
      This is the blog post content. It contains paragraphs, headings, and other rich text elements.
    </Text>
    <Text textStyle="body" mb={4}>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
    </Text>
  </Box>
);

const mockSidebar = (
  <Box bg="surface.subtle" p={6} borderRadius="xl">
    <Heading textStyle="h6" mb={3}>Related Posts</Heading>
    <Text textStyle="bodySmall" color="fg.muted">
      Post 1<br />
      Post 2<br />
      Post 3
    </Text>
  </Box>
);

export const Default: Story = {
  args: {
    title: 'Blog Post Title',
    author: 'John Smith',
    publishedDate: '2025-01-15',
    children: mockContent,
  },
};

export const WithTags: Story = {
  args: {
    title: 'Blog Post with Tags',
    author: 'Jane Doe',
    publishedDate: '2025-01-15',
    tags: ['Faith', 'Community', 'Worship'],
    children: mockContent,
  },
};

export const WithSidebar: Story = {
  args: {
    title: 'Blog Post with Sidebar',
    author: 'John Smith',
    publishedDate: '2025-01-15',
    children: mockContent,
    sidebar: mockSidebar,
  },
};

export const WithFeaturedImage: Story = {
  args: {
    title: 'Blog Post with Image',
    author: 'Jane Doe',
    publishedDate: '2025-01-15',
    featuredImage: (
      <Box w="full" h="400px" bg="gray.300" borderRadius="xl" />
    ),
    children: mockContent,
  },
};
