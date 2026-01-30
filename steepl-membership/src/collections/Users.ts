import type { CollectionConfig, Access } from 'payload';

const isAdmin: Access = ({ req: { user } }) => {
  return user?.roles?.includes('admin') || false;
};

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'User', plural: 'Users' },
  auth: true,
  admin: { 
    useAsTitle: 'email',
    defaultColumns: ['email', 'roles', 'name'],
  },
  access: {
    read: isAdmin,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
    admin: ({ req: { user } }) => {
      return user?.roles?.includes('admin') || false;
    },
  },
  timestamps: true,
  fields: [
    { 
      name: 'name', 
      type: 'text', 
      admin: {
        description: 'Full name of the user',
      },
    },
    {
      name: 'roles',
      type: 'select',
      hasMany: true,
      required: true,
      defaultValue: ['admin'],
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
        { label: 'Minister', value: 'minister' },
      ],
      admin: {
        description: 'User roles and permissions',
      },
    },
  ],
  hooks: {
    beforeChange: [
      ({ data, operation }) => {
        if (operation === 'create' && (!data.roles || data.roles.length === 0)) {
          data.roles = ['admin'];
        }
        return data;
      },
    ],
  },
};
