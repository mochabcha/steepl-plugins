import type { Meta, StoryObj } from '@storybook/react';
import { CommentReplyList } from './CommentReplyList';

const meta: Meta<typeof CommentReplyList> = {
  title: 'Organisms/Community/CommentReplyList',
  component: CommentReplyList,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof CommentReplyList>;

export const Default: Story = {
  args: {
    replies: [],
    contentType: 'sermon',
    contentId: 'sermon-123',
  },
};
