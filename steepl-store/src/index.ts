import type { Config } from 'payload';
import Products from './collections/Products';
import Orders from './collections/Orders';

export interface SteeplStoreOptions {
  enabled?: boolean;
}

export const storePlugin = (options: SteeplStoreOptions = {}) => 
  (incomingConfig: Config): Config => {
    const { enabled = true } = options;
    if (!enabled) return incomingConfig;

    const config = { ...incomingConfig };
    config.collections = [...(config.collections || []), Products, Orders];
    return config;
  };

export { Products, Orders };

export const manifest = {
  id: 'steepl-store',
  name: 'Steepl Store',
  version: '0.1.0',
  description: 'E-commerce with products and orders for Steepl CMS',
  dependencies: ['steepl-membership', 'steepl-emails'],
  collections: ['products', 'orders'],
  blocks: ['pricing-table', 'product-grid'],
};
