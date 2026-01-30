import type { Block } from 'payload';
import { sectionControls } from '../fields/sectionControls';
import { variableQueries } from '../fields/variableQueries';
import { titleSubtitleWithPreview } from '../fields/textFieldWithPreview';

export const PricingTable: Block = {
  slug: 'pricing-table',
  labels: {
    singular: 'Pricing Table',
    plural: 'Pricing Tables',
  },
  fields: [
    // ===== DYNAMIC VARIABLES =====
    variableQueries,
    
    // ===== CONTENT =====
    {
      type: 'collapsible',
      label: 'Pricing Content',
      admin: {
        initCollapsed: false,
        description: 'Section title and pricing plans',
      },
      fields: [
        ...titleSubtitleWithPreview({
          titleDefault: 'Pricing Plans',
        }),
        {
          name: 'plans',
          type: 'array',
          label: 'Pricing Plans',
          minRows: 1,
          maxRows: 4,
          fields: [
            {
              name: 'name',
              type: 'text',
              label: 'Plan Name',
              required: true,
            },
            {
              name: 'price',
              type: 'text',
              label: 'Price',
              required: true,
            },
            {
              name: 'period',
              type: 'text',
              label: 'Billing Period',
              defaultValue: 'per month',
            },
            {
              name: 'description',
              type: 'textarea',
              label: 'Plan Description',
            },
            {
              name: 'features',
              type: 'array',
              label: 'Features',
              fields: [
                {
                  name: 'feature',
                  type: 'text',
                  label: 'Feature',
                  required: true,
                },
              ],
            },
            {
              name: 'buttonText',
              type: 'text',
              label: 'Button Text',
              defaultValue: 'Get Started',
            },
            {
              name: 'buttonUrl',
              type: 'text',
              label: 'Button URL',
              required: true,
            },
            {
              name: 'highlighted',
              type: 'checkbox',
              label: 'Highlight This Plan',
              defaultValue: false,
            },
          ],
        },
      ],
    },
    
    ...sectionControls,
  ],
};
