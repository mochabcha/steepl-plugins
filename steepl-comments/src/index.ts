import type { Config } from 'payload';
import Comments from './collections/Comments';
import Reactions from './collections/Reactions';

export interface SteeplCommentsOptions {
  enabled?: boolean;
}

export const commentsPlugin = (options: SteeplCommentsOptions = {}) => 
  (incomingConfig: Config): Config => {
    const { enabled = true } = options;
    if (!enabled) return incomingConfig;

    const config = { ...incomingConfig };
    config.collections = [...(config.collections || []), Comments, Reactions];
    return config;
  };

export { Comments, Reactions };

export const manifest = {
  id: 'steepl-comments',
  name: 'Steepl Comments',
  version: '0.1.0',
  description: 'Commenting system with reactions for Steepl CMS',
  dependencies: ['steepl-membership'],
  collections: ['comments', 'reactions'],
  blocks: [],
};
