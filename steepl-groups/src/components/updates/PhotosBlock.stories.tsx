import type { Meta, StoryObj } from '@storybook/react';
import { PhotosBlock } from './PhotosBlock';

const meta: Meta<typeof PhotosBlock> = {
  title: 'Organisms/Updates/PhotosBlock',
  component: PhotosBlock,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof PhotosBlock>;

export const Default: Story = {
  args: {
    context: {
      ministryId: 'ministry-123',
    },
  },
};

export const ForEvent: Story = {
  args: {
    context: {
      eventId: 'event-456',
    },
  },
};
