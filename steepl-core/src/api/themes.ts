import type { Payload } from 'payload';
import { 
  getPluginState, 
  discoverThemes, 
  activateTheme,
  type ThemeManifest 
} from '../lib/pluginManager';

export interface ThemeWithState {
  manifest: ThemeManifest;
  active: boolean;
}

export async function getThemesHandler(payload: Payload, nodeModulesPath: string) {
  const manifests = discoverThemes(nodeModulesPath);
  const state = await getPluginState(payload);
  
  const themes: ThemeWithState[] = manifests.map(manifest => ({
    manifest,
    active: state?.activeTheme === manifest.name,
  }));

  return { themes };
}

export async function activateThemeHandler(payload: Payload, themeName: string) {
  return activateTheme(payload, themeName);
}

export async function uploadThemeHandler(payload: Payload, file: File) {
  return {
    success: false,
    message: 'Theme upload is not yet implemented. Install themes via npm/pnpm.',
  };
}
