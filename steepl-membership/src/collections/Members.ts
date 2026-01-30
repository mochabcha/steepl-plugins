import type { CollectionConfig, Access } from 'payload';
import { autoGenerateSlug } from '../utils/slugify';

const isAdminOrSelf: Access = ({ req: { user } }) => {
  if (!user) return false;
  if (user.roles?.includes('admin')) return true;
  return { id: { equals: user.id } };
};

const isAdmin: Access = ({ req: { user } }) => {
  return user?.roles?.includes('admin') || false;
};

export const Members: CollectionConfig = {
  slug: 'members',
  labels: { singular: 'Member', plural: 'Members' },
  auth: true,
  admin: { 
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'roles'],
  },
  access: {
    read: () => true,
    create: () => true,
    update: isAdminOrSelf,
    delete: isAdmin,
    admin: ({ req: { user } }) => {
      return user?.roles?.some((r: string) => ['admin', 'minister', 'editor'].includes(r)) || false;
    },
  },
  timestamps: true,
  fields: [
    { 
      name: 'name', 
      type: 'text', 
      required: true,
    },
    { 
      name: 'slug', 
      type: 'text', 
      unique: true,
      admin: { position: 'sidebar' },
    },
    { name: 'phone', type: 'text' },
    { name: 'address', type: 'text' },
    { 
      name: 'avatar', 
      type: 'upload',
      relationTo: 'media',
    },
    { 
      name: 'titles', 
      type: 'array', 
      fields: [{ name: 'value', type: 'text' }],
    },
    { 
      name: 'roles', 
      type: 'select',
      hasMany: true,
      required: true,
      defaultValue: ['member'],
      options: [
        { label: 'Member', value: 'member' },
        { label: 'Leader', value: 'leader' },
        { label: 'Pastor', value: 'pastor' },
        { label: 'Minister', value: 'minister' },
        { label: 'Editor', value: 'editor' },
        { label: 'Admin', value: 'admin' },
      ],
    },
    { 
      name: 'ministriesJoined', 
      type: 'relationship',
      relationTo: 'ministries',
      hasMany: true,
    },
    { 
      name: 'ministriesManaged', 
      type: 'relationship',
      relationTo: 'ministries',
      hasMany: true,
      admin: {
        condition: (data) => data?.roles?.some((r: string) => ['leader', 'minister', 'editor', 'admin'].includes(r)),
      },
    },
    {
      name: 'profile',
      type: 'group',
      fields: [
        { name: 'displayName', type: 'text' },
        { name: 'avatar', type: 'upload', relationTo: 'media' },
        { name: 'bio', type: 'textarea', maxLength: 500 },
        { name: 'isOnline', type: 'checkbox', defaultValue: false, admin: { readOnly: true } },
        { name: 'lastSeen', type: 'date', admin: { readOnly: true } },
      ],
    },
    {
      name: 'notifications',
      type: 'group',
      fields: [
        { name: 'emailOnMention', type: 'checkbox', defaultValue: true },
        { name: 'emailOnReply', type: 'checkbox', defaultValue: true },
        { name: 'emailOnMessage', type: 'checkbox', defaultValue: true },
      ],
    },
  ],
  hooks: {
    beforeChange: [
      ({ data }) => {
        autoGenerateSlug(data, 'name');
        return data;
      },
    ],
  },
};
