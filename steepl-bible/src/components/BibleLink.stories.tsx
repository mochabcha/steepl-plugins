import type { Meta, StoryObj } from '@storybook/react';
import { BibleLink } from './BibleLink';
import { BibleDrawerProvider } from '@/contexts/BibleDrawerContext';

const meta: Meta<typeof BibleLink> = {
  title: 'Molecules/Bible/BibleLink',
  component: BibleLink,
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
type Story = StoryObj<typeof BibleLink>;

export const Default: Story = {
  args: {
    reference: 'John 3:16',
  },
};

export const WithBook: Story = {
  args: {
    reference: 'Genesis 1:1',
  },
};

export const WithChapterAndVerse: Story = {
  args: {
    reference: 'Romans 8:28',
  },
};

export const WithVerseRange: Story = {
  args: {
    reference: 'Psalm 23:1-6',
  },
};

export const LongReference: Story = {
  args: {
    reference: '1 Corinthians 13:4-8',
  },
};
