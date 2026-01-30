import type { CollectionConfig } from 'payload';
import { sendSubmissionEmail } from '../lib/forms';

const FormEntries: CollectionConfig = {
  slug: 'form-entries',
  labels: { singular: 'Form Entry', plural: 'Form Entries' },
  admin: {
    useAsTitle: 'id',
    defaultColumns: ['form', 'submittedBy', 'createdAt'],
    group: 'Content',
  },
  access: {
    // Only admins and form owners can read entries
    read: async ({ req: { user, payload } }) => {
      if (!user) return false;
      if (user.roles?.includes('admin')) return true;

      // Allow owners to see entries for their forms
      const userForms = await payload.find({
        collection: 'forms' as any,
        where: { owner: { equals: user.id } },
        limit: 1000,
      });

      const formIds = userForms.docs.map((form: any) => form.id);
      if (formIds.length === 0) return false;

      return { form: { in: formIds } };
    },
    create: () => true, // Public submission via API
    update: ({ req: { user } }) => {
      // Only admins can update entries
      return user?.roles?.includes('admin') || false;
    },
    delete: ({ req: { user } }) => {
      // Only admins can delete entries
      return user?.roles?.includes('admin') || false;
    },
  },
  fields: [
    {
      name: 'form',
      type: 'relationship',
      relationTo: 'forms' as any,
      required: true,
      index: true,
      admin: {
      },
    },
    {
      name: 'submittedBy',
      type: 'relationship',
      relationTo: 'members',
      admin: {
        description: 'Member who submitted (if logged in)',
      },
    },
    {
      name: 'payload',
      type: 'json',
      required: true,
      admin: {
        description: 'Flattened key-value pairs of submitted data',
      },
    },
    {
      name: 'ipAddress',
      type: 'text',
      admin: {
        description: 'IP address of submitter (for rate limiting)',
      },
    },
    {
      name: 'userAgent',
      type: 'text',
      admin: {
        description: 'User agent string',
      },
    },
    {
      name: 'digestSent',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Whether this entry has been included in a digest email',
      },
    },
    {
      name: 'lastDigestSentAt',
      type: 'date',
      admin: {
        description: 'When this entry was last included in a digest',
      },
    },
  ],
  timestamps: true,
  hooks: {
    afterChange: [
      async ({ doc, operation, req }) => {
        // Only fire on create (new submissions)
        if (operation !== 'create') return;

        try {
          // Fetch the form to check notification settings
          const form = await req.payload.findByID({
            collection: 'forms' as any,
            id: typeof doc.form === 'string' ? doc.form : doc.form.id,
          }) as any;

          // If immediate mode, send email now
          if (form?.settings?.notificationMode === 'immediate') {
            await sendSubmissionEmail({
              entry: doc as any,
              form,
              payload: req.payload,
            });
          }

          // If webhook configured, POST to it
          if (form?.settings?.webhookUrl) {
            fetch(form.settings.webhookUrl, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                formId: form.id,
                formSlug: form.slug,
                entryId: doc.id,
                payload: doc.payload,
                submittedAt: doc.createdAt,
              }),
            }).catch((err) => {
              console.error('Webhook POST failed:', err);
            });
          }
        } catch (error) {
          console.error('Error in FormEntries afterChange hook:', error);
        }
      },
    ],
  },
};

export default FormEntries;
