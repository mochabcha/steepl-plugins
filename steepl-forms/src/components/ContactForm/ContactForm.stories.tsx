import type { Meta, StoryObj } from '@storybook/react'
import { ContactForm } from './ContactForm'
import { mockFormFields } from '@/__storybook__/mockData'

const meta: Meta<typeof ContactForm> = {
  title: 'Organisms/ContactForm',
  component: ContactForm,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof ContactForm>

export const Default: Story = { args: { title: 'Get in Touch', fields: mockFormFields } }
export const WithDescription: Story = { args: { title: 'Contact Us', description: 'We would love to hear from you', fields: mockFormFields } }
export const SimpleForm: Story = { args: { fields: mockFormFields } }
