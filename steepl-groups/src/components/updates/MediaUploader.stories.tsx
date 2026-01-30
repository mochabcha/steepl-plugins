import type { Meta, StoryObj } from '@storybook/react';
import { MediaUploader } from './MediaUploader';

const meta: Meta<typeof MediaUploader> = {
  title: 'Organisms/Updates/MediaUploader',
  component: MediaUploader,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof MediaUploader>;

export const Default: Story = {
  args: {
    onUpload: () => {},
  },
};
