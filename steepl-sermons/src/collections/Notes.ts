import type { CollectionConfig } from 'payload';
import { autoGenerateSlug } from '../utils/slugify';

const previewHost = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || 'http://localhost:3000';

const Notes: CollectionConfig = {
  slug: 'notes',
  labels: {
    singular: 'Note',
    plural: 'Notes',
  },
  hooks: {
    beforeChange: [
      ({ data }) => {
        autoGenerateSlug(data);
        return data;
      },
    ],
  },
  access: {
    read: () => true,
    create: () => true,
    update: () => true,
    delete: () => true,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'scripture', 'parentSermon', 'createdAt'],
    preview: (doc: { slug?: string }) => (doc?.slug ? `${previewHost}/api/preview?collection=notes&slug=${doc.slug}` : null),
    description: '📤 Use the JSON Upload tool in the admin panel to bulk import devotional notes.',
  },
  timestamps: true,
  versions: { drafts: true, maxPerDoc: 10 },
  fields: [
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: { description: 'URL-friendly identifier for this note.' },
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: { description: 'Main theme or title of this devotional note.' },
    },
    {
      name: 'scripture',
      type: 'text',
      required: true,
      admin: { description: 'Primary scripture reference (e.g., "John 3:16" or "Romans 8:28-30").' },
    },
    {
      name: 'encouragement',
      type: 'textarea',
      required: true,
      admin: { description: '2-3 sentences of encouragement based on the sermon point.' },
    },
    {
      name: 'practice',
      type: 'textarea',
      required: true,
      admin: { description: 'Practical action step the reader can take this week.' },
    },
    {
      name: 'body',
      type: 'richText',
      admin: { description: 'Optional expanded content for this note.' },
    },
    {
      name: 'parentSermon',
      type: 'relationship',
      relationTo: 'sermons',
      required: true,
      admin: { description: 'The sermon this note was derived from.' },
    },
    {
      name: 'generatedBy',
      type: 'select',
      options: [
        { label: 'Manual', value: 'manual' },
        { label: 'AI Generated', value: 'ai' },
      ],
      defaultValue: 'manual',
      admin: { description: 'How this note was created.' },
    },
    {
      name: 'tags',
      type: 'array',
      fields: [{ name: 'tag', type: 'text' }],
      admin: { description: 'Topical tags for categorization and search.' },
    },
  ],
};

export default Notes;
