import type { Meta, StoryObj } from '@storybook/react';
import { ChatBubble } from './ChatBubble';

const meta: Meta<typeof ChatBubble> = {
  title: 'Molecules/Community/ChatBubble',
  component: ChatBubble,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ChatBubble>;

export const Default: Story = {
  args: {
    message: {
      id: '1',
      messageType: 'text',
      sender: { id: '1', email: 'john@example.com', name: 'John Smith' },
      recipient: { id: '2', email: 'me@example.com', name: 'Me' },
      message: 'Hello, how are you?',
      createdAt: new Date().toISOString(),
      isRead: false,
    },
  },
};

export const FromSelf: Story = {
  args: {
    message: {
      id: '2',
      messageType: 'text',
      sender: { id: '2', email: 'me@example.com', name: 'Me' },
      recipient: { id: '1', email: 'john@example.com', name: 'John Smith' },
      message: 'I\'m doing great, thanks for asking!',
      createdAt: new Date().toISOString(),
      isRead: true,
    },
  },
};

export const LongMessage: Story = {
  args: {
    message: {
      id: '3',
      messageType: 'text',
      sender: { id: '3', email: 'jane@example.com', name: 'Jane Doe' },
      recipient: { id: '2', email: 'me@example.com', name: 'Me' },
      message: 'This is a much longer message that contains multiple sentences. It should wrap properly within the chat bubble and maintain good readability. The chat bubble should adapt to the content length.',
      createdAt: new Date().toISOString(),
      isRead: false,
    },
  },
};

export const WithTimestamp: Story = {
  args: {
    message: {
      id: '4',
      messageType: 'text',
      sender: { id: '1', email: 'john@example.com', name: 'John Smith' },
      recipient: { id: '2', email: 'me@example.com', name: 'Me' },
      message: 'Message with visible timestamp',
      createdAt: '2024-01-15T10:30:00Z',
      isRead: false,
    },
  },
};
