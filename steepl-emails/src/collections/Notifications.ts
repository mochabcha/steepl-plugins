import type { CollectionConfig } from 'payload';

/**
 * Notifications Collection
 * 
 * Stores notifications for users about comments, reactions, mentions, etc.
 */

const Notifications: CollectionConfig = {
  slug: 'notifications',
  labels: {
    singular: 'Notification',
    plural: 'Notifications',
  },
  access: {
    read: ({ req: { user } }) => {
      if (!user) return false;
      return {
        recipient: {
          equals: user.id,
        },
      };
    },
    create: () => true,
    update: ({ req: { user } }) => {
      if (!user) return false;
      return {
        recipient: {
          equals: user.id,
        },
      };
    },
    delete: ({ req: { user } }) => {
      if (!user) return false;
      return {
        recipient: {
          equals: user.id,
        },
      };
    },
  },
  admin: {
    useAsTitle: 'message',
    defaultColumns: ['recipient', 'type', 'read', 'createdAt'],
    group: 'Content',
    hidden: true,
  },
  timestamps: true,
  fields: [
    {
      name: 'recipient',
      type: 'relationship',
      relationTo: 'members',
      required: true,
      hasMany: false,
      index: true,
      admin: {
        description: 'User receiving the notification',
      },
    },
    {
      name: 'actor',
      type: 'relationship',
      relationTo: 'members',
      required: true,
      hasMany: false,
      admin: {
        description: 'User who triggered the notification',
      },
    },
    {
      name: 'type',
      type: 'select',
      required: true,
      options: [
        { label: 'New Comment', value: 'comment' },
        { label: 'Comment Reply', value: 'comment_reply' },
        { label: 'Reaction', value: 'reaction' },
        { label: 'Mention', value: 'mention' },
      ],
      admin: {
        description: 'Type of notification',
      },
    },
    {
      name: 'message',
      type: 'text',
      required: true,
      admin: {
        description: 'Notification message',
      },
    },
    {
      name: 'update',
      type: 'relationship',
      relationTo: 'updates',
      hasMany: false,
      admin: {
        description: 'Related update',
      },
    },
    {
      name: 'comment',
      type: 'relationship',
      relationTo: 'comments',
      hasMany: false,
      admin: {
        description: 'Related comment',
      },
    },
    {
      name: 'read',
      type: 'checkbox',
      defaultValue: false,
      index: true,
      admin: {
        description: 'Whether notification has been read',
      },
    },
    {
      name: 'readAt',
      type: 'date',
      admin: {
        description: 'When notification was read',
      },
    },
  ],
};

export default Notifications;
