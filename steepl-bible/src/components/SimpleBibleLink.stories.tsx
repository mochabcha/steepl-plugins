import type { Meta, StoryObj } from '@storybook/react';
import { SimpleBibleLink } from './SimpleBibleLink';
import { BibleDrawerProvider } from '@/contexts/BibleDrawerContext';

const meta: Meta<typeof SimpleBibleLink> = {
  title: 'Molecules/Bible/SimpleBibleLink',
  component: SimpleBibleLink,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <BibleDrawerProvider>
        <Story />
      </BibleDrawerProvider>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SimpleBibleLink>;

export const Default: Story = {
  args: {
    reference: 'John 3:16',
  },
};

export const CustomText: Story = {
  args: {
    reference: 'Romans 8:28',
    children: 'Click to read',
  },
};

export const InParagraph: Story = {
  render: () => (
    <p>
      For God so loved the world (<SimpleBibleLink reference="John 3:16">John 3:16</SimpleBibleLink>) 
      that He gave His only Son.
    </p>
  ),
};
