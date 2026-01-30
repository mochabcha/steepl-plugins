import type { Meta, StoryObj } from '@storybook/react';
import { FilesBrowser } from './FilesBrowser';

const meta: Meta<typeof FilesBrowser> = {
  title: 'Organisms/Updates/FilesBrowser',
  component: FilesBrowser,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof FilesBrowser>;

export const Default: Story = {};
