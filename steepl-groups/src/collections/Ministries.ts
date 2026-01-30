import type { Access, CollectionConfig } from 'payload';
import { autoGenerateSlug } from '../utils/slugify';

type MaybeID = string | { id?: string } | null | undefined;

const extractId = (value: MaybeID): string | undefined => {
  if (!value) return undefined;
  if (typeof value === 'string') return value;
  return value.id;
};

const managesMinistry = (user: any, ministryId?: string | null | undefined): boolean => {
  if (!user || !ministryId) return false;
  const managed = Array.isArray(user.ministriesManaged) ? user.ministriesManaged : [];
  return managed
    .map((entry: MaybeID) => extractId(entry))
    .filter(Boolean)
    .includes(ministryId);
};

const canCreateMinistry: Access = ({ req }) => {
  const user = req.user;
  if (!user) return false;
  const roles: string[] = Array.isArray(user.roles) ? user.roles : [];
  return roles.some((role) => ['admin', 'editor'].includes(role));
};

const canModifyMinistry: Access = async ({ req, id }) => {
  const user = req.user;
  if (!user) return false;
  const roles: string[] = Array.isArray(user.roles) ? user.roles : [];
  if (roles.includes('admin') || roles.includes('editor')) {
    return true;
  }

  if (!roles.includes('minister')) {
    return false;
  }

  const ministryId = extractId(id as MaybeID);
  if (!ministryId) {
    return false;
  }

  return managesMinistry(user, ministryId);
};

const Ministries: CollectionConfig = {
  slug: 'ministries',
  labels: { singular: 'Ministry', plural: 'Ministries' },
  hooks: {
    beforeChange: [
      ({ data }) => {
        autoGenerateSlug(data);
        return data;
      },
    ],
  },
  admin: { 
    useAsTitle: 'name',
    description: '📤 Use the JSON Upload tool in the admin panel to bulk import ministries.',
  },
  access: {
    read: () => true,
    create: canCreateMinistry,
    update: canModifyMinistry,
    delete: canModifyMinistry,
    admin: ({ req }) => {
      const roles: string[] = Array.isArray(req.user?.roles) ? req.user.roles : [];
      return roles.some((role) => ['admin', 'editor', 'minister', 'leader'].includes(role));
    },
  },
  fields: [
    { name: 'slug', type: 'text', required: true, unique: true },
    { name: 'name', type: 'text', required: true },
    {
      name: 'leader',
      type: 'relationship',
      relationTo: 'members',
      admin: {
        description: 'Ministry leader',
        allowCreate: true,
      },
      filterOptions: ({ relationTo, data }) => {
        // Filter to show only members with leader/pastor/minister roles
        return {
          roles: {
            in: ['leader', 'pastor', 'minister', 'admin'],
          },
        };
      },
    },
    {
      name: 'description',
      type: 'richText',
      admin: {
        description: 'Full ministry description with formatting support',
      },
    },
    {
      name: 'members',
      type: 'relationship',
      relationTo: 'members',
      hasMany: true,
      admin: {
        description: 'Members who have joined this ministry',
      },
    },
    {
      name: 'signupForm',
      type: 'relationship',
      relationTo: 'forms',
      admin: {
        description: 'Official signup form for this ministry',
      },
    },
    {
      name: 'categoryKey',
      type: 'select',
      options: [
        { label: 'Care', value: 'care' },
        { label: 'Community', value: 'community' },
        { label: 'Worship', value: 'worship' },
        { label: 'Outreach', value: 'outreach' },
        { label: 'Youth', value: 'youth' },
        { label: 'Media', value: 'media' },
        { label: 'Music', value: 'music' },
        { label: 'Prayer', value: 'prayer' },
        { label: 'Women', value: 'women' },
      ],
    },
    {
      name: 'heroMedia',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Hero image for ministry listings and detail pages.' },
    },
  ],
};

export default Ministries;
