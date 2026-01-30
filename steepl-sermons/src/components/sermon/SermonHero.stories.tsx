import type { Meta, StoryObj } from '@storybook/react';
import SermonHero from './SermonHero';

const meta: Meta<typeof SermonHero> = {
  title: 'Organisms/Sermon/SermonHero',
  component: SermonHero,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SermonHero>;

export const Default: Story = {
  args: {
    title: 'Sunday Sermon',
    preacher: 'Pastor John',
    date: new Date().toISOString(),
  },
};
