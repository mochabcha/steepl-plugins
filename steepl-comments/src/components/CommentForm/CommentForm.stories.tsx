import type { Meta, StoryObj } from '@storybook/react';
import { CommentForm } from './CommentForm';
import { ToasterProvider } from '@/components/ui/Toaster';

const meta: Meta<typeof CommentForm> = {
  title: 'Molecules/Community/CommentForm',
  component: CommentForm,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <ToasterProvider>
        <Story />
      </ToasterProvider>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CommentForm>;

export const Default: Story = {
  args: {
    onSubmit: () => {},
  },
};
