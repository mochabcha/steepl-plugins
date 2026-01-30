import type { Meta, StoryObj } from '@storybook/react';
import { UpdateComposer } from './UpdateComposer';

const meta: Meta<typeof UpdateComposer> = {
  title: 'Organisms/Updates/UpdateComposer',
  component: UpdateComposer,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof UpdateComposer>;

export const Default: Story = {
  args: {
    context: {
      profileId: 'user-123',
    },
  },
};

export const WithMinistry: Story = {
  args: {
    context: {
      profileId: 'user-123',
      ministryId: 'ministry-456',
    },
  },
};

export const WithEvent: Story = {
  args: {
    context: {
      profileId: 'user-123',
      eventId: 'event-789',
    },
  },
};
