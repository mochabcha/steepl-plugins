import type { Meta, StoryObj } from '@storybook/react';
import { UpdatesFeed } from './UpdatesFeed';

const meta: Meta<typeof UpdatesFeed> = {
  title: 'Organisms/Updates/UpdatesFeed',
  component: UpdatesFeed,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof UpdatesFeed>;

export const Default: Story = {
  args: {
    queryOptions: {
      where: {},
      orderBy: 'createdAt',
      order: 'desc',
      limit: 10,
    },
  },
};

export const ForMinistry: Story = {
  args: {
    queryOptions: {
      where: { ministryId: 'ministry-123' },
      orderBy: 'createdAt',
      order: 'desc',
      limit: 10,
    },
  },
};
