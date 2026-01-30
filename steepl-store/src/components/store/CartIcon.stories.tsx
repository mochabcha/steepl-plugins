import type { Meta, StoryObj } from '@storybook/react';
import { CartIcon } from './CartIcon';

const meta: Meta<typeof CartIcon> = {
  title: 'Organisms/Store/CartIcon',
  component: CartIcon,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof CartIcon>;

export const Default: Story = {};

export const WithItems: Story = {
  args: {
    itemCount: 3,
  },
};
