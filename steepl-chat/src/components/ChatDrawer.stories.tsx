import type { Meta, StoryObj } from '@storybook/react';
import { ChatDrawer } from './ChatDrawer';

const meta: Meta<typeof ChatDrawer> = {
  title: 'Organisms/Community/ChatDrawer',
  component: ChatDrawer,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ChatDrawer>;

export const Default: Story = {
  args: {
    isOpen: true,
    onClose: () => {},
  },
};
