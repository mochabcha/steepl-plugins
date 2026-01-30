import type { Config } from 'payload';
import Pages from './collections/Pages';
import Menus from './collections/Menus';
import SiteSettings from './globals/SiteSettings';
import { PluginState } from './globals/PluginState';

export interface SteeplCoreOptions {
  enabled?: boolean;
}

export const steeplCorePlugin = (options: SteeplCoreOptions = {}) => 
  (incomingConfig: Config): Config => {
    const { enabled = true } = options;
    if (!enabled) return incomingConfig;

    const config = { ...incomingConfig };
    
    // Add core collections
    config.collections = [
      ...(config.collections || []),
      Pages,
      {
        ...Menus,
        admin: {
          ...Menus.admin,
          group: 'Site',
        },
      },
    ];
    
    // Add core globals
    config.globals = [
      ...(config.globals || []),
      SiteSettings,
      PluginState,
    ];

    // Add custom views and sidebar navigation for plugin/theme management
    config.admin = {
      ...config.admin,
      components: {
        ...config.admin?.components,
        afterNavLinks: [
          ...(config.admin?.components?.afterNavLinks || []),
          '@steepl/core/components#SteeplNavLinks',
        ],
        views: {
          ...config.admin?.components?.views,
          plugins: {
            Component: '@steepl/core/views#PluginsView',
            path: '/plugins',
          },
          themes: {
            Component: '@steepl/core/views#ThemesView',
            path: '/themes',
          },
          'theme-preview': {
            Component: '@steepl/core/views#ThemePreviewView',
            path: '/theme-preview',
          },
        },
      },
    };

    return config;
  };

export { Pages, Menus, SiteSettings };
