import type { Config } from 'payload';
import { Users } from './collections/Users';
import { Members } from './collections/Members';

export interface SteeplMembershipOptions {
  enabled?: boolean;
}

export const membershipPlugin = (options: SteeplMembershipOptions = {}) => 
  (incomingConfig: Config): Config => {
    const { enabled = true } = options;

    if (!enabled) return incomingConfig;

    const config = { ...incomingConfig };

    config.collections = [
      ...(config.collections || []),
      Users,
      Members,
    ];

    // Extend onInit if needed
    const existingOnInit = config.onInit;
    config.onInit = async (payload) => {
      if (existingOnInit) {
        await existingOnInit(payload);
      }
      console.log('[Steepl Membership] Plugin initialized');
    };

    return config;
  };

// Export collections for direct use if needed
export { Users, Members };

// Plugin manifest for discovery
export const manifest = {
  id: 'steepl-membership',
  name: 'Steepl Membership',
  version: '0.1.0',
  description: 'User authentication and membership management for Steepl CMS',
  dependencies: [],
  collections: ['users', 'members'],
  blocks: [],
};
