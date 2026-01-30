import type { Field } from 'payload';

export const sectionControls: Field[] = [
  {
    type: 'collapsible',
    label: 'Section Controls',
    admin: {
      initCollapsed: true,
      description: 'Layout, styling, and visibility controls for this section.',
    },
    fields: [
      {
        type: 'row',
        fields: [
          {
            name: 'sectionWidth',
            type: 'select',
            label: 'Width',
            options: [
              { label: 'Full Width', value: 'full' },
              { label: 'Container (1280px)', value: 'container' },
              { label: 'Narrow (768px)', value: 'narrow' },
              { label: 'Wide (1536px)', value: 'wide' },
            ],
            defaultValue: 'container',
            admin: { width: '50%' },
          },
          {
            name: 'sectionPadding',
            type: 'select',
            label: 'Padding',
            options: [
              { label: 'None', value: 'none' },
              { label: 'Small', value: 'sm' },
              { label: 'Medium', value: 'md' },
              { label: 'Large', value: 'lg' },
              { label: 'Extra Large', value: 'xl' },
            ],
            defaultValue: 'md',
            admin: { width: '50%' },
          },
        ],
      },
      {
        type: 'row',
        fields: [
          {
            name: 'contentAlignment',
            type: 'select',
            label: 'Content Alignment',
            options: [
              { label: 'Left', value: 'left' },
              { label: 'Center', value: 'center' },
              { label: 'Right', value: 'right' },
            ],
            defaultValue: 'left',
            admin: { width: '50%' },
          },
          {
            name: 'textAlign',
            type: 'select',
            label: 'Text Alignment',
            options: [
              { label: 'Left', value: 'left' },
              { label: 'Center', value: 'center' },
              { label: 'Right', value: 'right' },
            ],
            defaultValue: 'left',
            admin: { width: '50%' },
          },
        ],
      },
      {
        name: 'backgroundScheme',
        type: 'select',
        label: 'Background Scheme',
        options: [
          { label: 'None (Inherit)', value: 'none' },
          { label: 'Light', value: 'light' },
          { label: 'Dark', value: 'dark' },
          { label: 'Brand Primary', value: 'brand' },
          { label: 'Brand Secondary', value: 'secondary' },
          { label: 'Blue to Purple Gradient', value: 'gradient-blue-purple' },
          { label: 'Pink to Purple Gradient', value: 'gradient-pink-purple' },
          { label: 'Blue to Pink Gradient', value: 'gradient-blue-pink' },
          { label: 'Purple to Blue Gradient', value: 'gradient-purple-blue' },
          { label: 'Dark to Purple Gradient', value: 'gradient-dark-purple' },
          { label: 'Pink to Blue Gradient', value: 'gradient-pink-blue' },
          { label: 'Custom Colors', value: 'custom' },
        ],
        defaultValue: 'none',
      },
      {
        type: 'row',
        fields: [
          {
            name: 'customBackground',
            type: 'text',
            label: 'Custom Background',
            admin: {
              width: '50%',
              condition: (data, siblingData) => siblingData?.backgroundScheme === 'custom',
              description: 'Hex color or CSS value.',
            },
          },
          {
            name: 'customForeground',
            type: 'text',
            label: 'Custom Foreground',
            admin: {
              width: '50%',
              condition: (data, siblingData) => siblingData?.backgroundScheme === 'custom',
              description: 'Text color (hex).',
            },
          },
        ],
      },
      {
        name: 'backgroundImage',
        type: 'upload',
        relationTo: 'media',
        label: 'Background Image',
        admin: {
          description: 'Optional background image for this section.',
        },
      },
      {
        type: 'row',
        fields: [
          {
            name: 'backgroundOverlay',
            type: 'checkbox',
            label: 'Enable Overlay',
            defaultValue: false,
            admin: { width: '25%' },
          },
          {
            name: 'overlayOpacity',
            type: 'number',
            label: 'Overlay Opacity',
            min: 0,
            max: 100,
            defaultValue: 50,
            admin: {
              width: '25%',
              condition: (data, siblingData) => siblingData?.backgroundOverlay === true,
              description: '0-100%',
            },
          },
          {
            name: 'overlayColor',
            type: 'text',
            label: 'Overlay Color',
            defaultValue: '#000000',
            admin: {
              width: '50%',
              condition: (data, siblingData) => siblingData?.backgroundOverlay === true,
              description: 'Hex color.',
            },
          },
        ],
      },
      {
        type: 'row',
        fields: [
          {
            name: 'enableBorderRadius',
            type: 'checkbox',
            label: 'Enable Border Radius',
            defaultValue: false,
            admin: { width: '50%' },
          },
          {
            name: 'borderRadius',
            type: 'select',
            label: 'Border Radius',
            options: [
              { label: 'Small', value: 'sm' },
              { label: 'Medium', value: 'md' },
              { label: 'Large', value: 'lg' },
              { label: 'Extra Large', value: 'xl' },
            ],
            defaultValue: 'md',
            admin: {
              width: '50%',
              condition: (data, siblingData) => siblingData?.enableBorderRadius === true,
            },
          },
        ],
      },
      {
        type: 'row',
        fields: [
          {
            name: 'enableShadow',
            type: 'checkbox',
            label: 'Enable Shadow',
            defaultValue: false,
            admin: { width: '50%' },
          },
          {
            name: 'shadowSize',
            type: 'select',
            label: 'Shadow Size',
            options: [
              { label: 'Small', value: 'sm' },
              { label: 'Medium', value: 'md' },
              { label: 'Large', value: 'lg' },
              { label: 'Extra Large', value: 'xl' },
            ],
            defaultValue: 'md',
            admin: {
              width: '50%',
              condition: (data, siblingData) => siblingData?.enableShadow === true,
            },
          },
        ],
      },
      {
        name: 'visibility',
        type: 'group',
        label: 'Visibility',
        admin: {
          description: 'Control visibility on different devices.',
        },
        fields: [
          {
            type: 'row',
            fields: [
              {
                name: 'mobile',
                type: 'checkbox',
                label: 'Show on Mobile',
                defaultValue: true,
                admin: { width: '33%' },
              },
              {
                name: 'tablet',
                type: 'checkbox',
                label: 'Show on Tablet',
                defaultValue: true,
                admin: { width: '33%' },
              },
              {
                name: 'desktop',
                type: 'checkbox',
                label: 'Show on Desktop',
                defaultValue: true,
                admin: { width: '33%' },
              },
            ],
          },
        ],
      },
      {
        type: 'row',
        fields: [
          {
            name: 'anchorId',
            type: 'text',
            label: 'Anchor ID',
            admin: {
              width: '50%',
              description: 'HTML ID for deep linking (e.g., #contact).',
            },
          },
          {
            name: 'sectionLabel',
            type: 'text',
            label: 'Section Label',
            admin: {
              width: '50%',
              description: 'Internal label for organization (not displayed).',
            },
          },
        ],
      },
    ],
  },
];
