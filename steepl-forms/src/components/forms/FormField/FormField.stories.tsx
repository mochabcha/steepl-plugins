import type { Meta, StoryObj } from '@storybook/react'
import { useForm, FormProvider } from 'react-hook-form'
import FormField from './FormField'

const meta: Meta<typeof FormField> = {
  title: 'Molecules/Forms/FormField',
  component: FormField,
  tags: ['autodocs'],
  decorators: [
    (Story) => {
      const methods = useForm({ defaultValues: { email: '', message: '' } })
      return (
        <FormProvider {...methods}>
          <form>
            <Story control={methods.control} />
          </form>
        </FormProvider>
      )
    },
  ],
  argTypes: {
    control: {
      table: {
        disable: true,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof FormField>;

export const Default: Story = {
  args: {
    name: 'email',
    label: 'Email',
    type: 'email',
    placeholder: 'name@example.com',
  },
};

export const Textarea: Story = {
  args: {
    name: 'message',
    label: 'Message',
    textarea: true,
    placeholder: 'Share your thoughts...',
  },
};
