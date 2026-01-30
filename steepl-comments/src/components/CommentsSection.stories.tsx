import type { Meta, StoryObj } from '@storybook/react';
import { CommentsSection } from './CommentsSection';

const meta: Meta<typeof CommentsSection> = {
  title: 'Organisms/Community/CommentsSection',
  component: CommentsSection,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof CommentsSection>;

export const Default: Story = {
  args: {
    contentType: 'sermon',
    contentId: 'sermon-123',
  },
};
