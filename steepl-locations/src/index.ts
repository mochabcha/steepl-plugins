import type { Config } from 'payload';
import Campuses from './collections/Campuses';

export interface SteeplLocationsOptions {
  enabled?: boolean;
}

export const locationsPlugin = (options: SteeplLocationsOptions = {}) => 
  (incomingConfig: Config): Config => {
    const { enabled = true } = options;
    if (!enabled) return incomingConfig;

    const config = { ...incomingConfig };
    config.collections = [...(config.collections || []), Campuses];
    return config;
  };

export { Campuses };

export const manifest = {
  id: 'steepl-locations',
  name: 'Steepl Locations',
  version: '0.1.0',
  description: 'Campus and location management for Steepl CMS',
  dependencies: ['steepl-membership'],
  collections: ['campuses'],
  blocks: ['map-embed', 'locations-list'],
};
