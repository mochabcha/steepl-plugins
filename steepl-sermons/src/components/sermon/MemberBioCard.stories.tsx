import type { Meta, StoryObj } from '@storybook/react';
import { MemberBioCard } from './MemberBioCard';

const meta: Meta<typeof MemberBioCard> = {
  title: 'Organisms/Sermon/MemberBioCard',
  component: MemberBioCard,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof MemberBioCard>;

export const Default: Story = {
  args: {
    member: {
      id: '1',
      name: 'Pastor John',
      role: 'Lead Pastor',
      bio: 'Passionate about teaching God\'s Word',
    },
  },
};
