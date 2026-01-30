import type { Meta, StoryObj } from '@storybook/react'
import { MapEmbed } from './MapEmbed'

const meta: Meta<typeof MapEmbed> = {
  title: 'Molecules/MapEmbed',
  component: MapEmbed,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof MapEmbed>

export const Default: Story = { args: { latitude: 40.7128, longitude: -74.0060 } }
export const WithTitle: Story = { args: { latitude: 40.7128, longitude: -74.0060, title: 'Location' } }
