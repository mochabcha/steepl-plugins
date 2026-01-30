# Steepl Plugins Installation Guide

This guide explains how to install and configure Steepl plugins in a fresh Payload CMS project.

## Prerequisites

- Node.js 18.20.2+ or 20.9.0+
- pnpm 9+ or 10+
- A Payload CMS 3.x project
- MongoDB (for database)

## Available Plugins

| Plugin | Package | Description |
|--------|---------|-------------|
| Core | `@steepl/core` | Shared utilities, types, and field helpers |
| Membership | `@steepl/membership` | User authentication and member management |
| Blogs | `@steepl/blogs` | Blog posts with featured blog blocks |
| Bible | `@steepl/bible` | Bible verse integration with drawer and auto-linking |

## Installation

### 1. Install Plugins

```bash
# Using local file references (development)
pnpm add @steepl/core@file:../steepl-plugins/steepl-core
pnpm add @steepl/membership@file:../steepl-plugins/steepl-membership
pnpm add @steepl/blogs@file:../steepl-plugins/steepl-blogs
pnpm add @steepl/bible@file:../steepl-plugins/steepl-bible

# Or from npm (when published)
pnpm add @steepl/core @steepl/membership @steepl/blogs @steepl/bible
```

### 2. Configure Payload

Update your `payload.config.ts`:

```typescript
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

// Import Steepl plugins
import { membershipPlugin } from '@steepl/membership'
import { blogsPlugin } from '@steepl/blogs'
import { biblePlugin } from '@steepl/bible'

// Your local collections (membership provides Users)
import { Media } from './collections/Media'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: 'users', // Provided by membership plugin
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Media], // Don't include Users - membership plugin provides it
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URL || '',
  }),
  sharp,
  plugins: [
    // Order matters - membership should be first as other plugins may depend on it
    membershipPlugin({ enabled: true }),
    blogsPlugin({ enabled: true }),
    biblePlugin({ enabled: true }),
  ],
})
```

### 3. Environment Variables

Create a `.env` file with required variables:

```env
# Database
DATABASE_URL=mongodb://localhost:27017/steepl

# Payload
PAYLOAD_SECRET=your-secret-key-here

# Bible API (for @steepl/bible)
BIBLE_API_KEY=your-api-bible-key

# NextAuth (for @steepl/membership)
NEXTAUTH_SECRET=your-nextauth-secret
NEXTAUTH_URL=http://localhost:3000

# Optional: Social Login
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
FACEBOOK_CLIENT_ID=
FACEBOOK_CLIENT_SECRET=
```

### 4. Generate Types

After installing plugins:

```bash
pnpm payload generate:types
pnpm payload generate:importmap
```

## Plugin Details

### @steepl/core

Provides shared utilities used by other plugins:

- **Field Utilities**: `sectionControls`, `variableQueries`, `textFieldWithPreview`, `collectionQueryFields`
- **Theme Types**: `ThemeModule`, `ThemeManifest`
- **Base Styles**: CSS variables and tokens

### @steepl/membership

Adds user authentication and membership:

- **Collections**: `users`, `members`
- **Features**: Email/password auth, social login (Google, Facebook), role-based access
- **Components**: `SignInForm`, `SignUpForm`

### @steepl/blogs

Adds blog functionality:

- **Collections**: `blog`
- **Blocks**: `FeaturedBlog`
- **Components**: `BlogPostCard`, `BlogListView`, `BlogPostTemplate`

### @steepl/bible

Adds Bible verse integration:

- **Features**: Scripture reference parsing, verse drawer, auto-linking
- **Components**: `BibleDrawerProvider`, `BibleLink`
- **Repository**: API.Bible integration with caching

## Harmony Theme

To add the Harmony theme:

```bash
pnpm add @harmony/theme@file:../harmony-package
```

Usage in your app:

```typescript
import { harmonyTheme } from '@harmony/theme'

// Access theme components
const { Header, Footer } = harmonyTheme.layout

// Access CSS variables
const { cssVars } = harmonyTheme

// Access blocks
const { blocks } = harmonyTheme
```

## Plugin Architecture

Each plugin follows the Payload CMS plugin pattern:

```typescript
export const myPlugin = (options: PluginOptions = {}) => 
  (incomingConfig: Config): Config => {
    const { enabled = true } = options;
    if (!enabled) return incomingConfig;

    const config = { ...incomingConfig };
    
    // Add collections
    config.collections = [
      ...(config.collections || []),
      MyCollection,
    ];

    // Add blocks
    config.blocks = [
      ...(config.blocks || []),
      MyBlock,
    ];

    return config;
  };
```

## Troubleshooting

### "Collection slug already in use"

This means a collection is being registered twice. Check that you're not defining a collection locally that a plugin already provides (e.g., don't define `Users` if using `@steepl/membership`).

### "Cannot find module"

Run `pnpm install` to ensure all dependencies are installed. For local file references, ensure the plugin is built:

```bash
cd steepl-plugins/steepl-core && npm run build
cd steepl-plugins/steepl-membership && npm run build
cd steepl-plugins/steepl-blogs && npm run build
cd steepl-plugins/steepl-bible && npm run build
```

### Invalid relationship errors

If you see warnings about invalid relationships (e.g., `ministries`), it means a plugin references a collection that isn't installed. Install the required plugin or ignore the warning if you don't need that feature.

## Building Plugins

To rebuild all plugins:

```bash
cd steepl-plugins
for dir in steepl-core steepl-membership steepl-blogs steepl-bible; do
  cd $dir && npm install && npm run build && cd ..
done
```

## Contributing

See the individual plugin directories for development instructions.
