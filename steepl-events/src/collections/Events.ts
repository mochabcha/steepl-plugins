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

const resolveEventMinistry = async (
  user: any,
  req: any,
  data?: Record<string, unknown>,
  id?: string | number | null,
): Promise<string | undefined> => {
  const preliminary = extractId(data?.ministry as MaybeID ?? data?.ministryId as MaybeID ?? data?.hostMinisterId as MaybeID);
  if (preliminary) return preliminary;

  if (id) {
    try {
      const existing = await req.payload.findByID({ collection: 'events', id });
      return extractId(existing?.ministry as MaybeID ?? existing?.ministryId as MaybeID ?? existing?.hostMinisterId as MaybeID);
    } catch {
      return undefined;
    }
  }

  return undefined;
};

const canManageEvent: Access = async ({ req, data, id }) => {
  const user = req.user;
  if (!user) return false;
  const roles: string[] = Array.isArray(user.roles) ? user.roles : [];
  if (roles.includes('admin') || roles.includes('editor')) {
    return true;
  }

  if (!roles.includes('minister')) {
    return false;
  }

  const ministryId = await resolveEventMinistry(user, req, data, id);

  if (!ministryId) {
    return false;
  }

  return managesMinistry(user, ministryId);
};

const Events: CollectionConfig = {
  slug: 'events',
  labels: { singular: 'Event', plural: 'Events' },
  hooks: {
    beforeChange: [
      ({ data }) => {
        autoGenerateSlug(data);
        return data;
      },
    ],
  },
  access: {
    read: () => true,
    create: canManageEvent,
    update: canManageEvent,
    delete: canManageEvent,
    admin: ({ req }) => {
      const roles: string[] = Array.isArray(req.user?.roles) ? req.user.roles : [];
      return roles.some((role) => ['admin', 'editor', 'minister'].includes(role));
    },
  },
  admin: { 
    useAsTitle: 'title',
    description: '📤 Use the JSON Upload tool in the admin panel to bulk import events.',
    livePreview: {
      url: ({ data }) => {
        const slug = data?.slug;
        if (!slug) return '';
        return `${process.env.NEXT_PUBLIC_PAYLOAD_URL || 'http://localhost:3000'}/events/${slug}`;
      },
    },
  },
  fields: [
    { name: 'slug', type: 'text', required: true, unique: true },
    { name: 'title', type: 'text', required: true },
    {
      name: 'heroMedia',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Hero image or video used across the site.' },
    },
    { 
      name: 'start', 
      type: 'date',
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
          displayFormat: 'MMM d, yyyy h:mm a',
        },
        description: 'Event start date and time',
      },
    },
    { 
      name: 'end', 
      type: 'date',
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
          displayFormat: 'MMM d, yyyy h:mm a',
        },
        description: 'Event end date and time',
      },
    },
    {
      name: 'campus',
      type: 'relationship',
      relationTo: 'campuses' as any,
      admin: {
        description: 'Select the campus where this event takes place',
        allowCreate: true,
      },
    },
    {
      name: 'room',
      type: 'text',
      admin: {
        description: 'Room or specific location within the campus',
      },
    },
    {
      name: 'customLocation',
      type: 'group',
      label: 'Custom Location',
      admin: {
        description: 'Use this if the event is not at a campus location',
      },
      fields: [
        { name: 'name', type: 'text' },
        { name: 'address', type: 'text' },
      ],
    },
    {
      name: 'ministry',
      type: 'relationship',
      relationTo: 'ministries',
      admin: {
        description: 'Ministry hosting this event',
        allowCreate: true,
      },
    },
    // Legacy fields for backward compatibility
    { name: 'ministryId', type: 'text', admin: { hidden: true } },
    { name: 'hostMinisterId', type: 'text', admin: { hidden: true } },
    {
      name: 'description',
      type: 'richText',
      admin: {
        description: 'Full event description with formatting support',
      },
    },
    { name: 'externalSignupUrl', type: 'text' },
    {
      name: 'signupForm',
      type: 'relationship',
      relationTo: 'forms' as any,
      admin: { description: 'Optional form for event signups' },
    },
    { name: 'visibility', type: 'select', options: [ 'public', 'members', 'private' ] },
    {
      name: 'signups',
      type: 'relationship',
      relationTo: 'members',
      hasMany: true,
      admin: {
        description: 'Members who have signed up for this event',
      },
    },
    { name: 'createdAt', type: 'date' },
    { name: 'updatedAt', type: 'date' },
  ],
};

export default Events;
