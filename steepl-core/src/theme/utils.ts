/**
 * Theme utility functions for plugin components
 */

import { colorTokens, typographyTokens, spacingTokens, borderTokens, shadowTokens } from './tokens';

/**
 * Get a color token value for use in inline styles
 */
export function getColor(token: keyof typeof colorTokens): string {
  return colorTokens[token];
}

/**
 * Get a typography token value
 */
export function getTypography(token: keyof typeof typographyTokens): string {
  return typographyTokens[token];
}

/**
 * Get a spacing token value
 */
export function getSpacing(token: keyof typeof spacingTokens): string {
  return spacingTokens[token];
}

/**
 * Get a border token value
 */
export function getBorder(token: keyof typeof borderTokens): string {
  return borderTokens[token];
}

/**
 * Get a shadow token value
 */
export function getShadow(token: keyof typeof shadowTokens): string {
  return shadowTokens[token];
}

/**
 * Generate Tailwind-compatible class for theme tokens
 * Use this when you need dynamic token access in className
 * 
 * @example
 * <div className={tokenClass('bg', 'primary')} />
 * // Results in: "bg-[var(--color-primary)]"
 */
export function tokenClass(
  prefix: 'bg' | 'text' | 'border' | 'ring' | 'fill' | 'stroke',
  token: keyof typeof colorTokens
): string {
  return `${prefix}-[${colorTokens[token]}]`;
}

/**
 * Theme-aware style object builder
 * 
 * @example
 * <div style={themeStyle({ backgroundColor: 'primary', color: 'foreground' })} />
 */
export function themeStyle(tokens: {
  backgroundColor?: keyof typeof colorTokens;
  color?: keyof typeof colorTokens;
  borderColor?: keyof typeof colorTokens;
  fontSize?: keyof typeof typographyTokens;
  fontFamily?: keyof typeof typographyTokens;
  padding?: keyof typeof spacingTokens;
  margin?: keyof typeof spacingTokens;
  gap?: keyof typeof spacingTokens;
  borderRadius?: keyof typeof borderTokens;
  boxShadow?: keyof typeof shadowTokens;
}): React.CSSProperties {
  const style: React.CSSProperties = {};
  
  if (tokens.backgroundColor) style.backgroundColor = colorTokens[tokens.backgroundColor];
  if (tokens.color) style.color = colorTokens[tokens.color];
  if (tokens.borderColor) style.borderColor = colorTokens[tokens.borderColor];
  if (tokens.fontSize) style.fontSize = typographyTokens[tokens.fontSize];
  if (tokens.fontFamily) style.fontFamily = typographyTokens[tokens.fontFamily];
  if (tokens.padding) style.padding = spacingTokens[tokens.padding];
  if (tokens.margin) style.margin = spacingTokens[tokens.margin];
  if (tokens.gap) style.gap = spacingTokens[tokens.gap];
  if (tokens.borderRadius) style.borderRadius = borderTokens[tokens.borderRadius];
  if (tokens.boxShadow) style.boxShadow = shadowTokens[tokens.boxShadow];
  
  return style;
}

/**
 * Common theme-aware class combinations for plugin components
 */
export const themeClasses = {
  // Cards
  card: 'bg-[var(--color-card)] text-[var(--color-card-foreground)] rounded-[var(--radius-lg)] shadow-[var(--shadow-md)]',
  cardHover: 'hover:shadow-[var(--shadow-lg)] transition-shadow duration-[var(--duration-normal)]',
  
  // Buttons
  buttonPrimary: 'bg-[var(--color-primary)] text-[var(--color-primary-foreground)] rounded-[var(--radius-md)]',
  buttonSecondary: 'bg-[var(--color-secondary)] text-[var(--color-secondary-foreground)] rounded-[var(--radius-md)]',
  buttonGhost: 'bg-transparent hover:bg-[var(--color-muted)] text-[var(--color-foreground)] rounded-[var(--radius-md)]',
  
  // Text
  textMuted: 'text-[var(--color-muted-foreground)]',
  textPrimary: 'text-[var(--color-primary)]',
  
  // Headings
  heading: 'font-[var(--font-heading)] text-[var(--color-foreground)]',
  
  // Input
  input: 'bg-[var(--color-input)] border-[var(--color-border)] rounded-[var(--radius-md)] focus:ring-[var(--color-ring)]',
  
  // Containers
  container: 'bg-[var(--color-background)] text-[var(--color-foreground)]',
  surface: 'bg-[var(--color-card)] border border-[var(--color-border)]',
} as const;
