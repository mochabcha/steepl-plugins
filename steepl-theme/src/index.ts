"use client";
import { createSystem, defaultConfig, defineRecipe } from "@chakra-ui/react";
import { textStyles, headingStyles, displayStyles, responsiveTextStyles } from "./typography";

export { textStyles, headingStyles, displayStyles, responsiveTextStyles } from "./typography";
export { generateTypeScale, TYPE_SCALE_RATIOS } from "./typography";

export const system = createSystem(defaultConfig, {
  theme: {
    tokens: {
      colors: {
        surface: {
          bg: { value: "var(--surface-bg)" },
          subtle: { value: "var(--surface-subtle)" },
        },
        text: {
          default: { value: "var(--text-color)" },
          muted: { value: "var(--muted-color)" },
          link: { value: "var(--brand-500)" },
        },
        focus: {
          ring: { value: "var(--focus-ring)" },
        },
        brand: {
          50: { value: "var(--brand-50)" },
          100: { value: "var(--brand-100)" },
          200: { value: "var(--brand-200)" },
          300: { value: "var(--brand-300)" },
          400: { value: "var(--brand-400)" },
          500: { value: "var(--brand-500)" },
          600: { value: "var(--brand-600)" },
          700: { value: "var(--brand-700)" },
          800: { value: "var(--brand-800)" },
          900: { value: "var(--brand-900)" },
        },
      },
      fonts: {
        heading: { value: "var(--font-heading)" },
        body: { value: "var(--font-body)" },
      },
      fontSizes: {
        xs: { value: "var(--text-xs, 0.64rem)" },
        sm: { value: "var(--text-sm, 0.8rem)" },
        md: { value: "var(--text-md, 1rem)" },
        lg: { value: "var(--text-lg, 1.25rem)" },
        xl: { value: "var(--text-xl, 1.563rem)" },
        "2xl": { value: "var(--text-2xl, 1.953rem)" },
        "3xl": { value: "var(--text-3xl, 2.441rem)" },
        "4xl": { value: "var(--text-4xl, 3.052rem)" },
        "5xl": { value: "var(--text-5xl, 3.815rem)" },
        "6xl": { value: "var(--text-6xl, 4.768rem)" },
        "7xl": { value: "var(--text-7xl, 5.96rem)" },
        "8xl": { value: "var(--text-8xl, 7.451rem)" },
        "9xl": { value: "var(--text-9xl, 9.313rem)" },
      },
      lineHeights: {
        none: { value: "1" },
        tight: { value: "1.25" },
        snug: { value: "1.375" },
        normal: { value: "1.5" },
        relaxed: { value: "1.625" },
        loose: { value: "2" },
      },
      spacing: {
        xs: { value: "0.25rem" },
        sm: { value: "0.5rem" },
        md: { value: "1rem" },
        lg: { value: "1.5rem" },
        xl: { value: "2rem" },
        "2xl": { value: "3rem" },
        "3xl": { value: "4rem" },
      },
      shadows: {
        xs: { value: "0 1px 2px 0 rgba(0, 0, 0, 0.05)" },
        sm: { value: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)" },
        md: { value: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)" },
        lg: { value: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" },
        xl: { value: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" },
        "2xl": { value: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" },
      },
    },
    semanticTokens: {
      colors: {
        "bg.canvas": { value: "var(--surface-bg)" },
        "bg.panel": { value: "var(--surface-subtle)" },
        "bg.surface": { value: "var(--surface-subtle)" },
        "bg": { value: "var(--surface-bg)" },
        "fg.default": { value: "var(--text-color)" },
        "fg.muted": { value: "var(--muted-color)" },
        "fg.subtle": { value: "var(--muted-color)" },
        "text.default": { value: "var(--text-color)" },
        "text.muted": { value: "var(--muted-color)" },
        "border.default": { value: "var(--border-color)" },
        "border.muted": { value: "var(--border-color)" },
        "surface.subtle": { value: "var(--surface-subtle)" },
        "focus.ring": { value: "var(--focus-ring)" },
        "gradient.blue-purple.from": { value: "#2DAEFF" },
        "gradient.blue-purple.to": { value: "#5853A3" },
        "gradient.pink-purple.from": { value: "#EA526F" },
        "gradient.pink-purple.to": { value: "#5853A3" },
        "link.default": { value: "var(--brand-500)" },
        "link.hover": { value: "var(--brand-600)" },
      },
    },
    textStyles: {
      body: textStyles.body,
      bodySmall: textStyles.bodySmall,
      bodyLarge: textStyles.bodyLarge,
      lead: textStyles.lead,
      blockquote: textStyles.blockquote,
      caption: textStyles.caption,
      overline: textStyles.overline,
      label: textStyles.label,
      helper: textStyles.helper,
      code: textStyles.code,
      verse: textStyles.verse,
      button: textStyles.button,
      buttonSmall: textStyles.buttonSmall,
      buttonLarge: textStyles.buttonLarge,
      h1: headingStyles.h1,
      h2: headingStyles.h2,
      h3: headingStyles.h3,
      h4: headingStyles.h4,
      h5: headingStyles.h5,
      h6: headingStyles.h6,
      displayXL: displayStyles.displayXL,
      displayLarge: displayStyles.displayLarge,
      displayMedium: displayStyles.displayMedium,
      displaySmall: displayStyles.displaySmall,
      hero: responsiveTextStyles.hero,
      pageTitle: responsiveTextStyles.pageTitle,
      sectionHeading: responsiveTextStyles.sectionHeading,
    },
    recipes: {
      button: defineRecipe({
        base: { 
          fontWeight: 600, 
          borderRadius: '12px',
          transition: 'all 0.2s ease',
        },
        variants: {
          variant: {
            solid: { 
              bg: 'brand.600', 
              color: 'white', 
              _hover: { bg: 'brand.500', transform: 'translateY(-1px)', boxShadow: 'md' },
            },
            outline: { 
              borderWidth: '1px', 
              borderColor: 'border.default', 
              color: 'fg.default',
              bg: 'bg.panel',
            },
            ghost: { 
              color: 'fg.default', 
              _hover: { bg: 'bg.hover' },
            },
          },
          size: {
            sm: { px: 3, py: 2, fontSize: 'sm' },
            md: { px: 4, py: 2.5, fontSize: 'md' },
            lg: { px: 5, py: 3, fontSize: 'lg' },
          },
        },
        defaultVariants: { variant: 'solid', size: 'md' },
      }),
      card: defineRecipe({
        base: { 
          borderRadius: '16px', 
          bg: 'surface.subtle', 
          transition: 'transform .2s ease, box-shadow .2s ease',
          borderWidth: '0',
        },
        variants: {
          variant: {
            elevated: { boxShadow: 'md', _hover: { transform: 'translateY(-2px)', boxShadow: 'lg' } },
            outline: { bg: 'transparent', borderWidth: '1px', borderColor: 'border.default', boxShadow: 'none' },
            subtle: { bg: 'surface.subtle', boxShadow: 'none', borderWidth: '0' },
          },
        },
        defaultVariants: { variant: 'subtle' },
      }),
    },
  },
});

export const steeplTheme = {
  manifest: {
    id: 'steepl-default',
    name: 'Steepl Default',
    version: '0.1.0',
    description: 'Default Steepl theme with CSS variable integration',
  },
  system,
  textStyles,
  headingStyles,
  displayStyles,
  responsiveTextStyles,
};

export default steeplTheme;
