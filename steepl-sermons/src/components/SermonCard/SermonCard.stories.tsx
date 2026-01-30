import type { Meta, StoryObj } from '@storybook/react'
import { SermonCard } from './SermonCard'
import { mockSermon } from '@/__storybook__/mockData'

/**
 * SermonCard - Sermon display card
 * 
 * Shows sermon details including title, date, speaker, and media.
 * 
 * @component
 */
const meta: Meta<typeof SermonCard> = {
  title: 'Molecules/SermonCard',
  component: SermonCard,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof SermonCard>

export const Default: Story = { args: { sermon: mockSermon } }
export const WithVideo: Story = { args: { sermon: mockSermon } }
export const AudioOnly: Story = { args: { sermon: { ...mockSermon, videoUrl: undefined } } }
