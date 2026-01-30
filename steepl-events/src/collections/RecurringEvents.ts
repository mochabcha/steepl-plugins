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
  const preliminary = extractId(data?.ministry as MaybeID ?? data?.ministryId as MaybeID);
  if (preliminary) return preliminary;

  if (id) {
    try {
      const existing = await req.payload.findByID({ collection: 'recurring-events', id });
      return extractId(existing?.ministry as MaybeID ?? existing?.ministryId as MaybeID);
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

const RecurringEvents: CollectionConfig = {
  slug: 'recurring-events',
  labels: { singular: 'Recurring Event', plural: 'Recurring Events' },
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
    description: 'Recurring events like weekly services, prayer meetings, and regular gatherings.',
    group: 'Events',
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
      name: 'recurrenceType',
      type: 'select',
      required: true,
      label: 'Recurrence Type',
      options: [
        { label: 'Weekly', value: 'weekly' },
        { label: 'Monthly', value: 'monthly' },
        { label: 'Custom', value: 'custom' },
      ],
      defaultValue: 'weekly',
      admin: {
        description: 'Does this event repeat weekly or monthly?',
      },
    },
    {
      name: 'weeklyDay',
      type: 'select',
      label: 'Day of Week',
      options: [
        { label: 'Sunday', value: 'sunday' },
        { label: 'Monday', value: 'monday' },
        { label: 'Tuesday', value: 'tuesday' },
        { label: 'Wednesday', value: 'wednesday' },
        { label: 'Thursday', value: 'thursday' },
        { label: 'Friday', value: 'friday' },
        { label: 'Saturday', value: 'saturday' },
      ],
      admin: {
        description: 'Which day of the week?',
        condition: (data) => data?.recurrenceType === 'weekly',
      },
    },
    {
      name: 'monthlyOrdinal',
      type: 'select',
      label: 'Week of Month',
      options: [
        { label: 'First', value: 'first' },
        { label: 'Second', value: 'second' },
        { label: 'Third', value: 'third' },
        { label: 'Fourth', value: 'fourth' },
        { label: 'Last', value: 'last' },
      ],
      admin: {
        description: 'Which week of the month?',
        condition: (data) => data?.recurrenceType === 'monthly',
      },
    },
    {
      name: 'monthlyDay',
      type: 'select',
      label: 'Day of Week',
      options: [
        { label: 'Sunday', value: 'sunday' },
        { label: 'Monday', value: 'monday' },
        { label: 'Tuesday', value: 'tuesday' },
        { label: 'Wednesday', value: 'wednesday' },
        { label: 'Thursday', value: 'thursday' },
        { label: 'Friday', value: 'friday' },
        { label: 'Saturday', value: 'saturday' },
      ],
      admin: {
        description: 'Which day of the week?',
        condition: (data) => data?.recurrenceType === 'monthly',
      },
    },
    {
      name: 'customRecurrence',
      type: 'text',
      admin: {
        description: 'Custom recurrence description (e.g., "Every other Wednesday", "Bi-weekly on Fridays")',
        condition: (data) => data?.recurrenceType === 'custom',
      },
    },
    {
      name: 'startTime',
      type: 'text',
      required: true,
      admin: {
        description: 'Start time (e.g., "9:00 AM", "6:30 PM")',
      },
    },
    {
      name: 'endTime',
      type: 'text',
      admin: {
        description: 'End time (e.g., "11:00 AM", "8:00 PM")',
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
    // Legacy field for backward compatibility
    { name: 'ministryId', type: 'text', admin: { hidden: true } },
    {
      name: 'description',
      type: 'richText',
      admin: {
        description: 'Full event description with formatting support',
      },
    },
    {
      name: 'category',
      type: 'select',
      options: [
        { label: 'Service', value: 'service' },
        { label: 'Prayer', value: 'prayer' },
        { label: 'Bible Study', value: 'bible-study' },
        { label: 'Youth', value: 'youth' },
        { label: 'Kids', value: 'kids' },
        { label: 'Worship', value: 'worship' },
        { label: 'Other', value: 'other' },
      ],
      admin: {
        description: 'Category of recurring event',
      },
    },
    {
      name: 'isActive',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        description: 'Is this recurring event currently active?',
      },
    },
    {
      name: 'externalSignupUrl',
      type: 'text',
      admin: {
        description: 'External URL for signups (optional)',
      },
    },
    {
      name: 'signupForm',
      type: 'relationship',
      relationTo: 'forms' as any,
      admin: { description: 'Optional form for event signups' },
    },
    { name: 'visibility', type: 'select', options: [ 'public', 'members', 'private' ] },
    { name: 'createdAt', type: 'date' },
    { name: 'updatedAt', type: 'date' },
  ],
};

export default RecurringEvents;
