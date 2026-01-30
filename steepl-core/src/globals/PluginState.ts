import type { GlobalConfig } from 'payload';

export const PluginState: GlobalConfig = {
  slug: 'plugin-state',
  label: 'Plugin State',
  admin: {
    hidden: true,
  },
  access: {
    read: () => true,
    update: ({ req }) => !!req.user,
  },
  fields: [
    {
      name: 'plugins',
      type: 'array',
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },
        {
          name: 'enabled',
          type: 'checkbox',
          defaultValue: true,
        },
        {
          name: 'installedAt',
          type: 'date',
        },
        {
          name: 'lastToggled',
          type: 'date',
        },
      ],
    },
    {
      name: 'activeTheme',
      type: 'text',
      defaultValue: '@steepl/theme',
    },
    {
      name: 'themes',
      type: 'array',
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },
        {
          name: 'installedAt',
          type: 'date',
        },
      ],
    },
  ],
};
