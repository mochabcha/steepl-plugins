import type { Meta, StoryObj } from '@storybook/react';
import { CommentThread } from './CommentThread';

const meta: Meta<typeof CommentThread> = {
  title: 'Organisms/Community/CommentThread',
  component: CommentThread,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof CommentThread>;

export const Default: Story = {
  args: {
    comment: {
      id: '1',
      content: { root: { children: [] } },
      author: { id: '1', email: 'user@example.com' },
      createdAt: new Date().toISOString(),
      status: 'approved',
      threadDepth: 0,
    },
    contentType: 'sermon',
    contentId: 'sermon-123',
  },
};
