import type { Meta, StoryObj } from '@storybook/react';
import { ProductDetail } from './ProductDetail';

const meta: Meta<typeof ProductDetail> = {
  title: 'Organisms/Store/ProductDetail',
  component: ProductDetail,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ProductDetail>;

export const Default: Story = {
  args: {
    product: {
      id: '1',
      name: 'Premium T-Shirt',
      price: 29.99,
      description: 'High quality cotton t-shirt',
    },
  },
};
