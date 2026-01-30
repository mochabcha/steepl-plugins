import type { Meta, StoryObj } from '@storybook/react';
import { SignupSection } from './SignupSection';

const meta: Meta<typeof SignupSection> = {
  title: 'Organisms/Events/SignupSection',
  component: SignupSection,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SignupSection>;

export const Default: Story = {
  args: {
    eventId: 'event-123',
  },
};
