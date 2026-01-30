import type { Config } from 'payload';
import Notifications from './collections/Notifications';

export interface SteeplEmailsOptions {
  enabled?: boolean;
}

export const emailsPlugin = (options: SteeplEmailsOptions = {}) => 
  (incomingConfig: Config): Config => {
    const { enabled = true } = options;
    if (!enabled) return incomingConfig;

    const config = { ...incomingConfig };
    config.collections = [...(config.collections || []), Notifications];
    return config;
  };

export { Notifications };

export const manifest = {
  id: 'steepl-emails',
  name: 'Steepl Emails',
  version: '0.1.0',
  description: 'Email and notification services for Steepl CMS',
  dependencies: ['steepl-membership'],
  collections: ['notifications'],
  blocks: [],
};
