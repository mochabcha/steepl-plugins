import type { Meta, StoryObj } from '@storybook/react';
import { ProductGallery } from './ProductGallery';

const meta: Meta<typeof ProductGallery> = {
  title: 'Organisms/Store/ProductGallery',
  component: ProductGallery,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ProductGallery>;

export const Default: Story = {
  args: {
    images: [
      { id: '1', url: '/placeholder.jpg', alt: 'Product 1' },
      { id: '2', url: '/placeholder.jpg', alt: 'Product 2' },
    ],
  },
};
