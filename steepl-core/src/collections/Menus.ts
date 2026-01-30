import type { CollectionConfig } from 'payload';

const Menus: CollectionConfig = {
  slug: 'menus',
  labels: {
    singular: 'Menu',
    plural: 'Menus',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'location', 'status', 'updatedAt'],
    group: 'Site',
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => !!user,
    update: ({ req: { user } }) => !!user,
    delete: ({ req: { user } }) => user?.role === 'admin',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      admin: {
        description: 'Internal name for this menu',
      },
    },
    {
      name: 'location',
      type: 'select',
      required: true,
      options: [
        { label: 'Header - Main Navigation', value: 'header-main' },
        { label: 'Header - Secondary', value: 'header-secondary' },
        { label: 'Footer - Primary', value: 'footer-primary' },
        { label: 'Footer - Secondary', value: 'footer-secondary' },
        { label: 'Mobile Menu', value: 'mobile' },
        { label: 'Sidebar', value: 'sidebar' },
        { label: 'Custom', value: 'custom' },
      ],
      admin: {
        description: 'Where this menu should appear on the site',
      },
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'active',
      options: [
        { label: 'Active', value: 'active' },
        { label: 'Inactive', value: 'inactive' },
      ],
    },
    {
      name: 'items',
      type: 'array',
      label: 'Menu Items',
      fields: [
        {
          name: 'type',
          type: 'select',
          required: true,
          defaultValue: 'link',
          options: [
            { label: 'Custom Link', value: 'link' },
            { label: 'Page', value: 'page' },
            { label: 'Dropdown', value: 'dropdown' },
          ],
        },
        {
          name: 'label',
          type: 'text',
          required: true,
          admin: {
            description: 'Text displayed for this menu item',
          },
        },
        {
          name: 'url',
          type: 'text',
          admin: {
            condition: (data, siblingData) => siblingData?.type === 'link',
            description: 'Custom URL or path',
          },
        },
        {
          name: 'page',
          type: 'relationship',
          relationTo: 'pages',
          admin: {
            condition: (data, siblingData) => siblingData?.type === 'page',
          },
        },
        {
          name: 'openInNewTab',
          type: 'checkbox',
          defaultValue: false,
          admin: {
            condition: (data, siblingData) => siblingData?.type !== 'dropdown',
          },
        },
        {
          name: 'description',
          type: 'text',
          admin: {
            description: 'Optional description for accessibility',
          },
        },
        {
          name: 'icon',
          type: 'text',
          admin: {
            description: 'Optional icon class or name',
          },
        },
        {
          name: 'children',
          type: 'array',
          label: 'Sub-menu Items',
          admin: {
            condition: (data, siblingData) => siblingData?.type === 'dropdown',
            description: 'Items that appear in the dropdown',
          },
          fields: [
            {
              name: 'type',
              type: 'select',
              required: true,
              defaultValue: 'link',
              options: [
                { label: 'Custom Link', value: 'link' },
                { label: 'Page', value: 'page' },
              ],
            },
            {
              name: 'label',
              type: 'text',
              required: true,
            },
            {
              name: 'url',
              type: 'text',
              admin: {
                condition: (data, siblingData) => siblingData?.type === 'link',
              },
            },
            {
              name: 'page',
              type: 'relationship',
              relationTo: 'pages',
              admin: {
                condition: (data, siblingData) => siblingData?.type === 'page',
              },
            },
            {
              name: 'openInNewTab',
              type: 'checkbox',
              defaultValue: false,
            },
            {
              name: 'description',
              type: 'text',
            },
            {
              name: 'icon',
              type: 'text',
            },
          ],
        },
      ],
    },
  ],
};

export default Menus;
