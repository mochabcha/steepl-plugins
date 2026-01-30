import type { CollectionConfig } from 'payload';
import { autoGenerateSlug } from '../utils/slugify';

const previewHost = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || 'http://localhost:3000';

const Blog: CollectionConfig = {
  slug: 'blog',
  labels: { singular: 'Post', plural: 'Blog' },
  hooks: {
    beforeChange: [
      ({ data }) => {
        autoGenerateSlug(data);
        return data;
      },
    ],
  },
  access: { read: () => true, create: () => true, update: () => true, delete: () => true },
  timestamps: true,
  versions: { drafts: true, maxPerDoc: 20 },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'publishedAt'],
    preview: (doc: { slug?: string }) => (doc?.slug ? `${previewHost}/api/preview?collection=blog&slug=${doc.slug}` : null),
    description: '📤 Use the JSON Upload tool in the admin panel to bulk import blog posts.',
  },
  fields: [
    { name: 'slug', type: 'text', required: true, unique: true },
    { name: 'title', type: 'text', required: true },
    {
      name: 'excerpt',
      type: 'textarea',
      admin: { description: 'Short summary shown in listings and SEO.' },
    },
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Optional hero image displayed on the blog detail page.' },
    },
    {
      name: 'body',
      type: 'richText',
      required: true,
      admin: { description: 'Long-form content rendered on the article page.' },
    },
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'members',
      admin: {
        description: 'Post author',
        allowCreate: true,
      },
    },
    // Legacy field for backward compatibility
    { name: 'authorId', type: 'text', admin: { hidden: true } },
    { name: 'categories', type: 'array', fields: [{ name: 'value', type: 'text' }] },
    { name: 'attachedSermonSlugs', type: 'array', fields: [{ name: 'slug', type: 'text' }] },
    {
      name: 'publishedAt',
      type: 'date',
      admin: { position: 'sidebar' },
      defaultValue: () => new Date().toISOString(),
    },
  ],
};

export default Blog;
