import type { Meta, StoryObj } from '@storybook/react';
import SignInView from './SignInForm';

const meta: Meta<typeof SignInView> = {
  title: 'Organisms/Auth/SignInForm',
  component: SignInView,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SignInView>;

export const Default: Story = {};
