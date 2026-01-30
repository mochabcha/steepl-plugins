import type { Field } from 'payload';

/**
 * Variable Query System
 * 
 * Allows building dynamic variables from collection queries that can be referenced
 * in text fields using handlebars notation {{variableName}}
 * 
 * Examples:
 * - {{pastSermonsCount}} - Count of sermons where date < today
 * - {{currentTitle}} - Title of current item (for single item pages)
 * - {{upcomingEventsCount}} - Count of events where start > today
 */

export const variableQueries: Field = {
  name: 'variables',
  type: 'array',
  label: 'Dynamic Variables',
  admin: {
    description: 'Create dynamic variables from collection queries. Reference them in text fields using {{variableName}}',
    initCollapsed: true,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Variable Name',
      required: true,
      admin: {
        description: 'Name to reference this variable (e.g., "pastSermonsCount"). Use in text as {{variableName}}',
      },
      validate: (value: unknown) => {
        const val = value as string;
        if (!val) return 'Variable name is required';
        if (!/^[a-zA-Z][a-zA-Z0-9_]*$/.test(val)) {
          return 'Variable name must start with a letter and contain only letters, numbers, and underscores';
        }
        return true;
      },
    },
    {
      name: 'source',
      type: 'select',
      label: 'Data Source',
      required: true,
      options: [
        { label: 'Current Item', value: 'currentItem' },
        { label: 'Collection Query', value: 'collection' },
      ],
      defaultValue: 'collection',
      admin: {
        description: 'Current Item: Use for single item pages. Collection Query: Query any collection',
      },
    },
    {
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
        description: 'Which collection to query. All collections are queryable.',
        condition: (data: any, siblingData: any) => siblingData?.source === 'collection',
      },
    },
    {
      name: 'propertyPath',
      type: 'text',
      label: 'Property Path',
      admin: {
        description: 'Dot notation path to property (e.g., "title", "author.name", "scripture.book")',
        placeholder: 'title',
      },
    },
    {
      name: 'filters',
      type: 'array',
      label: 'Filters',
      admin: {
        description: 'Add filters to narrow results',
        condition: (data: any, siblingData: any) => siblingData?.source === 'collection',
      },
      fields: [
        {
          name: 'field',
          type: 'text',
          label: 'Field Path',
          required: true,
          admin: {
            description: 'Property path to filter on. Examples: "date", "createdAt", "scripture.book", "member.id", "ministry.name", "status", "published"',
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
            description: 'Comparison value. Dates: "now", "today", "-2months", "+1week" | IDs: Use actual ID value | Booleans: "true" or "false" | Text: Any string value | Multiple (for "in" operator): Comma-separated values',
            placeholder: 'now',
          },
        },
      ],
    },
    {
      name: 'variableType',
      type: 'select',
      label: 'Variable Type',
      required: true,
      options: [
        { label: 'Value (return field value)', value: 'value' },
        { label: 'Count (count of results)', value: 'countOf' },
        { label: 'First (first result)', value: 'first' },
        { label: 'Last (last result)', value: 'last' },
        { label: 'Sum (sum of numeric field)', value: 'sum' },
        { label: 'Average (average of numeric field)', value: 'average' },
      ],
      defaultValue: 'value',
      admin: {
        description: 'What to return as the variable value',
      },
    },
    {
      name: 'fallback',
      type: 'text',
      label: 'Fallback Value',
      admin: {
        description: 'Value to use if query returns no results (optional)',
        placeholder: '0',
      },
    },
    {
      name: 'format',
      type: 'select',
      label: 'Format',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Number (1,234)', value: 'number' },
        { label: 'Currency ($1,234.00)', value: 'currency' },
        { label: 'Date (Jan 1, 2024)', value: 'date' },
        { label: 'Date & Time', value: 'datetime' },
        { label: 'Relative (2 days ago)', value: 'relative' },
      ],
      defaultValue: 'none',
      admin: {
        description: 'How to format the output value',
      },
    },
  ],
};
