import type { Block } from 'payload';
import { sectionControls } from '../fields/sectionControls';
import { variableQueries } from '../fields/variableQueries';
import { textFieldWithPreview } from '../fields/textFieldWithPreview';

export const ContactForm: Block = {
  slug: 'contact-form',
  labels: {
    singular: 'Contact Form',
    plural: 'Contact Forms',
  },
  fields: [
    variableQueries,
    ...textFieldWithPreview({
      name: 'title',
      label: 'Form Title',
      defaultValue: 'Get in Touch',
    }),
    ...textFieldWithPreview({
      name: 'description',
      label: 'Form Description',
      type: 'textarea',
    }),
    {
      name: 'formId',
      type: 'text',
      label: 'Form ID',
      required: true,
      admin: {
        description: 'Unique identifier for this form',
      },
    },
    {
      name: 'submitButtonText',
      type: 'text',
      label: 'Submit Button Text',
      defaultValue: 'Send Message',
    },
    {
      name: 'successMessage',
      type: 'textarea',
      label: 'Success Message',
      defaultValue: 'Thank you for your message. We\'ll get back to you soon!',
    },
    ...sectionControls,
  ],
};
