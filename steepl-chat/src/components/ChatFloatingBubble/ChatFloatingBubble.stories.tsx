import type { Meta, StoryObj } from '@storybook/react';
import { ChatFloatingBubble } from './ChatFloatingBubble';
import { ToasterProvider } from '@/components/ui/Toaster';
import { Box } from '@chakra-ui/react';

const meta: Meta<typeof ChatFloatingBubble> = {
  title: 'Molecules/Community/ChatFloatingBubble',
  component: ChatFloatingBubble,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <ToasterProvider>
        <Box position="relative" minH="480px" bg="surface.subtle" p={6} borderRadius="xl">
          <Story />
        </Box>
      </ToasterProvider>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ChatFloatingBubble>;

export const Default: Story = {
  args: {
    unreadCount: 4,
    currentUser: {
      id: 'user-1',
      email: 'jane@example.com',
      profile: {
        displayName: 'Jane Doe',
      },
    },
  },
};
