import type { Config } from 'payload';

/**
 * Base options for all Steepl plugins
 */
export interface SteeplPluginOptions {
  enabled?: boolean;
}

/**
 * Plugin manifest metadata
 */
export interface PluginManifest {
  id?: string;
  name: string;
  version: string;
  description: string;
  author?: string;
  dependencies?: string[];
  collections?: string[];
  globals?: string[];
  blocks?: string[];
}

/**
 * Steepl plugin function type
 */
export type SteeplPlugin<T extends SteeplPluginOptions = SteeplPluginOptions> = 
  (options?: T) => (incomingConfig: Config) => Config;

/**
 * Plugin registration info for runtime
 */
export interface PluginRegistration {
  manifest: PluginManifest;
  plugin: SteeplPlugin;
}
