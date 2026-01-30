import type { CollectionConfig } from 'payload';
import { autoGenerateSlug } from '../utils/slugify';

const previewHost = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || 'http://localhost:3000';

const SermonSeries: CollectionConfig = {
  slug: 'sermon-series',
  labels: {
    singular: 'Sermon Series',
    plural: 'Sermon Series',
  },
  access: {
    read: () => true,
    create: ({ req }) => {
      const roles: string[] = Array.isArray(req.user?.roles) ? req.user.roles : [];
      return roles.some((role) => ['admin', 'editor', 'minister'].includes(role));
    },
    update: ({ req }) => {
      const roles: string[] = Array.isArray(req.user?.roles) ? req.user.roles : [];
      return roles.some((role) => ['admin', 'editor', 'minister'].includes(role));
    },
    delete: ({ req }) => {
      const roles: string[] = Array.isArray(req.user?.roles) ? req.user.roles : [];
      return roles.some((role) => ['admin', 'editor'].includes(role));
    },
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'ministry', 'startDate', 'endDate'],
    preview: (doc: { slug?: string }) => (doc?.slug ? `${previewHost}/api/preview?collection=sermon-series&slug=${doc.slug}` : ''),
    description: 'Organize sermons into series with shared themes and imagery.',
    livePreview: {
      url: ({ data }) => {
        const slug = data?.slug;
        if (!slug) return '';
        return `${previewHost}/sermons/series/${slug}`;
      },
    },
  },
  timestamps: true,
  versions: { drafts: true, maxPerDoc: 10 },
  hooks: {
    beforeChange: [
      ({ data }) => {
        autoGenerateSlug(data);
        return data;
      },
    ],
  },
  fields: [
    { 
      name: 'slug', 
      type: 'text', 
      required: true, 
      unique: true,
      admin: {
        description: 'URL-friendly identifier for this series',
      },
    },
    { 
      name: 'title', 
      type: 'text', 
      required: true,
      admin: {
        description: 'Series title (e.g., "The Gospel of John", "Summer Series 2024")',
      },
    },
    {
      name: 'description',
      type: 'richText',
      admin: {
        description: 'Full description of the sermon series theme and content',
      },
    },
    {
      name: 'summary',
      type: 'textarea',
      admin: {
        description: 'Brief summary for cards and previews',
      },
    },
    {
      name: 'heroMedia',
      type: 'upload',
      relationTo: 'media',
      admin: { 
        description: 'Main image or video for the series (used on series page and cards)',
      },
    },
    {
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
      admin: { 
        description: 'Optional thumbnail image (if different from hero media)',
      },
    },
    {
      name: 'ministry',
      type: 'relationship',
      relationTo: 'ministries',
      admin: {
        description: 'Ministry associated with this sermon series',
        allowCreate: true,
      },
    },
    {
      name: 'startDate',
      type: 'date',
      admin: {
        description: 'When this series began',
        date: {
          pickerAppearance: 'dayOnly',
          displayFormat: 'MMM d, yyyy',
        },
      },
    },
    {
      name: 'endDate',
      type: 'date',
      admin: {
        description: 'When this series ended (leave blank if ongoing)',
        date: {
          pickerAppearance: 'dayOnly',
          displayFormat: 'MMM d, yyyy',
        },
      },
    },
    {
      name: 'tags',
      type: 'array',
      fields: [{ name: 'tag', type: 'text' }],
      admin: {
        description: 'Tags for categorizing and filtering series',
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Feature this series on the homepage or sermons page',
      },
    },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Upcoming', value: 'upcoming' },
        { label: 'Active', value: 'active' },
        { label: 'Completed', value: 'completed' },
      ],
      defaultValue: 'active',
      admin: {
        description: 'Current status of the series',
      },
    },
  ],
};

export default SermonSeries;
