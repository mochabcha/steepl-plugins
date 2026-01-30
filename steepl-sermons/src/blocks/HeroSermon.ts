import type { Block } from 'payload';
import { sectionControls } from '../fields/sectionControls';
import { variableQueries } from '../fields/variableQueries';
import { textFieldWithPreview } from '../fields/textFieldWithPreview';

export const HeroSermon: Block = {
  slug: 'hero-sermon',
  labels: {
    singular: 'Hero Sermon',
    plural: 'Hero Sermons',
  },
  fields: [
    // ===== DYNAMIC VARIABLES =====
    variableQueries,
    
    // ===== CONTENT =====
    {
      type: 'collapsible',
      label: 'Sermon Content',
      admin: {
        initCollapsed: false,
        description: 'Select featured sermon and section title',
      },
      fields: [
        ...textFieldWithPreview({
          name: 'title',
          label: 'Section Title',
        }),
        {
          name: 'sermon',
          type: 'relationship',
          relationTo: 'sermons',
          label: 'Featured Sermon',
          required: true,
        },
      ],
    },
    
    // ===== DISPLAY OPTIONS =====
    {
      type: 'collapsible',
      label: 'Display Options',
      admin: {
        initCollapsed: true,
        description: 'Control what elements are shown',
      },
      fields: [
        {
          name: 'showVideo',
          type: 'checkbox',
          label: 'Show Video Player',
          defaultValue: true,
        },
        {
          name: 'showAudio',
          type: 'checkbox',
          label: 'Show Audio Player',
          defaultValue: true,
        },
        {
          name: 'showNotes',
          type: 'checkbox',
          label: 'Show Sermon Notes Link',
          defaultValue: true,
        },
        {
          name: 'showScripture',
          type: 'checkbox',
          label: 'Show Scripture Reference',
          defaultValue: true,
        },
      ],
    },
    
    ...sectionControls,
  ],
};
