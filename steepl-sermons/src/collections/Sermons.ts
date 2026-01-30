import type { CollectionConfig } from 'payload';
import { autoGenerateSlug } from '../utils/slugify';

const previewHost = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || 'http://localhost:3000';

const Sermons: CollectionConfig = {
  slug: 'sermons',
  labels: {
    singular: 'Sermon',
    plural: 'Sermons',
  },
  access: {
    read: () => true,
    create: () => true,
    update: () => true,
    delete: () => true,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'date', 'minister', 'sermonSeries'],
    preview: (doc: { slug?: string }) => (doc?.slug ? `${previewHost}/api/preview?collection=sermons&slug=${doc.slug}` : null),
    description: '📤 Use the JSON Upload tool in the admin panel to bulk import sermons from transcripts.',
  },
  timestamps: true,
  versions: { drafts: true, maxPerDoc: 25 },
  fields: [
    { name: 'slug', type: 'text', required: true, unique: true },
    { name: 'title', type: 'text', required: true },
    {
      name: 'summary',
      type: 'richText',
      admin: { description: 'Short overview displayed on sermon pages.' },
    },
    {
      name: 'body',
      type: 'richText',
      admin: { description: 'Full sermon content for the website.' },
    },
    { name: 'date', type: 'date' },
    {
      name: 'minister',
      type: 'relationship',
      relationTo: 'members',
      admin: {
        description: 'Select the minister who delivered this sermon',
        allowCreate: true,
      },
      filterOptions: ({ relationTo, data }) => {
        // Filter to show only members with minister role
        return {
          roles: {
            contains: 'minister',
          },
        };
      },
    },
    // Legacy field for backward compatibility
    { name: 'preacher', type: 'text', admin: { hidden: true } },
    {
      name: 'ministry',
      type: 'relationship',
      relationTo: 'ministries',
      admin: {
        description: 'Ministry associated with this sermon',
        allowCreate: true,
      },
    },
    // Legacy fields for backward compatibility
    { name: 'preacherId', type: 'text', admin: { hidden: true } },
    { name: 'ministryId', type: 'text', admin: { hidden: true } },
    {
      name: 'sermonSeries',
      type: 'relationship',
      relationTo: 'sermon-series' as any,
      admin: {
        description: 'Select the sermon series this sermon belongs to',
        allowCreate: true,
      },
    },
    // Legacy field for backward compatibility
    { name: 'series', type: 'text', admin: { hidden: true } },
    { name: 'videoUrl', type: 'text' },
    { name: 'audioUrl', type: 'text' },
    {
      name: 'heroMedia',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Poster image or highlight media for the sermon.' },
    },
    {
      name: 'scripture',
      type: 'group',
      fields: [
        { name: 'book', type: 'text' },
        { name: 'chapterStart', type: 'number' },
        { name: 'verseStart', type: 'number' },
        { name: 'chapterEnd', type: 'number' },
        { name: 'verseEnd', type: 'number' },
      ],
    },
    {
      name: 'scriptures',
      label: 'Scriptures (OSIS)',
      type: 'array',
      fields: [{ name: 'ref', type: 'text' }],
    },
    { name: 'tags', type: 'array', fields: [{ name: 'tag', type: 'text' }] },
    { 
      name: 'notesSlug', 
      type: 'text',
      admin: { description: 'DEPRECATED: Use sermonNotes relationship instead' },
    },
    {
      name: 'sermonNotes',
      type: 'relationship',
      relationTo: 'sermon-notes',
      hasMany: true,
      admin: {
        description: 'Sermon notes/devotionals related to this sermon',
      },
    },
    {
      name: 'derivedPoints',
      type: 'array',
      labels: { singular: 'Point', plural: 'Points' },
      fields: [
        { name: 'title', type: 'text' },
        { name: 'summary', type: 'text' },
      ],
    },
    {
      name: 'transcript',
      type: 'textarea',
      admin: { description: 'Paste the full transcript for automation workflows.' },
    },
    { name: 'transcriptHash', type: 'text', admin: { readOnly: true } },
  ],
  hooks: {
    beforeChange: [
      ({ data }) => {
        autoGenerateSlug(data);
        return data;
      },
    ],
    afterChange: [async ({ doc }: { doc: any }) => {
      try {
        if (doc?.transcript && doc?.id) {
          const apiBase = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
          await fetch(`${apiBase}/api/rev/extract`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              sermonId: String(doc.id),
              transcript: String(doc.transcript || ''),
              preacherId: String(doc.preacherId || doc.preacher || doc.minister?.id || doc.minister || 'unknown'),
              videoUrl: doc.videoUrl || undefined,
              ministryId: doc.ministryId || doc.ministry?.id || doc.ministry || undefined,
              series: doc.series || undefined,
              audioUrl: doc.audioUrl || undefined,
              date: doc.date || undefined,
              defaultTitle: doc.title || undefined,
              notesSlug: doc.notesSlug || undefined,
              tags: Array.isArray(doc.tags)
                ? doc.tags.map((t: any) => (typeof t === 'string' ? t : t?.tag || '')).filter(Boolean)
                : undefined,
            }),
          });
        }
      } catch (e) {
        console.warn('REV extract failed in Payload afterChange', e);
      }
    }],
  },
};

export default Sermons;
