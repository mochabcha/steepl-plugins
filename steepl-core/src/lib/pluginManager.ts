import type { Payload } from 'payload';
import fs from 'fs';
import path from 'path';
import type { PluginManifest } from '../types';

export interface ThemeManifest {
  name: string;
  description: string;
  version: string;
  author?: string;
  colors?: Record<string, string>;
  fonts?: Record<string, string>;
}

export interface PluginStateData {
  plugins: Array<{
    name: string;
    enabled: boolean;
    installedAt?: string;
    lastToggled?: string;
  }>;
  activeTheme: string;
  themes: Array<{
    name: string;
    installedAt?: string;
  }>;
}

export async function getPluginState(payload: Payload): Promise<PluginStateData | null> {
  try {
    const state = await payload.findGlobal({
      slug: 'plugin-state',
    });
    return state as unknown as PluginStateData;
  } catch {
    return null;
  }
}

export async function updatePluginState(
  payload: Payload, 
  data: Partial<PluginStateData>
): Promise<PluginStateData> {
  const result = await payload.updateGlobal({
    slug: 'plugin-state',
    data,
  });
  return result as unknown as PluginStateData;
}

export function readPluginManifest(packagePath: string): PluginManifest | null {
  try {
    const packageJsonPath = path.join(packagePath, 'package.json');
    if (!fs.existsSync(packageJsonPath)) {
      return null;
    }
    
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
    
    const steeplConfig = packageJson.steepl || {};
    
    return {
      name: packageJson.name,
      description: packageJson.description || '',
      version: packageJson.version || '0.0.0',
      dependencies: steeplConfig.dependencies || [],
      author: packageJson.author?.name || packageJson.author || '',
      collections: steeplConfig.collections || [],
      globals: steeplConfig.globals || [],
      blocks: steeplConfig.blocks || [],
    };
  } catch {
    return null;
  }
}

export function readThemeManifest(packagePath: string): ThemeManifest | null {
  try {
    const packageJsonPath = path.join(packagePath, 'package.json');
    if (!fs.existsSync(packageJsonPath)) {
      return null;
    }
    
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
    const steeplConfig = packageJson.steepl || {};
    
    return {
      name: packageJson.name,
      description: packageJson.description || '',
      version: packageJson.version || '0.0.0',
      author: packageJson.author?.name || packageJson.author || '',
      colors: steeplConfig.colors || {},
      fonts: steeplConfig.fonts || {},
    };
  } catch {
    return null;
  }
}

export function discoverPlugins(nodeModulesPath: string): PluginManifest[] {
  const plugins: PluginManifest[] = [];
  
  try {
    const steeplPath = path.join(nodeModulesPath, '@steepl');
    if (!fs.existsSync(steeplPath)) {
      return plugins;
    }
    
    const packages = fs.readdirSync(steeplPath);
    
    for (const pkg of packages) {
      if (pkg === 'core' || pkg === 'theme') continue;
      
      const pkgPath = path.join(steeplPath, pkg);
      const manifest = readPluginManifest(pkgPath);
      
      if (manifest) {
        plugins.push(manifest);
      }
    }
  } catch (error) {
    console.error('Error discovering plugins:', error);
  }
  
  return plugins;
}

export function discoverThemes(nodeModulesPath: string): ThemeManifest[] {
  const themes: ThemeManifest[] = [];
  
  try {
    const steeplPath = path.join(nodeModulesPath, '@steepl');
    if (!fs.existsSync(steeplPath)) {
      return themes;
    }
    
    const packages = fs.readdirSync(steeplPath);
    
    for (const pkg of packages) {
      if (!pkg.startsWith('theme')) continue;
      
      const pkgPath = path.join(steeplPath, pkg);
      const manifest = readThemeManifest(pkgPath);
      
      if (manifest) {
        themes.push(manifest);
      }
    }
  } catch (error) {
    console.error('Error discovering themes:', error);
  }
  
  return themes;
}

export async function togglePlugin(
  payload: Payload,
  pluginName: string
): Promise<{ enabled: boolean; message: string }> {
  const state = await getPluginState(payload);
  
  if (!state) {
    throw new Error('Plugin state not initialized');
  }
  
  const pluginIndex = state.plugins.findIndex(p => p.name === pluginName);
  
  if (pluginIndex === -1) {
    state.plugins.push({
      name: pluginName,
      enabled: false,
      installedAt: new Date().toISOString(),
      lastToggled: new Date().toISOString(),
    });
  } else {
    state.plugins[pluginIndex].enabled = !state.plugins[pluginIndex].enabled;
    state.plugins[pluginIndex].lastToggled = new Date().toISOString();
  }
  
  await updatePluginState(payload, { plugins: state.plugins });
  
  const plugin = state.plugins.find(p => p.name === pluginName);
  const enabled = plugin?.enabled ?? false;
  
  return {
    enabled,
    message: `Plugin ${pluginName} has been ${enabled ? 'activated' : 'deactivated'}. Restart the server for changes to take effect.`,
  };
}

export async function activateTheme(
  payload: Payload,
  themeName: string
): Promise<{ active: boolean; message: string }> {
  await updatePluginState(payload, { activeTheme: themeName });
  
  return {
    active: true,
    message: `Theme ${themeName} has been activated. Restart the server for changes to take effect.`,
  };
}
