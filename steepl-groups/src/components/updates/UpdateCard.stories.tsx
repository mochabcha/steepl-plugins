import type { Meta, StoryObj } from '@storybook/react';
import { UpdateCard } from './UpdateCard';
import { createEmptyStats } from '@/domain/update';

const meta: Meta<typeof UpdateCard> = {
  title: 'Molecules/Updates/UpdateCard',
  component: UpdateCard,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof UpdateCard>;

const stats = createEmptyStats();
stats.reactions.like = 18;
stats.reactions.love = 6;
stats.reactions.praying = 3;
stats.comments = 4;

const mockUpdate = {
  id: 'update-42',
  authorId: 'user-123',
  createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
  updatedAt: undefined,
  text: 'Huge thank you to everyone who served at the outreach today! 🙌\n\nCheck out the highlight reel and feel free to add your reactions.',
  media: [
    {
      id: 'media-1',
      kind: 'image',
      src: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=640&h=640&fit=crop',
      alt: 'Serving together',
    },
    {
      id: 'media-2',
      kind: 'image',
      src: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=640&h=640&fit=crop',
      alt: 'Community outreach',
    },
  ],
  link: {
    url: 'https://example.com/outreach-recap',
    title: 'Community Outreach Recap',
    description: 'See photos, stories, and ways to stay involved after the event.',
    domain: 'example.com',
    image: 'https://images.unsplash.com/photo-1464998857633-50e59fbf2fe6?w=800&h=450&fit=crop',
  },
  audience: 'public' as const,
  relations: { profileId: 'profile-123' },
  stats,
  permissions: {
    canEdit: true,
    canDelete: true,
    canReact: true,
    canComment: true,
  },
} satisfies Parameters<typeof UpdateCard>[0]['update'];

export const Default: Story = {
  args: {
    update: mockUpdate,
  },
};
