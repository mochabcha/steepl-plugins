import type { Meta, StoryObj } from '@storybook/react';
import JoinMinistryButton from './JoinMinistryButton';
import { ToasterProvider } from '@/components/ui/Toaster';
import { Box } from '@chakra-ui/react';

const meta: Meta<typeof JoinMinistryButton> = {
  title: 'Molecules/JoinMinistryButton',
  component: JoinMinistryButton,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <ToasterProvider>
        <Box display="flex" justifyContent="center" alignItems="center" minH="200px" bg="surface.subtle" p={6} borderRadius="xl">
          <Story />
        </Box>
      </ToasterProvider>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof JoinMinistryButton>;

export const Default: Story = {
  args: {
    ministryId: 'ministry-123',
    onSubmit: async () => {
      console.log('Mock join request sent');
      return { ok: true } as const;
    },
  },
};
