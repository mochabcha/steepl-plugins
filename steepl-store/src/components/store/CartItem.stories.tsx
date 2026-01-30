import type { Meta, StoryObj } from '@storybook/react';
import { CartItemComponent } from './CartItem';

const meta: Meta<typeof CartItemComponent> = {
  title: 'Organisms/Store/CartItem',
  component: CartItemComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof CartItemComponent>;

export const Default: Story = {
  args: {
    item: {
      id: '1',
      productId: 'product-1',
      name: 'T-Shirt',
      price: 25.00,
      quantity: 1,
    },
  },
};
