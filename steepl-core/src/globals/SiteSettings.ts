import type { GlobalConfig } from 'payload';

const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  admin: {
    group: 'Site',
  },
  access: {
    read: () => true,
    update: ({ req: { user } }) => user?.role === 'admin',
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'General',
          fields: [
            {
              name: 'siteName',
              type: 'text',
              required: true,
              admin: {
                description: 'The name of your church or organization',
              },
            },
            {
              name: 'tagline',
              type: 'text',
              admin: {
                description: 'Brief tagline or mission statement',
              },
            },
            {
              name: 'description',
              type: 'textarea',
              admin: {
                description: 'Description of your church for search engines and social media',
              },
            },
            {
              name: 'logo',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description: 'Main logo (recommended: SVG or PNG with transparent background)',
              },
            },
            {
              name: 'favicon',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description: 'Small icon for browser tabs (32x32px PNG recommended)',
              },
            },
            {
              name: 'defaultSocialImage',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description: 'Default image for social media sharing (1200x630px recommended)',
              },
            },
          ],
        },
        {
          label: 'Contact',
          fields: [
            {
              name: 'contact',
              type: 'group',
              fields: [
                {
                  name: 'address',
                  type: 'group',
                  fields: [
                    { name: 'street', type: 'text' },
                    { name: 'city', type: 'text' },
                    { name: 'state', type: 'text' },
                    { name: 'zipCode', type: 'text' },
                    { name: 'country', type: 'text', defaultValue: 'United States' },
                  ],
                },
                {
                  name: 'phone',
                  type: 'text',
                  admin: {
                    description: 'Main church phone number',
                  },
                },
                {
                  name: 'email',
                  type: 'email',
                  admin: {
                    description: 'Main contact email',
                  },
                },
                {
                  name: 'hours',
                  type: 'array',
                  label: 'Office Hours',
                  fields: [
                    {
                      name: 'day',
                      type: 'select',
                      required: true,
                      options: [
                        { label: 'Sunday', value: 'sunday' },
                        { label: 'Monday', value: 'monday' },
                        { label: 'Tuesday', value: 'tuesday' },
                        { label: 'Wednesday', value: 'wednesday' },
                        { label: 'Thursday', value: 'thursday' },
                        { label: 'Friday', value: 'friday' },
                        { label: 'Saturday', value: 'saturday' },
                      ],
                    },
                    { name: 'open', type: 'text', admin: { description: 'e.g., "9:00 AM"' } },
                    { name: 'close', type: 'text', admin: { description: 'e.g., "5:00 PM"' } },
                    { name: 'closed', type: 'checkbox', defaultValue: false },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Social Media',
          fields: [
            {
              name: 'socialMedia',
              type: 'group',
              fields: [
                { name: 'facebook', type: 'text', admin: { description: 'Full Facebook URL' } },
                { name: 'twitter', type: 'text', admin: { description: 'Full Twitter/X URL' } },
                { name: 'instagram', type: 'text', admin: { description: 'Full Instagram URL' } },
                { name: 'youtube', type: 'text', admin: { description: 'Full YouTube URL' } },
                { name: 'linkedin', type: 'text', admin: { description: 'Full LinkedIn URL' } },
                { name: 'tiktok', type: 'text', admin: { description: 'Full TikTok URL' } },
                {
                  name: 'custom',
                  type: 'array',
                  label: 'Other Social Links',
                  fields: [
                    { name: 'platform', type: 'text', required: true },
                    { name: 'url', type: 'text', required: true },
                    { name: 'icon', type: 'text', admin: { description: 'Icon class or name' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'SEO',
          fields: [
            {
              name: 'seo',
              type: 'group',
              fields: [
                {
                  name: 'defaultTitle',
                  type: 'text',
                  admin: {
                    description: 'Default page title format (use {title} for page-specific titles)',
                  },
                },
                {
                  name: 'defaultDescription',
                  type: 'textarea',
                  admin: {
                    description: 'Default meta description for pages without custom SEO',
                  },
                },
                {
                  name: 'keywords',
                  type: 'text',
                  admin: {
                    description: 'Site-wide keywords (comma-separated)',
                  },
                },
                {
                  name: 'googleAnalyticsId',
                  type: 'text',
                  admin: {
                    description: 'Google Analytics 4 Measurement ID (e.g., G-XXXXXXXXXX)',
                  },
                },
                {
                  name: 'googleSiteVerification',
                  type: 'text',
                  admin: {
                    description: 'Google Search Console verification code',
                  },
                },
                {
                  name: 'bingVerification',
                  type: 'text',
                  admin: {
                    description: 'Bing Webmaster Tools verification code',
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default SiteSettings;
