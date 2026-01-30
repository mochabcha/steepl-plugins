import type { Config } from 'payload';
import Events from './collections/Events';
import RecurringEvents from './collections/RecurringEvents';

export interface SteeplEventsOptions {
  enabled?: boolean;
}

export const eventsPlugin = (options: SteeplEventsOptions = {}) => 
  (incomingConfig: Config): Config => {
    const { enabled = true } = options;
    if (!enabled) return incomingConfig;

    const config = { ...incomingConfig };
    config.collections = [...(config.collections || []), Events, RecurringEvents];
    return config;
  };

export { Events, RecurringEvents };

export const manifest = {
  id: 'steepl-events',
  name: 'Steepl Events',
  version: '0.1.0',
  description: 'Event and calendar management for Steepl CMS',
  dependencies: ['steepl-membership'],
  collections: ['events', 'recurring-events'],
  blocks: ['upcoming-events'],
};
