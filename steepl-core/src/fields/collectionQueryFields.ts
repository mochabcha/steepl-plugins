import type { Field } from 'payload';

/**
 * Centralized Collection Query Fields
 * 
 * Reusable field definitions with all UI enhancements built-in.
 * Use this across all blocks to ensure consistent UI.
 */

/**
 * Collection selector with all 18 collections
 */
export const collectionField: Field = {
  name: 'targetCollection',
  type: 'select',
  label: 'Collection',
  options: [
    // Content Collections
    { label: '📖 Sermons', value: 'sermons' },
    { label: '📚 Sermon Series', value: 'sermon-series' },
    { label: '📝 Sermon Notes', value: 'sermon-notes' },
    { label: '📅 Events', value: 'events' },
    { label: '🔄 Recurring Events', value: 'recurring-events' },
    { label: '✍️ Blog Posts', value: 'blog' },
    { label: '📄 Pages', value: 'pages' },
    
    // Community Collections
    { label: '🏛️ Ministries', value: 'ministries' },
    { label: '🏫 Campuses', value: 'campuses' },
    { label: '👥 Members', value: 'members' },
    { label: '💬 Comments', value: 'comments' },
    { label: '💭 Chats', value: 'chats' },
    
    // Engagement Collections
    { label: '📋 Forms', value: 'forms' },
    { label: '📥 Form Entries', value: 'form-entries' },
    { label: '📢 Updates', value: 'updates' },
    
    // Commerce Collections
    { label: '🛍️ Products', value: 'products' },
    { label: '🛒 Orders', value: 'orders' },
  ],
  required: true,
  admin: {
    description: 'Select which collection to query. All collections are queryable.',
  },
};

/**
 * Filters array field
 */
export const filtersField: Field = {
  name: 'filters',
  type: 'array',
  label: 'Filters',
  fields: [
    {
      name: 'field',
      type: 'text',
      label: 'Field Path',
      required: true,
      admin: {
        description: 'Property path to filter on. Examples: "date", "createdAt", "scripture.book", "member.id", "ministry.name", "status", "published", "tags.tag"',
        placeholder: 'date',
      },
    },
    {
      name: 'operator',
      type: 'select',
      label: 'Operator',
      required: true,
      options: [
        { label: 'Equals', value: 'equals' },
        { label: 'Not Equals', value: 'not_equals' },
        { label: 'Contains', value: 'contains' },
        { label: 'Greater Than', value: 'greater_than' },
        { label: 'Greater Than or Equal', value: 'greater_than_equal' },
        { label: 'Less Than', value: 'less_than' },
        { label: 'Less Than or Equal', value: 'less_than_equal' },
        { label: 'In', value: 'in' },
        { label: 'Exists', value: 'exists' },
      ],
      defaultValue: 'equals',
    },
    {
      name: 'value',
      type: 'text',
      label: 'Value',
      admin: {
        description: 'Comparison value. Dates: "now", "today", "-2months", "+1week" | IDs: Use actual ID value | Booleans: "true" or "false" | Text: Any string | Multiple (for "in"): Comma-separated',
        placeholder: 'now',
      },
    },
  ],
  admin: {
    description: 'Add custom filters to narrow results. Note: Query templates automatically configure filters - these are additional filters on top of the template.',
  },
};

/**
 * Sort field
 */
export const sortFieldField: Field = {
  name: 'sortField',
  type: 'text',
  label: 'Sort Field',
  admin: {
    description: 'Field to sort by. Query templates auto-configure this - only needed for custom queries.',
  },
};

/**
 * Sort order field
 */
export const sortOrderField: Field = {
  name: 'sortOrder',
  type: 'select',
  label: 'Sort Order',
  options: [
    { label: 'Descending (Newest/Z-A)', value: 'desc' },
    { label: 'Ascending (Oldest/A-Z)', value: 'asc' },
  ],
  defaultValue: 'desc',
  admin: {
    description: 'Query templates auto-configure this - only needed for custom queries.',
  },
};

/**
 * Limit field
 */
export const limitField: Field = {
  name: 'limit',
  type: 'number',
  label: 'Limit',
  defaultValue: 12,
  min: 1,
  max: 100,
  admin: {
    description: 'Maximum number of items to display',
  },
};

/**
 * Complete collection query fields with all UI enhancements
 * Use this in any block that needs collection queries
 */
export function getCollectionQueryFields(options?: {
  showDataSource?: boolean;
  defaultLimit?: number;
  includePreview?: boolean;
}): Field[] {
  const {
    showDataSource = true,
    defaultLimit = 12,
    includePreview = true,
  } = options || {};

  const fields: Field[] = [];

  // Optional data source selector
  if (showDataSource) {
    fields.push({
      name: 'dataSource',
      type: 'select',
      label: 'Data Source',
      options: [
        { label: 'Manual Items', value: 'manual' },
        { label: 'Dynamic Collection Query', value: 'collection' },
      ],
      defaultValue: 'manual',
      required: true,
      admin: {
        description: 'Choose between manually added items or dynamically queried from a collection',
      },
    } as Field);
  }

  // Collection selector
  fields.push({
    ...collectionField,
    admin: {
      ...collectionField.admin,
      condition: showDataSource ? (data: any, siblingData: any) => siblingData?.dataSource === 'collection' : undefined,
    },
  } as Field);

  // Query template selector
  fields.push({
    name: 'queryTemplate',
    type: 'select',
    label: 'Query Template',
    options: [
      { label: 'None (Custom Query)', value: 'none' },
      { label: 'Recent Items', value: 'recent' },
      { label: 'Upcoming Items', value: 'upcoming' },
      { label: 'Featured Items', value: 'featured' },
      { label: 'Popular Items', value: 'popular' },
    ],
    defaultValue: 'recent',
    admin: {
      description: 'Pre-configured query patterns for common use cases',
      condition: showDataSource ? (data: any, siblingData: any) => siblingData?.dataSource === 'collection' : undefined,
    },
  } as Field);

  // Filters (only show for custom queries)
  fields.push({
    name: 'filters',
    type: 'array',
    label: 'Filters',
    fields: (filtersField as any).fields,
    admin: {
      description: 'Add custom filters to narrow results. Note: Query templates automatically configure filters - these are additional filters on top of the template.',
      condition: (data: any, siblingData: any) => {
        if (showDataSource && siblingData?.dataSource !== 'collection') return false;
        return siblingData?.queryTemplate === 'none' || !siblingData?.queryTemplate;
      },
    },
  } as Field);

  // Sort fields (only show for custom queries)
  fields.push({
    name: 'sortField',
    type: 'text',
    label: 'Sort Field',
    admin: {
      description: 'Field to sort by. Query templates auto-configure this - only needed for custom queries.',
      condition: (data: any, siblingData: any) => {
        if (showDataSource && siblingData?.dataSource !== 'collection') return false;
        return siblingData?.queryTemplate === 'none' || !siblingData?.queryTemplate;
      },
    },
  } as Field);

  fields.push({
    name: 'sortOrder',
    type: 'select',
    label: 'Sort Order',
    options: [
      { label: 'Descending (Newest/Z-A)', value: 'desc' },
      { label: 'Ascending (Oldest/A-Z)', value: 'asc' },
    ],
    defaultValue: 'desc',
    admin: {
      description: 'Query templates auto-configure this - only needed for custom queries.',
      condition: (data: any, siblingData: any) => {
        if (showDataSource && siblingData?.dataSource !== 'collection') return false;
        return siblingData?.queryTemplate === 'none' || !siblingData?.queryTemplate;
      },
    },
  } as Field);

  // Limit
  fields.push({
    name: 'limit',
    type: 'number',
    label: 'Limit',
    defaultValue: defaultLimit,
    min: 1,
    max: 100,
    admin: {
      description: 'Maximum number of items to display',
      condition: showDataSource ? (data: any, siblingData: any) => siblingData?.dataSource === 'collection' : undefined,
    },
  } as Field);

  // Preview components are optional and provided by host app
  return fields;
}
