import type { Block } from 'payload';
import { sectionControls } from '../fields/sectionControls';
import { variableQueries } from '../fields/variableQueries';
import { titleSubtitleWithPreview } from '../fields/textFieldWithPreview';
import { getCollectionQueryFields } from '../fields/collectionQueryFields';

export const RecentNotes: Block = {
  slug: 'recent-notes',
  labels: {
    singular: '⚠️ Recent Sermon Notes (DEPRECATED)',
    plural: '⚠️ Recent Sermon Notes (DEPRECATED)',
  },
  fields: [
    variableQueries,
    ...titleSubtitleWithPreview({
      titleDefault: 'Latest Sermon Notes',
    }),
    ...getCollectionQueryFields({
      showDataSource: false,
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
    ...sectionControls,
  ],
};
