import type { Meta, StoryObj } from '@storybook/react';
import { AvatarList } from './AvatarList';
import { mockUsers } from '@/__storybook__/mockData';

const meta: Meta<typeof AvatarList> = {
  title: 'Molecules/Updates/AvatarList',
  component: AvatarList,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof AvatarList>;

export const Default: Story = {
  args: {
    members: mockUsers.map((user) => ({
      id: user.id,
      name: user.name,
      avatar: user.avatar?.url,
      role: user.role,
    })),
    max: 5,
    showCount: true,
  },
};
