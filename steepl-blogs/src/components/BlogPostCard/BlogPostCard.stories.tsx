import type { Meta, StoryObj } from '@storybook/react'
import { BlogPostCard } from './BlogPostCard'
import { mockBlogPost } from '@/__storybook__/mockData'

/**
 * BlogPostCard - Displays a blog post in card format
 * 
 * Used to showcase blog posts in grids or lists. Includes title, excerpt,
 * featured image, and publish date. Composes the ContentCard molecule with
 * blog-specific formatting.
 * 
 * @component
 * @example
 * ```tsx
 * <BlogPostCard post={blogPost} />
 * ```
 */
const meta: Meta<typeof BlogPostCard> = {
  title: 'Molecules/BlogPostCard',
  component: BlogPostCard,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof BlogPostCard>

/**
 * Default - Standard blog post card
 * 
 * Shows a typical blog post with title, excerpt, featured image, and publish date.
 */
export const Default: Story = {
  args: {
    post: mockBlogPost,
  },
}

/**
 * With Long Title - Demonstrates text handling
 * 
 * Shows how the component handles longer blog post titles that might wrap to multiple lines.
 */
export const WithLongTitle: Story = {
  args: {
    post: {
      ...mockBlogPost,
      title: 'A Very Long Blog Post Title That Demonstrates How the Component Handles Extended Text',
    },
  },
}

/**
 * Without Image - Shows fallback behavior
 * 
 * Displays how the card renders when no featured image is available.
 */
export const WithoutImage: Story = {
  args: {
    post: {
      ...mockBlogPost,
      heroImage: null,
    },
  },
}
