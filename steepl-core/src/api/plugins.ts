import type { Payload } from 'payload';
import type { PluginManifest } from '../types';
import { 
  getPluginState, 
  discoverPlugins, 
  togglePlugin,
} from '../lib/pluginManager';

export interface PluginWithState {
  manifest: PluginManifest;
  enabled: boolean;
}

export async function getPluginsHandler(payload: Payload, nodeModulesPath: string) {
  const manifests = discoverPlugins(nodeModulesPath);
  const state = await getPluginState(payload);
  
  const plugins: PluginWithState[] = manifests.map(manifest => {
    const pluginState = state?.plugins.find(p => p.name === manifest.name);
    return {
      manifest,
      enabled: pluginState?.enabled ?? true,
    };
  });

  const logs = [
    { 
      timestamp: new Date().toISOString(), 
      level: 'info' as const, 
      message: `Found ${plugins.length} installed plugins` 
    },
  ];

  return { plugins, logs };
}

export async function togglePluginHandler(payload: Payload, pluginName: string) {
  return togglePlugin(payload, pluginName);
}

export async function uploadPluginHandler(payload: Payload, file: File) {
  return {
    success: false,
    message: 'Plugin upload is not yet implemented. Install plugins via npm/pnpm.',
  };
}
