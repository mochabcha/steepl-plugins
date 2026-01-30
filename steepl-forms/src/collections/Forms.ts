import type { CollectionConfig } from 'payload';

const Forms: CollectionConfig = {
  slug: 'forms',
  labels: { singular: 'Form', plural: 'Forms' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'owner', 'createdAt'],
    group: 'Content',
    description: '📤 Use the JSON Upload tool in the admin panel to bulk import forms with field definitions.',
  },
  access: {
    // Authors/owners can manage their forms; admins have full access
    read: ({ req: { user } }) => {
      if (!user) return false;
      if (user.roles?.includes('admin')) return true;
      return { owner: { equals: user.id } };
    },
    create: ({ req: { user } }) => !!user,
    update: ({ req: { user } }) => {
      if (!user) return false;
      if (user.roles?.includes('admin')) return true;
      return { owner: { equals: user.id } };
    },
    delete: ({ req: { user } }) => {
      if (!user) return false;
      if (user.roles?.includes('admin')) return true;
      return { owner: { equals: user.id } };
    },
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: { description: 'Display name for this form' },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: { description: 'Unique identifier for URLs and API calls' },
    },
    {
      name: 'owner',
      type: 'relationship',
      relationTo: 'members',
      admin: {
        description: 'Primary owner who receives notifications',
        position: 'sidebar',
      },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Builder',
          fields: [
            {
              name: 'fields',
              type: 'array',
              required: true,
              minRows: 1,
              admin: {
                description: 'Define the fields that appear in this form',
                initCollapsed: false,
              },
              fields: [
                {
                  name: 'key',
                  type: 'text',
                  required: true,
                  admin: {
                    description: 'Unique key for this field (used as data key in submissions)',
                  },
                },
                {
                  name: 'label',
                  type: 'text',
                  required: true,
                  admin: { description: 'Display label shown to users' },
                },
                {
                  name: 'type',
                  type: 'select',
                  required: true,
                  options: [
                    { label: 'Text', value: 'text' },
                    { label: 'Textarea', value: 'textarea' },
                    { label: 'Email', value: 'email' },
                    { label: 'Phone', value: 'phone' },
                    { label: 'URL', value: 'url' },
                    { label: 'Number', value: 'number' },
                    { label: 'Integer', value: 'integer' },
                    { label: 'Currency', value: 'currency' },
                    { label: 'Checkbox', value: 'checkbox' },
                    { label: 'Radio', value: 'radio' },
                    { label: 'Select (Single)', value: 'selectSingle' },
                    { label: 'Select (Multi)', value: 'selectMulti' },
                    { label: 'Date', value: 'date' },
                    { label: 'Time', value: 'time' },
                    { label: 'DateTime', value: 'datetime' },
                    { label: 'File', value: 'file' },
                    { label: 'Image', value: 'image' },
                    { label: 'Name Group', value: 'nameGroup' },
                    { label: 'Address Group', value: 'addressGroup' },
                  ],
                },
                {
                  name: 'required',
                  type: 'checkbox',
                  defaultValue: false,
                  admin: { description: 'Mark this field as required' },
                },
                {
                  name: 'placeholder',
                  type: 'text',
                  admin: { description: 'Placeholder text shown in empty fields' },
                },
                {
                  name: 'helpText',
                  type: 'text',
                  admin: { description: 'Help text displayed below the field' },
                },
                {
                  name: 'defaultValue',
                  type: 'text',
                  admin: { description: 'Default value (type-appropriate)' },
                },
                {
                  name: 'autofillFrom',
                  type: 'select',
                  admin: {
                    description: 'Auto-populate from logged-in user data',
                  },
                  options: [
                    { label: 'None', value: '' },
                    { label: 'Member Email', value: 'member.email' },
                    { label: 'Member Name (Full)', value: 'member.name' },
                    { label: 'Member First Name', value: 'member.profile.nameFirst' },
                    { label: 'Member Last Name', value: 'member.profile.nameLast' },
                    { label: 'Member Phone', value: 'member.phone' },
                    { label: 'Member Address Line 1', value: 'member.address' },
                    { label: 'Member City', value: 'member.addressCity' },
                    { label: 'Member State', value: 'member.addressState' },
                    { label: 'Member Postal Code', value: 'member.addressPostalCode' },
                    { label: 'Member Country', value: 'member.addressCountry' },
                  ],
                },
                {
                  name: 'visibleOn',
                  type: 'select',
                  hasMany: true,
                  defaultValue: ['desktop', 'tablet', 'mobile'],
                  options: [
                    { label: 'Desktop', value: 'desktop' },
                    { label: 'Tablet', value: 'tablet' },
                    { label: 'Mobile', value: 'mobile' },
                  ],
                  admin: { description: 'Device visibility (future-proofing)' },
                },
                // Format constraints (type-specific)
                {
                  name: 'format',
                  type: 'group',
                  admin: {
                    description: 'Type-specific validation and constraints',
                  },
                  fields: [
                    // Text/Textarea
                    {
                      name: 'minLength',
                      type: 'number',
                      admin: {
                        description: 'Min length (text/textarea)',
                        condition: (data, siblingData) => {
                          const fieldType = siblingData?.type;
                          return fieldType === 'text' || fieldType === 'textarea';
                        },
                      },
                    },
                    {
                      name: 'maxLength',
                      type: 'number',
                      admin: {
                        description: 'Max length (text/textarea)',
                        condition: (data, siblingData) => {
                          const fieldType = siblingData?.type;
                          return fieldType === 'text' || fieldType === 'textarea';
                        },
                      },
                    },
                    {
                      name: 'regexPattern',
                      type: 'text',
                      admin: {
                        description: 'Custom regex pattern (text/textarea/email/url/phone)',
                        condition: (data, siblingData) => {
                          const fieldType = siblingData?.type;
                          return ['text', 'textarea', 'email', 'url', 'phone'].includes(
                            fieldType,
                          );
                        },
                      },
                    },
                    {
                      name: 'regexMessage',
                      type: 'text',
                      admin: {
                        description: 'Error message if regex fails',
                        condition: (data, siblingData) => {
                          const fieldType = siblingData?.type;
                          return ['text', 'textarea', 'email', 'url', 'phone'].includes(
                            fieldType,
                          );
                        },
                      },
                    },
                    // Number/Integer/Currency
                    {
                      name: 'min',
                      type: 'number',
                      admin: {
                        description: 'Min value (number/integer/currency) or date (date/time/datetime)',
                        condition: (data, siblingData) => {
                          const fieldType = siblingData?.type;
                          return ['number', 'integer', 'currency', 'date', 'time', 'datetime'].includes(
                            fieldType,
                          );
                        },
                      },
                    },
                    {
                      name: 'max',
                      type: 'number',
                      admin: {
                        description: 'Max value (number/integer/currency) or date (date/time/datetime)',
                        condition: (data, siblingData) => {
                          const fieldType = siblingData?.type;
                          return ['number', 'integer', 'currency', 'date', 'time', 'datetime'].includes(
                            fieldType,
                          );
                        },
                      },
                    },
                    {
                      name: 'step',
                      type: 'number',
                      admin: {
                        description: 'Step increment (number/integer/currency)',
                        condition: (data, siblingData) => {
                          const fieldType = siblingData?.type;
                          return ['number', 'integer', 'currency'].includes(fieldType);
                        },
                      },
                    },
                    // Select/Radio
                    {
                      name: 'options',
                      type: 'array',
                      admin: {
                        description: 'Options for select/radio fields',
                        condition: (data, siblingData) => {
                          const fieldType = siblingData?.type;
                          return ['radio', 'selectSingle', 'selectMulti'].includes(fieldType);
                        },
                      },
                      fields: [
                        { name: 'label', type: 'text', required: true },
                        { name: 'value', type: 'text', required: true },
                      ],
                    },
                    {
                      name: 'maxSelected',
                      type: 'number',
                      admin: {
                        description: 'Max selections (selectMulti)',
                        condition: (data, siblingData) => {
                          return siblingData?.type === 'selectMulti';
                        },
                      },
                    },
                    // File/Image
                    {
                      name: 'maxSizeMB',
                      type: 'number',
                      admin: {
                        description: 'Max file size in MB (file/image)',
                        condition: (data, siblingData) => {
                          const fieldType = siblingData?.type;
                          return ['file', 'image'].includes(fieldType);
                        },
                      },
                    },
                    {
                      name: 'allowedTypes',
                      type: 'array',
                      admin: {
                        description: 'Allowed MIME types (file/image)',
                        condition: (data, siblingData) => {
                          const fieldType = siblingData?.type;
                          return ['file', 'image'].includes(fieldType);
                        },
                      },
                      fields: [{ name: 'type', type: 'text' }],
                    },
                    // NameGroup
                    {
                      name: 'nameGroup',
                      type: 'group',
                      admin: {
                        description: 'Name parts to include',
                        condition: (data, siblingData) => {
                          return siblingData?.type === 'nameGroup';
                        },
                      },
                      fields: [
                        { name: 'first', type: 'checkbox', defaultValue: true },
                        { name: 'middle', type: 'checkbox', defaultValue: false },
                        { name: 'last', type: 'checkbox', defaultValue: true },
                        { name: 'suffix', type: 'checkbox', defaultValue: false },
                      ],
                    },
                    // AddressGroup
                    {
                      name: 'addressGroup',
                      type: 'group',
                      admin: {
                        description: 'Address parts to include',
                        condition: (data, siblingData) => {
                          return siblingData?.type === 'addressGroup';
                        },
                      },
                      fields: [
                        { name: 'line1', type: 'checkbox', defaultValue: true },
                        { name: 'line2', type: 'checkbox', defaultValue: false },
                        { name: 'city', type: 'checkbox', defaultValue: true },
                        { name: 'state', type: 'checkbox', defaultValue: true },
                        { name: 'postalCode', type: 'checkbox', defaultValue: true },
                        { name: 'country', type: 'checkbox', defaultValue: false },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Settings',
          fields: [
            {
              name: 'settings',
              type: 'group',
              fields: [
                {
                  name: 'notificationMode',
                  type: 'select',
                  required: true,
                  defaultValue: 'immediate',
                  options: [
                    { label: 'Immediate', value: 'immediate' },
                    { label: 'Daily Digest', value: 'daily' },
                    { label: 'Weekly Digest', value: 'weekly' },
                  ],
                  admin: {
                    description: 'When to send submission notifications',
                  },
                },
                {
                  name: 'additionalRecipients',
                  type: 'array',
                  admin: {
                    description: 'Additional email addresses to notify (beyond owner)',
                  },
                  fields: [
                    {
                      name: 'email',
                      type: 'email',
                      required: true,
                    },
                  ],
                },
                {
                  name: 'webhookUrl',
                  type: 'text',
                  admin: {
                    description: 'Optional webhook URL to POST submissions to',
                  },
                },
                {
                  name: 'enableCaptcha',
                  type: 'checkbox',
                  defaultValue: false,
                  admin: {
                    description: 'Require CAPTCHA verification on submission',
                  },
                },
              ],
            },
          ],
        },
        {
          label: 'Entries',
          fields: [
            // Placeholder for form entries view
            // In production, this would render a custom component showing FormEntriesTable
          ],
        },
      ],
    },
  ],
  timestamps: true,
};

export default Forms;
