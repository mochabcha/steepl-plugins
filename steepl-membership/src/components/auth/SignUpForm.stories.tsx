import type { Meta, StoryObj } from '@storybook/react';
import SignUpView from './SignUpForm';

const meta: Meta<typeof SignUpView> = {
  title: 'Organisms/Auth/SignUpForm',
  component: SignUpView,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SignUpView>;

export const Default: Story = {};
