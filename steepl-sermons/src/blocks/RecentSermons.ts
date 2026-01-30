import type { Block } from 'payload';
import { sectionControls } from '../fields/sectionControls';
import { variableQueries } from '../fields/variableQueries';
import { titleSubtitleWithPreview } from '../fields/textFieldWithPreview';
import { getCollectionQueryFields } from '../fields/collectionQueryFields';

export const RecentSermons: Block = {
  slug: 'recent-sermons',
  labels: {
    singular: '⚠️ Recent Sermons (DEPRECATED)',
    plural: '⚠️ Recent Sermons (DEPRECATED)',
  },
  fields: [
    variableQueries,
    ...titleSubtitleWithPreview({
      titleDefault: 'Recent Sermons',
    }),
    // Note: This block is deprecated. Collection is hardcoded to 'sermons'
    // Use ContentGrid with "Recent" query template instead
    ...getCollectionQueryFields({
      showDataSource: false, // No data source toggle - always sermons
      defaultLimit: 3,
      includePreview: true,
    }),
    {
      name: 'layout',
      type: 'select',
      label: 'Layout',
      options: [
        { label: 'Grid', value: 'grid' },
        { label: 'List', value: 'list' },
        { label: 'Carousel', value: 'carousel' },
      ],
      defaultValue: 'grid',
    },
    {
      name: 'columns',
      type: 'select',
      label: 'Grid Columns',
      options: [
        { label: '2 Columns', value: '2' },
        { label: '3 Columns', value: '3' },
        { label: '4 Columns', value: '4' },
      ],
      defaultValue: '3',
      admin: {
        condition: (data, siblingData) => siblingData?.layout === 'grid',
      },
    },
    {
      name: 'showPreacher',
      type: 'checkbox',
      label: 'Show Preacher',
      defaultValue: true,
    },
    {
      name: 'showDate',
      type: 'checkbox',
      label: 'Show Date',
      defaultValue: true,
    },
    {
      name: 'showSeries',
      type: 'checkbox',
      label: 'Show Series',
      defaultValue: true,
    },
    ...sectionControls,
  ],
};
