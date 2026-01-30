# Theme Token Guide for Plugin Developers

All Steepl plugin components **MUST** use theme tokens for styling to ensure compatibility with any installed theme.

## Quick Start

```tsx
import { themeClasses, getColor, themeStyle } from '@steepl/core/theme';

// Option 1: Pre-built theme classes
<div className={themeClasses.card}>
  <h2 className={themeClasses.heading}>Title</h2>
  <p className={themeClasses.textMuted}>Description</p>
</div>

// Option 2: CSS custom properties in className
<div className="bg-[var(--color-card)] text-[var(--color-card-foreground)]">
  Content
</div>

// Option 3: Inline styles with helpers
<div style={themeStyle({ backgroundColor: 'card', color: 'cardForeground' })}>
  Content
</div>
```

## ❌ Never Do This

```tsx
// WRONG - Hard-coded colors break themes
<div className="bg-blue-500 text-white">
<div style={{ backgroundColor: '#3B82F6' }}>
<div className="bg-indigo-600">
```

## ✅ Always Do This

```tsx
// CORRECT - Theme tokens adapt to any theme
<div className="bg-[var(--color-primary)] text-[var(--color-primary-foreground)]">
<div style={{ backgroundColor: 'var(--color-primary)' }}>
```

---

## Available Tokens

### Color Tokens

| Token | CSS Variable | Usage |
|-------|-------------|-------|
| `primary` | `--color-primary` | Brand color, CTAs |
| `primaryForeground` | `--color-primary-foreground` | Text on primary |
| `secondary` | `--color-secondary` | Secondary actions |
| `secondaryForeground` | `--color-secondary-foreground` | Text on secondary |
| `accent` | `--color-accent` | Highlights, badges |
| `accentForeground` | `--color-accent-foreground` | Text on accent |
| `background` | `--color-background` | Page background |
| `foreground` | `--color-foreground` | Default text |
| `muted` | `--color-muted` | Subtle backgrounds |
| `mutedForeground` | `--color-muted-foreground` | Secondary text |
| `card` | `--color-card` | Card backgrounds |
| `cardForeground` | `--color-card-foreground` | Card text |
| `border` | `--color-border` | Borders, dividers |
| `input` | `--color-input` | Form inputs |
| `ring` | `--color-ring` | Focus rings |
| `destructive` | `--color-destructive` | Errors, delete |
| `success` | `--color-success` | Success states |
| `warning` | `--color-warning` | Warnings |
| `info` | `--color-info` | Information |

### Typography Tokens

| Token | CSS Variable | Usage |
|-------|-------------|-------|
| `fontSans` | `--font-sans` | Body text |
| `fontSerif` | `--font-serif` | Decorative |
| `fontMono` | `--font-mono` | Code |
| `fontHeading` | `--font-heading` | Headings |
| `textXs` | `--text-xs` | 12px |
| `textSm` | `--text-sm` | 14px |
| `textBase` | `--text-base` | 16px |
| `textLg` | `--text-lg` | 18px |
| `textXl` | `--text-xl` | 20px |
| `text2xl` | `--text-2xl` | 24px |
| `text3xl` | `--text-3xl` | 30px |

### Spacing Tokens

| Token | CSS Variable | Usage |
|-------|-------------|-------|
| `space1` | `--space-1` | 4px |
| `space2` | `--space-2` | 8px |
| `space3` | `--space-3` | 12px |
| `space4` | `--space-4` | 16px |
| `space6` | `--space-6` | 24px |
| `space8` | `--space-8` | 32px |
| `space12` | `--space-12` | 48px |

### Border Tokens

| Token | CSS Variable | Usage |
|-------|-------------|-------|
| `radiusSm` | `--radius-sm` | Small elements |
| `radiusMd` | `--radius-md` | Buttons, inputs |
| `radiusLg` | `--radius-lg` | Cards |
| `radiusXl` | `--radius-xl` | Modals |
| `radiusFull` | `--radius-full` | Circles |

### Shadow Tokens

| Token | CSS Variable | Usage |
|-------|-------------|-------|
| `shadowSm` | `--shadow-sm` | Subtle elevation |
| `shadow` | `--shadow` | Default elevation |
| `shadowMd` | `--shadow-md` | Cards |
| `shadowLg` | `--shadow-lg` | Dropdowns |
| `shadowXl` | `--shadow-xl` | Modals |

---

## Component Patterns

### Card Component

```tsx
export function PluginCard({ title, children }) {
  return (
    <div className="
      bg-[var(--color-card)] 
      text-[var(--color-card-foreground)]
      rounded-[var(--radius-lg)]
      shadow-[var(--shadow-md)]
      p-[var(--space-4)]
      border border-[var(--color-border)]
    ">
      <h3 className="font-[var(--font-heading)] text-[var(--text-lg)]">
        {title}
      </h3>
      <div className="text-[var(--color-muted-foreground)]">
        {children}
      </div>
    </div>
  );
}
```

### Button Component

```tsx
export function PluginButton({ variant = 'primary', children, ...props }) {
  const variants = {
    primary: 'bg-[var(--color-primary)] text-[var(--color-primary-foreground)]',
    secondary: 'bg-[var(--color-secondary)] text-[var(--color-secondary-foreground)]',
    ghost: 'bg-transparent hover:bg-[var(--color-muted)] text-[var(--color-foreground)]',
    destructive: 'bg-[var(--color-destructive)] text-[var(--color-destructive-foreground)]',
  };
  
  return (
    <button
      className={`
        ${variants[variant]}
        rounded-[var(--radius-md)]
        px-[var(--space-4)]
        py-[var(--space-2)]
        font-[var(--font-medium)]
        transition-colors
        duration-[var(--duration-normal)]
      `}
      {...props}
    >
      {children}
    </button>
  );
}
```

### Form Input

```tsx
export function PluginInput({ label, ...props }) {
  return (
    <div className="space-y-[var(--space-2)]">
      <label className="
        text-[var(--text-sm)]
        font-[var(--font-medium)]
        text-[var(--color-foreground)]
      ">
        {label}
      </label>
      <input
        className="
          w-full
          bg-[var(--color-input)]
          border border-[var(--color-border)]
          rounded-[var(--radius-md)]
          px-[var(--space-3)]
          py-[var(--space-2)]
          text-[var(--color-foreground)]
          focus:ring-2
          focus:ring-[var(--color-ring)]
          focus:outline-none
        "
        {...props}
      />
    </div>
  );
}
```

---

## Using Pre-built Classes

The `@steepl/core` package provides ready-to-use class strings:

```tsx
import { themeClasses } from '@steepl/core/theme';

// Cards
<div className={themeClasses.card}>...</div>
<div className={`${themeClasses.card} ${themeClasses.cardHover}`}>...</div>

// Buttons
<button className={themeClasses.buttonPrimary}>Primary</button>
<button className={themeClasses.buttonSecondary}>Secondary</button>
<button className={themeClasses.buttonGhost}>Ghost</button>

// Text
<p className={themeClasses.textMuted}>Muted text</p>
<h2 className={themeClasses.heading}>Heading</h2>

// Containers
<div className={themeClasses.container}>Page content</div>
<div className={themeClasses.surface}>Elevated surface</div>

// Inputs
<input className={themeClasses.input} />
```

---

## Theme Style Helper

For inline styles:

```tsx
import { themeStyle } from '@steepl/core/theme';

<div style={themeStyle({
  backgroundColor: 'card',
  color: 'cardForeground',
  padding: 'space4',
  borderRadius: 'radiusLg',
  boxShadow: 'shadowMd',
})}>
  Styled with theme tokens
</div>
```

---

## Testing Theme Compatibility

1. **Install multiple themes** and switch between them
2. **Check contrast ratios** - text should remain readable
3. **Verify hover/focus states** work with different color schemes
4. **Test dark mode** if the theme supports it

---

## Migration Checklist

When updating existing components:

- [ ] Replace all hex colors (`#3B82F6`) with `var(--color-*)`
- [ ] Replace Tailwind colors (`bg-blue-500`) with `bg-[var(--color-*)]`
- [ ] Replace hard-coded fonts with `font-[var(--font-*)]`
- [ ] Replace pixel values with spacing tokens where appropriate
- [ ] Replace hard-coded border-radius with `rounded-[var(--radius-*)]`
- [ ] Replace hard-coded shadows with `shadow-[var(--shadow-*)]`
- [ ] Test with at least 2 different themes
