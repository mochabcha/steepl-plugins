import type { Config } from 'payload';

// Domain types
export * from './domain/bible';

// Services
export * from './services/bibleService';

// Repository
export { ApiBibleRepository } from './repositories/ApiBibleRepository';
export type { BibleRepository } from './repositories/interfaces';

// Utilities
export * from './lib/bibleUtils';

// Context (for use in host app's Providers)
export { BibleDrawerProvider, useBibleDrawer } from './contexts/BibleDrawerContext';

// Components
export { default as BibleLink } from './components/BibleLink';
export { default as SimpleBibleLink } from './components/SimpleBibleLink';
export { default as AutoBibleLinks } from './components/AutoBibleLinks';

export interface SteeplBibleOptions {
  enabled?: boolean;
  defaultBibleId?: string; // e.g., 'de4e12af7f28f599-02' for NLT
}

export const biblePlugin = (options: SteeplBibleOptions = {}) => 
  (incomingConfig: Config): Config => {
    const { enabled = true } = options;
    if (!enabled) return incomingConfig;

    // Bible plugin doesn't add collections, just provides services and components
    // The API routes need to be added to the host app
    return incomingConfig;
  };

export const manifest = {
  id: 'steepl-bible',
  name: 'Steepl Bible',
  version: '0.1.0',
  description: 'Bible verse integration with drawer, popover, and auto-linking',
  dependencies: [],
  collections: [],
  blocks: [],
  components: ['BibleLink', 'SimpleBibleLink', 'AutoBibleLinks', 'BibleDrawerProvider'],
  services: ['bibleService'],
  repositories: ['ApiBibleRepository'],
};
