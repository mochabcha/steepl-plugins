import type { Meta, StoryObj } from '@storybook/react';
import EventUpdate from './EventUpdate';

const meta: Meta<typeof EventUpdate> = {
  title: 'Molecules/Events/EventUpdate',
  component: EventUpdate,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof EventUpdate>;

export const Default: Story = {
  args: {
    update: {
      id: '1',
      content: 'Event has been updated',
      createdAt: new Date().toISOString(),
    },
  },
};
