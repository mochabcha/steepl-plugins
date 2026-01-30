import type { CollectionConfig } from 'payload';

/**
 * Updates Collection (Enhanced)
 * 
 * Facebook-style post updates that can attach to events, ministries, or profiles.
 * Shows point-in-time updates with text, images, videos, and link previews.
 * Supports reactions, comments, and public/private visibility.
 */

const Updates: CollectionConfig = {
  slug: 'updates',
  labels: {
    singular: 'Update',
    plural: 'Updates',
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => !!user,
    update: ({ req: { user } }) => !!user,
    delete: ({ req: { user } }) => !!user,
  },
  admin: {
    useAsTitle: 'text',
    defaultColumns: ['text', 'author', 'audience', 'createdAt'],
    group: 'Content',
    description: '📤 Social updates for events, ministries, and member profiles.',
  },
  timestamps: true,
  fields: [
    // Main content (plain text, not rich text for simplicity)
    {
      name: 'text',
      type: 'textarea',
      required: true,
      admin: {
        description: 'Main text content of the update (max 5000 characters)',
      },
      validate: (val) => {
        if (!val || val.length === 0) return 'Text is required';
        if (val.length > 5000) return 'Text cannot exceed 5000 characters';
        return true;
      },
    },
    
    // Author
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'members',
      required: true,
      hasMany: false,
      admin: {
        description: 'Author of the update',
      },
    },
    
    // Relations - at least one must be set
    {
      name: 'profileId',
      type: 'relationship',
      relationTo: 'members',
      label: 'Profile',
      hasMany: false,
      admin: {
        description: 'Member profile this update belongs to',
      },
    },
    {
      name: 'ministryId',
      type: 'relationship',
      relationTo: 'ministries',
      label: 'Ministry',
      hasMany: false,
      admin: {
        description: 'Ministry this update belongs to',
      },
    },
    {
      name: 'eventId',
      type: 'relationship',
      relationTo: 'events',
      label: 'Event',
      hasMany: false,
      admin: {
        description: 'Event this update belongs to',
      },
    },
    
    // Audience/Visibility
    {
      name: 'audience',
      type: 'select',
      required: true,
      defaultValue: 'public',
      options: [
        { label: 'Public', value: 'public' },
        { label: 'Private', value: 'private' },
      ],
      admin: {
        description: 'Who can see this update',
      },
    },
    {
      name: 'media',
      type: 'array',
      label: 'Media Attachments',
      admin: {
        description: 'Images or videos to attach to this update',
      },
      fields: [
        {
          name: 'mediaType',
          type: 'select',
          required: true,
          options: [
            { label: 'Image', value: 'image' },
            { label: 'Video', value: 'video' },
          ],
          defaultValue: 'image',
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          admin: {
            condition: (data, siblingData) => siblingData?.mediaType === 'image',
          },
        },
        {
          name: 'videoUrl',
          type: 'text',
          admin: {
            description: 'YouTube, Vimeo, or direct video URL',
            condition: (data, siblingData) => siblingData?.mediaType === 'video',
          },
        },
        {
          name: 'caption',
          type: 'text',
          admin: {
            description: 'Optional caption for the media',
          },
        },
      ],
    },
    {
      name: 'isPinned',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Pin this update to the top of the event feed',
      },
    },
    {
      name: 'visibility',
      type: 'select',
      required: true,
      defaultValue: 'public',
      options: [
        { label: 'Public', value: 'public' },
        { label: 'Members Only', value: 'members' },
        { label: 'Staff Only', value: 'staff' },
      ],
      admin: {
        description: 'Who can see this update',
      },
    },
    {
      name: 'includeInNewsletter',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        description: 'Include this update in the newsletter digest',
      },
    },
    
    // Link Preview (optional - first URL in text)
    {
      name: 'linkUrl',
      type: 'text',
      label: 'Link URL',
      admin: {
        description: 'URL for link preview (auto-extracted from text)',
        readOnly: true,
      },
    },
    {
      name: 'linkTitle',
      type: 'text',
      label: 'Link Title',
      admin: {
        description: 'Title from Open Graph metadata',
      },
    },
    {
      name: 'linkDescription',
      type: 'textarea',
      label: 'Link Description',
      admin: {
        description: 'Description from Open Graph metadata',
      },
    },
    {
      name: 'linkImage',
      type: 'text',
      label: 'Link Image URL',
      admin: {
        description: 'Image URL from Open Graph metadata',
      },
    },
    {
      name: 'linkDomain',
      type: 'text',
      label: 'Link Domain',
      admin: {
        description: 'Domain of the link (e.g., youtube.com)',
      },
    },
    
    // Reaction Counts (aggregated)
    {
      name: 'reactionCounts',
      type: 'group',
      label: 'Reaction Counts',
      admin: {
        description: 'Aggregated reaction counts',
      },
      fields: [
        { name: 'like', type: 'number', defaultValue: 0, admin: { readOnly: true } },
        { name: 'love', type: 'number', defaultValue: 0, admin: { readOnly: true } },
        { name: 'praying', type: 'number', defaultValue: 0, admin: { readOnly: true } },
        { name: 'amen', type: 'number', defaultValue: 0, admin: { readOnly: true } },
        { name: 'celebrate', type: 'number', defaultValue: 0, admin: { readOnly: true } },
        { name: 'letsgo', type: 'number', defaultValue: 0, admin: { readOnly: true } },
        { name: 'condolences', type: 'number', defaultValue: 0, admin: { readOnly: true } },
      ],
    },
    
    // Comment Count
    {
      name: 'commentCount',
      type: 'number',
      defaultValue: 0,
      admin: {
        description: 'Total number of comments',
        readOnly: true,
      },
    },
  ],
  hooks: {
    beforeChange: [
      ({ req, data }) => {
        // Auto-set author to current user if not set
        if (!data.author && req.user) {
          data.author = req.user.id;
        }
        return data;
      },
    ],
  },
};

export default Updates;
