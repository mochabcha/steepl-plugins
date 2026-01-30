import type { Meta, StoryObj } from '@storybook/react';
import EventSignupForm from './EventSignupForm';

const meta: Meta<typeof EventSignupForm> = {
  title: 'Organisms/Events/EventSignupForm',
  component: EventSignupForm,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof EventSignupForm>;

export const Default: Story = {
  args: {
    eventId: 'event-123',
  },
};
