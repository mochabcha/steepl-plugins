import type { Block } from 'payload';
import { sectionControls } from '../fields/sectionControls';
import { variableQueries } from '../fields/variableQueries';
import { textFieldWithPreview } from '../fields/textFieldWithPreview';

export const MapEmbed: Block = {
  slug: 'map-embed',
  labels: {
    singular: 'Map Embed',
    plural: 'Map Embeds',
  },
  fields: [
    variableQueries,
    ...textFieldWithPreview({
      name: 'title',
      label: 'Map Title',
      required: true,
    }),
    {
      name: 'address',
      type: 'textarea',
      label: 'Address',
      required: true,
      admin: {
        description: 'Full address to display on map',
      },
    },
    {
      name: 'mapUrl',
      type: 'text',
      label: 'Google Maps Embed URL',
      admin: {
        description: 'Optional: Custom Google Maps embed URL',
      },
    },
    {
      name: 'height',
      type: 'number',
      label: 'Map Height (px)',
      defaultValue: 400,
      min: 200,
      max: 800,
    },
    {
      name: 'showDirections',
      type: 'checkbox',
      label: 'Show Directions Link',
      defaultValue: true,
    },
    ...sectionControls,
  ],
};
