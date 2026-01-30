import type { Config } from 'payload';
import Blog from './collections/Blog';
import { FeaturedBlog } from './blocks/FeaturedBlog';

export interface SteeplBlogsOptions {
  enabled?: boolean;
}

export const blogsPlugin = (options: SteeplBlogsOptions = {}) => 
  (incomingConfig: Config): Config => {
    const { enabled = true } = options;
    if (!enabled) return incomingConfig;

    const config = { ...incomingConfig };
    config.collections = [...(config.collections || []), Blog];
    return config;
  };

export const manifest = {
  id: 'steepl-blogs',
  name: 'Steepl Blogs',
  version: '0.1.0',
  description: 'Blog and article management for Steepl CMS',
  dependencies: ['steepl-membership'],
  collections: ['blog'],
  blocks: ['featured-blog'],
};

// Re-export collections and blocks
export { Blog, FeaturedBlog };
