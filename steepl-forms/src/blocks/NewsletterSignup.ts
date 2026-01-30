import type { Block } from 'payload';
import { sectionControls } from '../fields/sectionControls';
import { variableQueries } from '../fields/variableQueries';
import { titleSubtitleWithPreview } from '../fields/textFieldWithPreview';

export const NewsletterSignup: Block = {
  slug: 'newsletter-signup',
  labels: {
    singular: 'Newsletter Signup',
    plural: 'Newsletter Signups',
  },
  fields: [
    variableQueries,
    ...titleSubtitleWithPreview({
      titleDefault: 'Stay Connected',
      subtitleDefault: 'Subscribe to our newsletter for updates',
    }),
    {
      name: 'buttonText',
      type: 'text',
      label: 'Button Text',
      defaultValue: 'Subscribe',
    },
    {
      name: 'placeholderText',
      type: 'text',
      label: 'Email Placeholder',
      defaultValue: 'Enter your email',
    },
    {
      name: 'successMessage',
      type: 'text',
      label: 'Success Message',
      defaultValue: 'Thanks for subscribing!',
    },
    {
      name: 'style',
      type: 'select',
      label: 'Style',
      options: [
        { label: 'Inline', value: 'inline' },
        { label: 'Stacked', value: 'stacked' },
        { label: 'Card', value: 'card' },
      ],
      defaultValue: 'inline',
    },
    ...sectionControls,
  ],
};
