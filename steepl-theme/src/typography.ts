/**
 * Centralized Typography System
 * 
 * This file defines text roles (semantic typography) for the entire site.
 * All text sizing is controlled through CSS variables that can be adjusted
 * globally via the type scale ratio and base size.
 */

import { SystemStyleObject } from "@chakra-ui/react";

export const textStyles = {
  body: {
    fontSize: "md",
    lineHeight: "normal",
    fontFamily: "body",
  } as SystemStyleObject,

  bodySmall: {
    fontSize: "sm",
    lineHeight: "normal",
    fontFamily: "body",
  } as SystemStyleObject,

  bodyLarge: {
    fontSize: "lg",
    lineHeight: "relaxed",
    fontFamily: "body",
  } as SystemStyleObject,

  lead: {
    fontSize: "lg",
    lineHeight: "relaxed",
    fontFamily: "body",
    fontWeight: "normal",
  } as SystemStyleObject,

  blockquote: {
    fontSize: "xl",
    lineHeight: "relaxed",
    fontFamily: "heading",
    fontStyle: "italic",
    fontWeight: "medium",
  } as SystemStyleObject,

  caption: {
    fontSize: "xs",
    lineHeight: "snug",
    fontFamily: "body",
    color: "text.muted",
  } as SystemStyleObject,

  overline: {
    fontSize: "xs",
    lineHeight: "none",
    fontFamily: "body",
    fontWeight: "semibold",
    textTransform: "uppercase",
    letterSpacing: "wider",
  } as SystemStyleObject,

  label: {
    fontSize: "sm",
    lineHeight: "tight",
    fontFamily: "body",
    fontWeight: "medium",
  } as SystemStyleObject,

  helper: {
    fontSize: "xs",
    lineHeight: "snug",
    fontFamily: "body",
    color: "text.muted",
  } as SystemStyleObject,

  button: {
    fontSize: "md",
    lineHeight: "none",
    fontFamily: "body",
    fontWeight: "semibold",
  } as SystemStyleObject,

  buttonSmall: {
    fontSize: "sm",
    lineHeight: "none",
    fontFamily: "body",
    fontWeight: "semibold",
  } as SystemStyleObject,

  buttonLarge: {
    fontSize: "lg",
    lineHeight: "none",
    fontFamily: "body",
    fontWeight: "semibold",
  } as SystemStyleObject,

  code: {
    fontSize: "sm",
    lineHeight: "normal",
    fontFamily: "mono",
  } as SystemStyleObject,

  verse: {
    fontSize: "md",
    lineHeight: "loose",
    fontFamily: "serif",
  } as SystemStyleObject,
} as const;

export const headingStyles = {
  h1: {
    fontSize: "5xl",
    lineHeight: "tight",
    fontFamily: "heading",
    fontWeight: "bold",
  } as SystemStyleObject,

  h2: {
    fontSize: "4xl",
    lineHeight: "tight",
    fontFamily: "heading",
    fontWeight: "bold",
  } as SystemStyleObject,

  h3: {
    fontSize: "3xl",
    lineHeight: "snug",
    fontFamily: "heading",
    fontWeight: "semibold",
  } as SystemStyleObject,

  h4: {
    fontSize: "2xl",
    lineHeight: "snug",
    fontFamily: "heading",
    fontWeight: "semibold",
  } as SystemStyleObject,

  h5: {
    fontSize: "xl",
    lineHeight: "snug",
    fontFamily: "heading",
    fontWeight: "semibold",
  } as SystemStyleObject,

  h6: {
    fontSize: "lg",
    lineHeight: "normal",
    fontFamily: "heading",
    fontWeight: "semibold",
  } as SystemStyleObject,
} as const;

export const displayStyles = {
  displayXL: {
    fontSize: "9xl",
    lineHeight: "none",
    fontFamily: "heading",
    fontWeight: "bold",
  } as SystemStyleObject,

  displayLarge: {
    fontSize: "8xl",
    lineHeight: "none",
    fontFamily: "heading",
    fontWeight: "bold",
  } as SystemStyleObject,

  displayMedium: {
    fontSize: "7xl",
    lineHeight: "tight",
    fontFamily: "heading",
    fontWeight: "bold",
  } as SystemStyleObject,

  displaySmall: {
    fontSize: "6xl",
    lineHeight: "tight",
    fontFamily: "heading",
    fontWeight: "bold",
  } as SystemStyleObject,
} as const;

export const responsiveTextStyles = {
  hero: {
    fontSize: { base: "4xl", md: "6xl", lg: "8xl" },
    lineHeight: "none",
    fontFamily: "heading",
    fontWeight: "bold",
  } as SystemStyleObject,

  pageTitle: {
    fontSize: { base: "3xl", md: "4xl", lg: "5xl" },
    lineHeight: "tight",
    fontFamily: "heading",
    fontWeight: "bold",
  } as SystemStyleObject,

  sectionHeading: {
    fontSize: { base: "2xl", md: "3xl", lg: "4xl" },
    lineHeight: "snug",
    fontFamily: "heading",
    fontWeight: "semibold",
  } as SystemStyleObject,
} as const;

export const TYPE_SCALE_RATIOS = {
  minorSecond: 1.067,
  majorSecond: 1.125,
  minorThird: 1.2,
  majorThird: 1.25,
  perfectFourth: 1.333,
  augmentedFourth: 1.414,
  perfectFifth: 1.5,
  goldenRatio: 1.618,
} as const;

export function generateTypeScale(ratio: number = 1.25, baseSize: number = 1) {
  return {
    '--text-xs': `${(baseSize / Math.pow(ratio, 2)).toFixed(3)}rem`,
    '--text-sm': `${(baseSize / ratio).toFixed(3)}rem`,
    '--text-md': `${baseSize}rem`,
    '--text-lg': `${(baseSize * ratio).toFixed(3)}rem`,
    '--text-xl': `${(baseSize * Math.pow(ratio, 2)).toFixed(3)}rem`,
    '--text-2xl': `${(baseSize * Math.pow(ratio, 3)).toFixed(3)}rem`,
    '--text-3xl': `${(baseSize * Math.pow(ratio, 4)).toFixed(3)}rem`,
    '--text-4xl': `${(baseSize * Math.pow(ratio, 5)).toFixed(3)}rem`,
    '--text-5xl': `${(baseSize * Math.pow(ratio, 6)).toFixed(3)}rem`,
    '--text-6xl': `${(baseSize * Math.pow(ratio, 7)).toFixed(3)}rem`,
    '--text-7xl': `${(baseSize * Math.pow(ratio, 8)).toFixed(3)}rem`,
    '--text-8xl': `${(baseSize * Math.pow(ratio, 9)).toFixed(3)}rem`,
    '--text-9xl': `${(baseSize * Math.pow(ratio, 10)).toFixed(3)}rem`,
  };
}
