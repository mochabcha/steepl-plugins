import type { CollectionConfig } from 'payload';

const previewHost = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || 'http://localhost:3000';

const SermonNotes: CollectionConfig = {
  slug: 'sermon-notes',
  labels: { singular: 'Sermon Note', plural: 'Sermon Notes' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'updatedAt'],
    preview: (doc: { slug?: string }) => (doc?.slug ? `${previewHost}/api/preview?collection=sermon-notes&slug=${doc.slug}` : null),
    description: '📤 Use the JSON Upload tool in the admin panel to bulk import sermon notes.',
  },
  access: { read: () => true, create: () => true, update: () => true, delete: () => true },
  timestamps: true,
  versions: { drafts: true, maxPerDoc: 50 },
  fields: [
    { name: 'slug', type: 'text', required: true, unique: true },
    { name: 'title', type: 'text', required: true },
    {
      name: 'body',
      type: 'richText',
      required: true,
      admin: { description: 'Draft devotional content generated via the REV pipeline.' },
    },
    { 
      name: 'attachedSermonSlugs', 
      type: 'array', 
      fields: [{ name: 'slug', type: 'text' }],
      admin: { description: 'DEPRECATED: Use attachedSermons relationship instead' },
    },
    {
      name: 'attachedSermons',
      type: 'relationship',
      relationTo: 'sermons',
      hasMany: true,
      admin: {
        description: 'Sermons this note is related to',
      },
    },
  ],
};

export default SermonNotes;
