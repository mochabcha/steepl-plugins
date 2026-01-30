import type { Block } from 'payload';
import { sectionControls } from '../fields/sectionControls';
import { variableQueries } from '../fields/variableQueries';
import { titleSubtitleWithPreview } from '../fields/textFieldWithPreview';
import { getCollectionQueryFields } from '../fields/collectionQueryFields';

export const UpcomingEvents: Block = {
  slug: 'upcoming-events',
  labels: {
    singular: '⚠️ Upcoming Events (DEPRECATED)',
    plural: '⚠️ Upcoming Events (DEPRECATED)',
  },
  fields: [
    variableQueries,
    ...titleSubtitleWithPreview({
      titleDefault: 'Upcoming Events',
    }),
    ...getCollectionQueryFields({
      showDataSource: false,
      defaultLimit: 6,
      includePreview: true,
    }),
    {
      name: 'layout',
      type: 'select',
      label: 'Layout',
      options: [
        { label: 'Carousel', value: 'carousel' },
        { label: 'Grid', value: 'grid' },
        { label: 'List', value: 'list' },
      ],
      defaultValue: 'carousel',
    },
    {
      name: 'showViewAllButton',
      type: 'checkbox',
      label: 'Show "View All" Button',
      defaultValue: true,
    },
    ...sectionControls,
  ],
};
