import type { Block } from 'payload';
import { sectionControls, variableQueries, titleSubtitleWithPreview, getCollectionQueryFields } from '@steepl/core';

export const FeaturedBlog: Block = {
  slug: 'featured-blog',
  labels: {
    singular: '⚠️ Featured Blog Post (DEPRECATED)',
    plural: '⚠️ Featured Blog Posts (DEPRECATED)',
  },
  fields: [
    variableQueries,
    ...titleSubtitleWithPreview({
      titleDefault: 'Featured Post',
    }),
    {
      name: 'autoFetch',
      type: 'checkbox',
      label: 'Auto-fetch Latest Featured Post',
      defaultValue: true,
      admin: {
        description: 'Automatically fetch the most recent featured blog post',
      },
    },
    {
      name: 'specificPost',
      type: 'relationship',
      relationTo: 'blog',
      label: 'Specific Post',
      admin: {
        description: 'Select a specific post to feature',
        condition: (data, siblingData) => !siblingData?.autoFetch,
      },
    },
    ...getCollectionQueryFields({
      showDataSource: false,
      defaultLimit: 1,
      includePreview: true,
    }),
    {
      name: 'layout',
      type: 'select',
      label: 'Layout',
      options: [
        { label: 'Hero', value: 'hero' },
        { label: 'Card', value: 'card' },
        { label: 'Minimal', value: 'minimal' },
      ],
      defaultValue: 'hero',
    },
    {
      name: 'showExcerpt',
      type: 'checkbox',
      label: 'Show Excerpt',
      defaultValue: true,
    },
    {
      name: 'showAuthor',
      type: 'checkbox',
      label: 'Show Author',
      defaultValue: true,
    },
    {
      name: 'showDate',
      type: 'checkbox',
      label: 'Show Date',
      defaultValue: true,
    },
    {
      name: 'showImage',
      type: 'checkbox',
      label: 'Show Image',
      defaultValue: true,
    },
    ...sectionControls,
  ],
};
