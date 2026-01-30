import type { Meta, StoryObj } from '@storybook/react';
import { VariantSelector } from './VariantSelector';

const meta: Meta<typeof VariantSelector> = {
  title: 'Organisms/Store/VariantSelector',
  component: VariantSelector,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof VariantSelector>;

export const Default: Story = {
  args: {
    variants: [
      { id: '1', name: 'Small', value: 's' },
      { id: '2', name: 'Medium', value: 'm' },
      { id: '3', name: 'Large', value: 'l' },
    ],
    onChange: () => {},
  },
};
