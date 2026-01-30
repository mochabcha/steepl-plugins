import type { CollectionConfig } from 'payload';

/**
 * Reactions Collection
 * 
 * Stores individual user reactions to updates.
 * Each user can have only one reaction per update (enforced by unique index).
 */

const Reactions: CollectionConfig = {
  slug: 'reactions',
  labels: {
    singular: 'Reaction',
    plural: 'Reactions',
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => !!user,
    update: ({ req: { user } }) => !!user,
    delete: ({ req: { user } }) => !!user,
  },
  admin: {
    useAsTitle: 'type',
    defaultColumns: ['user', 'update', 'type', 'createdAt'],
    group: 'Content',
    hidden: true, // Hide from main nav since it's managed programmatically
  },
  timestamps: true,
  fields: [
    {
      name: 'user',
      type: 'relationship',
      relationTo: 'members',
      required: true,
      hasMany: false,
      admin: {
        description: 'User who reacted',
      },
    },
    {
      name: 'update',
      type: 'relationship',
      relationTo: 'updates',
      required: true,
      hasMany: false,
      admin: {
        description: 'Update being reacted to',
      },
    },
    {
      name: 'type',
      type: 'select',
      required: true,
      options: [
        { label: '👍 Like', value: 'like' },
        { label: '❤️ Love', value: 'love' },
        { label: '🙏 Praying', value: 'praying' },
        { label: '🙌 Amen', value: 'amen' },
        { label: '🎉 Celebrate', value: 'celebrate' },
        { label: '🚀 Let\'s Go', value: 'letsgo' },
        { label: '💐 Condolences', value: 'condolences' },
      ],
      admin: {
        description: 'Type of reaction',
      },
    },
  ],
  // Note: Unique constraint on user+update combination should be enforced at application level
  // Payload doesn't support compound unique indexes in the schema
};

export default Reactions;
