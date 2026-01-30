/**
 * Section Styles Utility
 * 
 * Helpers for generating section background and text styles
 */

export interface SectionStyleOptions {
  backgroundScheme?: string;
  customBackground?: string;
  customForeground?: string;
}

export function getSectionStyles(options: SectionStyleOptions) {
  const { backgroundScheme = 'none', customBackground, customForeground } = options;
  
  const schemes: Record<string, { bg?: string; color?: string }> = {
    none: {},
    light: { bg: 'surface.default', color: 'fg.default' },
    dark: { bg: 'surface.inverse', color: 'fg.inverse' },
    primary: { bg: 'primary.500', color: 'white' },
    secondary: { bg: 'secondary.500', color: 'white' },
    subtle: { bg: 'surface.subtle', color: 'fg.default' },
    muted: { bg: 'surface.muted', color: 'fg.default' },
  };
  
  const baseStyles = schemes[backgroundScheme] || {};
  
  return {
    container: {
      bg: customBackground || baseStyles.bg,
      color: customForeground || baseStyles.color,
    },
    text: {
      color: customForeground || baseStyles.color,
    },
  };
}
