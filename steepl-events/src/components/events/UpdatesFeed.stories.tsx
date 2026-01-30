import type { Meta, StoryObj } from '@storybook/react';
import { UpdatesFeed } from './UpdatesFeed';

const meta: Meta<typeof UpdatesFeed> = {
  title: 'Organisms/Events/UpdatesFeed',
  component: UpdatesFeed,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof UpdatesFeed>;

export const Default: Story = {
  args: {
    eventId: 'event-123',
  },
};
