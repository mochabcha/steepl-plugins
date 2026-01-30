import { defineConfig } from 'tsup';

export default defineConfig([
  // Server-side entries
  {
    entry: {
      'index': 'src/index.ts',
      'theme/index': 'src/theme/index.ts',
      'components/index': 'src/components/index.ts',
      'lib/index': 'src/lib/index.ts',
      'api/index': 'src/api/index.ts',
    },
    format: ['cjs', 'esm'],
    dts: true,
    splitting: false,
    sourcemap: false,
    clean: true,
    external: [
      '@chakra-ui/react',
      'react',
      'next',
      'payload',
      '@payloadcms/ui',
      '@payloadcms/next',
    ],
  },
  // Views - server components that import client components
  {
    entry: {
      'views/index': 'src/views/index.ts',
    },
    format: ['cjs', 'esm'],
    dts: true,
    splitting: false,
    sourcemap: false,
    external: [
      '@chakra-ui/react',
      'react',
      'next',
      'payload',
      '@payloadcms/ui',
      '@payloadcms/next',
      './PluginsContent',
      './ThemesContent',
    ],
  },
  // Client components with 'use client' banner - output at paths matching imports
  {
    entry: {
      'views/PluginsContent': 'src/views/PluginsView/PluginsContent.tsx',
      'views/ThemesContent': 'src/views/ThemesView/ThemesContent.tsx',
    },
    format: ['cjs', 'esm'],
    dts: true,
    splitting: false,
    sourcemap: false,
    external: [
      'react',
      'react/jsx-runtime',
    ],
    banner: {
      js: '"use client";',
    },
  },
]);
