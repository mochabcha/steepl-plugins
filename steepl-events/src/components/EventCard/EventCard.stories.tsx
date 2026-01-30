import type { Meta, StoryObj } from '@storybook/react'
import { EventCard } from './EventCard'
import { mockEvent } from '@/__storybook__/mockData'

/**
 * EventCard - Event display card
 * 
 * Shows event details including title, date, location, and description.
 * 
 * @component
 */
const meta: Meta<typeof EventCard> = {
  title: 'Molecules/EventCard',
  component: EventCard,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof EventCard>

export const Default: Story = { args: { event: mockEvent } }
export const Upcoming: Story = { args: { event: mockEvent } }
export const PastEvent: Story = { args: { event: { ...mockEvent, start: '2025-10-17T10:00:00Z' } } }
