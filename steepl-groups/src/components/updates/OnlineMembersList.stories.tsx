import type { Meta, StoryObj } from '@storybook/react';
import { OnlineMembersList } from './OnlineMembersList';

const meta: Meta<typeof OnlineMembersList> = {
  title: 'Organisms/Updates/OnlineMembersList',
  component: OnlineMembersList,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof OnlineMembersList>;

export const Default: Story = {};
