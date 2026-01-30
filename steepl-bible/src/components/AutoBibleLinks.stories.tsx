import type { Meta, StoryObj } from '@storybook/react';
import { AutoBibleLinks } from './AutoBibleLinks';
import { BibleDrawerProvider } from '@/contexts/BibleDrawerContext';

const meta: Meta<typeof AutoBibleLinks> = {
  title: 'Molecules/Bible/AutoBibleLinks',
  component: AutoBibleLinks,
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
type Story = StoryObj<typeof AutoBibleLinks>;

export const Default: Story = {
  render: () => (
    <AutoBibleLinks>
      Read John 3:16 and Romans 8:28 for encouragement.
    </AutoBibleLinks>
  ),
};
