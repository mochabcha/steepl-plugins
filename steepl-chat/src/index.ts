import type { Config } from 'payload';
import Chats from './collections/Chats';

export interface SteeplChatOptions {
  enabled?: boolean;
}

export const chatPlugin = (options: SteeplChatOptions = {}) => 
  (incomingConfig: Config): Config => {
    const { enabled = true } = options;
    if (!enabled) return incomingConfig;

    const config = { ...incomingConfig };
    config.collections = [...(config.collections || []), Chats];
    return config;
  };

export { Chats };

export const manifest = {
  id: 'steepl-chat',
  name: 'Steepl Chat',
  version: '0.1.0',
  description: 'Real-time chat functionality for Steepl CMS',
  dependencies: ['steepl-membership'],
  collections: ['chats'],
  blocks: [],
};
