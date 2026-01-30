import type { Meta, StoryObj } from '@storybook/react';
import { MemberBadge } from './MemberBadge';

const meta: Meta<typeof MemberBadge> = {
  title: 'Organisms/Sermon/MemberBadge',
  component: MemberBadge,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof MemberBadge>;

export const Default: Story = {
  args: {
    member: {
      id: '1',
      name: 'Pastor John',
      role: 'Lead Pastor',
    },
  },
};
