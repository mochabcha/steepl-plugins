import type { Config } from 'payload';
import Updates from './collections/Updates';
import Ministries from './collections/Ministries';

export interface SteeplGroupsOptions {
  enabled?: boolean;
}

export const groupsPlugin = (options: SteeplGroupsOptions = {}) => 
  (incomingConfig: Config): Config => {
    const { enabled = true } = options;
    if (!enabled) return incomingConfig;

    const config = { ...incomingConfig };
    config.collections = [...(config.collections || []), Updates, Ministries];
    return config;
  };

export { Updates, Ministries };

export const manifest = {
  id: 'steepl-groups',
  name: 'Steepl Groups',
  version: '0.1.0',
  description: 'Groups and ministries for Steepl CMS - ministries are default church groups',
  dependencies: ['steepl-membership', 'steepl-comments', 'steepl-events'],
  collections: ['updates', 'ministries'],
  blocks: ['ministry-list', 'updates-feed'],
};
