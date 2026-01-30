import type { Meta, StoryObj } from '@storybook/react';
import { CommentSection } from './CommentSection';

const meta: Meta<typeof CommentSection> = {
  title: 'Organisms/Updates/CommentSection',
  component: CommentSection,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof CommentSection>;

export const Default: Story = {
  args: {
    updateId: 'update-123',
  },
};
