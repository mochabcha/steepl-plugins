import type { CollectionConfig } from 'payload';

const Plugins: CollectionConfig = {
  slug: 'plugins',
  labels: {
    singular: 'Plugin',
    plural: 'Plugins',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'version', 'status', 'updatedAt'],
    group: 'Site',
  },
  access: {
    read: ({ req: { user } }) => user?.role === 'admin',
    create: ({ req: { user } }) => user?.role === 'admin',
    update: ({ req: { user } }) => user?.role === 'admin',
    delete: ({ req: { user } }) => user?.role === 'admin',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      admin: {
        description: 'Plugin display name',
      },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        description: 'Unique plugin identifier (e.g., steepl-events)',
      },
    },
    {
      name: 'version',
      type: 'text',
      required: true,
      admin: {
        description: 'Current plugin version',
      },
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'inactive',
      options: [
        { label: 'Active', value: 'active' },
        { label: 'Inactive', value: 'inactive' },
        { label: 'Update Available', value: 'update-available' },
        { label: 'Error', value: 'error' },
      ],
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'Brief description of plugin functionality',
      },
    },
    {
      name: 'author',
      type: 'text',
      admin: {
        description: 'Plugin author or organization',
      },
    },
    {
      name: 'repository',
      type: 'text',
      admin: {
        description: 'Git repository URL for updates',
      },
    },
    {
      name: 'dependencies',
      type: 'array',
      label: 'Plugin Dependencies',
      admin: {
        description: 'Other plugins required for this one to function',
      },
      fields: [
        {
          name: 'plugin',
          type: 'relationship',
          relationTo: 'plugins',
          required: true,
        },
        {
          name: 'minVersion',
          type: 'text',
          admin: {
            description: 'Minimum required version',
          },
        },
      ],
    },
    {
      name: 'collections',
      type: 'array',
      label: 'Provided Collections',
      admin: {
        description: 'Collections this plugin adds to Payload',
      },
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'slug', type: 'text', required: true },
        { name: 'description', type: 'text' },
      ],
    },
    {
      name: 'blocks',
      type: 'array',
      label: 'Provided Blocks',
      admin: {
        description: 'Page builder blocks this plugin provides',
      },
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'slug', type: 'text', required: true },
        { name: 'description', type: 'text' },
      ],
    },
    {
      name: 'settings',
      type: 'json',
      admin: {
        description: 'Plugin-specific configuration settings',
      },
    },
    {
      name: 'installDate',
      type: 'date',
      admin: {
        description: 'When this plugin was first installed',
      },
    },
    {
      name: 'lastUpdate',
      type: 'date',
      admin: {
        description: 'When this plugin was last updated',
      },
    },
  ],
  hooks: {
    beforeChange: [
      ({ data, operation }) => {
        if (operation === 'create' && !data?.installDate) {
          data.installDate = new Date();
        }
        if (data?.status === 'active') {
          data.lastUpdate = new Date();
        }
        return data;
      },
    ],
  },
};

export default Plugins;
