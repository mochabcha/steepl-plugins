import type { Meta, StoryObj } from '@storybook/react';
import { ReactionBar } from './ReactionBar';
import { createEmptyStats } from '@/domain/update';

const meta: Meta<typeof ReactionBar> = {
  title: 'Molecules/Updates/ReactionBar',
  component: ReactionBar,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ReactionBar>;

const baseStats = createEmptyStats();
baseStats.reactions.like = 12;
baseStats.reactions.love = 4;
baseStats.reactions.amen = 2;
baseStats.comments = 5;

const mockUpdate = {
  id: 'update-123',
  authorId: 'user-1',
  createdAt: new Date().toISOString(),
  text: 'Excited for the upcoming outreach weekend! 🎉',
  media: [],
  link: undefined,
  audience: 'public' as const,
  relations: { profileId: 'profile-1' },
  stats: baseStats,
  permissions: {
    canEdit: true,
    canDelete: true,
    canReact: true,
    canComment: true,
  },
} satisfies Parameters<typeof ReactionBar>[0]['update'];

export const Default: Story = {
  args: {
    update: mockUpdate,
    userReaction: 'like',
    onAddReaction: async ({ type }) => console.log('Add reaction', type),
    onRemoveReaction: async () => console.log('Remove reaction'),
  },
};
