/**
 * Steepl Theme Token System
 * 
 * All plugin components MUST use these CSS custom properties for styling.
 * This ensures compatibility with any theme installed in Steepl.
 * 
 * Usage in components:
 * - className="bg-[var(--color-primary)]"
 * - style={{ color: 'var(--color-text)' }}
 * - Use the token utility functions for type-safe access
 */

// Color Tokens - Use these for all color styling
export const colorTokens = {
  // Brand colors
  primary: 'var(--color-primary)',
  primaryForeground: 'var(--color-primary-foreground)',
  secondary: 'var(--color-secondary)',
  secondaryForeground: 'var(--color-secondary-foreground)',
  accent: 'var(--color-accent)',
  accentForeground: 'var(--color-accent-foreground)',
  
  // Semantic colors
  background: 'var(--color-background)',
  foreground: 'var(--color-foreground)',
  muted: 'var(--color-muted)',
  mutedForeground: 'var(--color-muted-foreground)',
  
  // Surface colors
  card: 'var(--color-card)',
  cardForeground: 'var(--color-card-foreground)',
  popover: 'var(--color-popover)',
  popoverForeground: 'var(--color-popover-foreground)',
  
  // State colors
  destructive: 'var(--color-destructive)',
  destructiveForeground: 'var(--color-destructive-foreground)',
  success: 'var(--color-success)',
  successForeground: 'var(--color-success-foreground)',
  warning: 'var(--color-warning)',
  warningForeground: 'var(--color-warning-foreground)',
  info: 'var(--color-info)',
  infoForeground: 'var(--color-info-foreground)',
  
  // UI colors
  border: 'var(--color-border)',
  input: 'var(--color-input)',
  ring: 'var(--color-ring)',
} as const;

// Typography Tokens
export const typographyTokens = {
  // Font families
  fontSans: 'var(--font-sans)',
  fontSerif: 'var(--font-serif)',
  fontMono: 'var(--font-mono)',
  fontHeading: 'var(--font-heading)',
  fontBody: 'var(--font-body)',
  
  // Font sizes
  textXs: 'var(--text-xs)',
  textSm: 'var(--text-sm)',
  textBase: 'var(--text-base)',
  textLg: 'var(--text-lg)',
  textXl: 'var(--text-xl)',
  text2xl: 'var(--text-2xl)',
  text3xl: 'var(--text-3xl)',
  text4xl: 'var(--text-4xl)',
  text5xl: 'var(--text-5xl)',
  
  // Line heights
  leadingTight: 'var(--leading-tight)',
  leadingNormal: 'var(--leading-normal)',
  leadingRelaxed: 'var(--leading-relaxed)',
  
  // Font weights
  fontNormal: 'var(--font-normal)',
  fontMedium: 'var(--font-medium)',
  fontSemibold: 'var(--font-semibold)',
  fontBold: 'var(--font-bold)',
} as const;

// Spacing Tokens
export const spacingTokens = {
  space0: 'var(--space-0)',
  space1: 'var(--space-1)',
  space2: 'var(--space-2)',
  space3: 'var(--space-3)',
  space4: 'var(--space-4)',
  space5: 'var(--space-5)',
  space6: 'var(--space-6)',
  space8: 'var(--space-8)',
  space10: 'var(--space-10)',
  space12: 'var(--space-12)',
  space16: 'var(--space-16)',
  space20: 'var(--space-20)',
  space24: 'var(--space-24)',
} as const;

// Border Tokens
export const borderTokens = {
  radiusNone: 'var(--radius-none)',
  radiusSm: 'var(--radius-sm)',
  radiusMd: 'var(--radius-md)',
  radiusLg: 'var(--radius-lg)',
  radiusXl: 'var(--radius-xl)',
  radius2xl: 'var(--radius-2xl)',
  radiusFull: 'var(--radius-full)',
  
  borderWidth: 'var(--border-width)',
  borderWidthThick: 'var(--border-width-thick)',
} as const;

// Shadow Tokens
export const shadowTokens = {
  shadowSm: 'var(--shadow-sm)',
  shadow: 'var(--shadow)',
  shadowMd: 'var(--shadow-md)',
  shadowLg: 'var(--shadow-lg)',
  shadowXl: 'var(--shadow-xl)',
  shadow2xl: 'var(--shadow-2xl)',
  shadowInner: 'var(--shadow-inner)',
} as const;

// Animation Tokens
export const animationTokens = {
  durationFast: 'var(--duration-fast)',
  durationNormal: 'var(--duration-normal)',
  durationSlow: 'var(--duration-slow)',
  easingDefault: 'var(--easing-default)',
  easingIn: 'var(--easing-in)',
  easingOut: 'var(--easing-out)',
  easingInOut: 'var(--easing-in-out)',
} as const;

// Combined tokens export
export const themeTokens = {
  colors: colorTokens,
  typography: typographyTokens,
  spacing: spacingTokens,
  borders: borderTokens,
  shadows: shadowTokens,
  animations: animationTokens,
} as const;

// Type exports
export type ColorToken = keyof typeof colorTokens;
export type TypographyToken = keyof typeof typographyTokens;
export type SpacingToken = keyof typeof spacingTokens;
export type BorderToken = keyof typeof borderTokens;
export type ShadowToken = keyof typeof shadowTokens;
export type AnimationToken = keyof typeof animationTokens;
