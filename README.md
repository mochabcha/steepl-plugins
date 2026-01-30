# Steepl Plugins

Standalone npm packages that extend Payload CMS with church management features. Each plugin installs into your Payload site's `node_modules` - **no separate node_modules folders**.

## How It Works

```
your-church-site/              # Your Payload site
├── node_modules/
│   ├── payload/
│   ├── @steepl/core/         ← pnpm add @steepl/core
│   ├── @steepl/blogs/        ← pnpm add @steepl/blogs
│   ├── @steepl/events/       ← pnpm add @steepl/events
│   └── ...                   # All deps in ONE node_modules
├── package.json
└── payload.config.ts         # Import and use plugins
```

## Available Plugins

| Plugin               | Description                             | Dependencies                 |
| -------------------- | --------------------------------------- | ---------------------------- |
| `@steepl/membership` | User authentication and membership      | None                         |
| `@steepl/emails`     | Email and notification services         | membership                   |
| `@steepl/blogs`      | Blog and article management             | membership                   |
| `@steepl/events`     | Event and calendar management           | membership                   |
| `@steepl/sermons`    | Sermon management with series           | membership                   |
| `@steepl/forms`      | Form builder with submissions           | membership, emails           |
| `@steepl/locations`  | Campus and location management          | membership                   |
| `@steepl/chat`       | Real-time chat functionality            | membership                   |
| `@steepl/comments`   | Commenting system with reactions        | membership                   |
| `@steepl/store`      | E-commerce with products/orders         | membership, emails           |
| `@steepl/groups`     | Ministry groups and updates             | membership, comments, events |
| `@steepl/bible`      | Bible verse drawer, links, auto-linking | None                         |

## Installation

### Using npm/pnpm

```bash
# Install a plugin
pnpm add @steepl/membership

# Install multiple plugins
pnpm add @steepl/membership @steepl/blogs @steepl/events
```

### From local packages

```bash
# Link local plugin for development
cd steepl-base
pnpm add ../steepl-plugins/steepl-membership
```

## Usage

Add plugins to your `payload.config.ts`:

```typescript
import { buildConfig } from "payload";
import { membershipPlugin } from "@steepl/membership";
import { blogsPlugin } from "@steepl/blogs";
import { eventsPlugin } from "@steepl/events";

export default buildConfig({
  // ... other config
  plugins: [
    // Order matters - install dependencies first
    membershipPlugin({ enabled: true }),
    blogsPlugin({ enabled: true }),
    eventsPlugin({ enabled: true }),
  ],
  // ... rest of config
});
```

## Plugin Options

All plugins accept a common options object:

```typescript
interface SteeplPluginOptions {
  enabled?: boolean; // Enable/disable the plugin (default: true)
}
```

## Creating a New Plugin

Use the Payload plugin template:

```bash
npx create-payload-app@latest my-plugin --template plugin
```

Or follow the structure in this repository:

```
steepl-my-plugin/
├── package.json
├── tsconfig.json
├── src/
│   ├── index.ts          # Plugin entry point
│   ├── collections/      # Payload collections
│   ├── blocks/           # Payload blocks (optional)
│   └── utils/            # Shared utilities
```

### Plugin Entry Point Pattern

```typescript
import type { Config } from "payload";

export interface MyPluginOptions {
  enabled?: boolean;
}

export const myPlugin =
  (options: MyPluginOptions = {}) =>
  (incomingConfig: Config): Config => {
    const { enabled = true } = options;
    if (!enabled) return incomingConfig;

    const config = { ...incomingConfig };

    // Add collections
    config.collections = [...(config.collections || []), MyCollection];

    return config;
  };

export const manifest = {
  id: "steepl-my-plugin",
  name: "My Plugin",
  version: "0.1.0",
  description: "Description of my plugin",
  dependencies: ["steepl-membership"],
  collections: ["my-collection"],
  blocks: [],
};
```

## Development

### Building a plugin

```bash
cd steepl-plugins/steepl-membership
pnpm install
pnpm build
```

### Testing a plugin

```bash
# In steepl-base
pnpm add ../steepl-plugins/steepl-membership
pnpm dev
```

## License

MIT
