import type { CollectionConfig } from 'payload';
import { autoGenerateSlug } from '../utils/slugify';

const Campuses: CollectionConfig = {
  slug: 'campuses',
  labels: { singular: 'Campus', plural: 'Campuses' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'city', 'state'],
    description: 'Manage church campus locations.',
  },
  access: {
    read: () => true,
    create: ({ req }) => {
      const roles: string[] = Array.isArray(req.user?.roles) ? req.user.roles : [];
      return roles.some((role) => ['admin', 'editor'].includes(role));
    },
    update: ({ req }) => {
      const roles: string[] = Array.isArray(req.user?.roles) ? req.user.roles : [];
      return roles.some((role) => ['admin', 'editor'].includes(role));
    },
    delete: ({ req }) => {
      const roles: string[] = Array.isArray(req.user?.roles) ? req.user.roles : [];
      return roles.some((role) => ['admin'].includes(role));
    },
  },
  hooks: {
    beforeChange: [
      ({ data }) => {
        autoGenerateSlug(data);
        return data;
      },
    ],
  },
  fields: [
    { name: 'slug', type: 'text', required: true, unique: true },
    {
      name: 'name',
      type: 'text',
      required: true,
      admin: {
        description: 'Campus name (e.g., "Main Campus", "North Campus")',
      },
    },
    {
      name: 'address',
      type: 'group',
      fields: [
        { name: 'street', type: 'text', required: true },
        { name: 'city', type: 'text', required: true },
        { name: 'state', type: 'text', required: true },
        { name: 'zip', type: 'text', required: true },
        { name: 'country', type: 'text', defaultValue: 'USA' },
      ],
    },
    {
      name: 'phone',
      type: 'text',
      admin: {
        description: 'Campus phone number',
      },
    },
    {
      name: 'email',
      type: 'email',
      admin: {
        description: 'Campus contact email',
      },
    },
    {
      name: 'campusLeader',
      type: 'relationship',
      relationTo: 'members',
      admin: {
        description: 'Campus pastor or leader',
        allowCreate: true,
      },
      filterOptions: ({ relationTo, data }) => {
        return {
          roles: {
            in: ['pastor', 'leader', 'minister', 'admin'],
          },
        };
      },
    },
    {
      name: 'heroMedia',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Campus photo or hero image',
      },
    },
    {
      name: 'description',
      type: 'richText',
      admin: {
        description: 'Campus description and details',
      },
    },
    {
      name: 'serviceTime',
      type: 'array',
      label: 'Service Times',
      fields: [
        { name: 'day', type: 'text' },
        { name: 'time', type: 'text' },
      ],
    },
    {
      name: 'isActive',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        description: 'Is this campus currently active?',
      },
    },
  ],
};

export default Campuses;
