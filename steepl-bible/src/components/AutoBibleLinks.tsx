"use client";

import React, { ReactNode } from 'react';
import { BibleLink } from './BibleLink';

export interface AutoBibleLinksProps {
  children: string | ReactNode;
}

/**
 * AutoBibleLinks - Automatically detects and converts scripture references to clickable links
 * 
 * Detects patterns like:
 * - John 3:16
 * - 1 Corinthians 13:4-7
 * - Matthew 5:1-12
 * - Psalm 23
 */
export function AutoBibleLinks({ children }: AutoBibleLinksProps) {
  // Only process string children
  if (typeof children !== 'string') {
    return <>{children}</>;
  }

  // Regex pattern to match scripture references
  // Matches: BookName Chapter:Verse or BookName Chapter:Verse-Verse
  const scripturePattern = /\b((?:1|2|3)\s*)?([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)\s+(\d+)(?::(\d+)(?:-(\d+))?)?\b/g;

  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match;

  while ((match = scripturePattern.exec(children)) !== null) {
    const fullMatch = match[0];
    const matchIndex = match.index;

    // Add text before the match
    if (matchIndex > lastIndex) {
      parts.push(children.substring(lastIndex, matchIndex));
    }

    // Add the scripture link
    parts.push(
      <BibleLink
        key={`scripture-${matchIndex}`}
        reference={fullMatch}
        displayText={fullMatch}
      />
    );

    lastIndex = matchIndex + fullMatch.length;
  }

  // Add remaining text
  if (lastIndex < children.length) {
    parts.push(children.substring(lastIndex));
  }

  // If no matches found, return original text
  if (parts.length === 0) {
    return <>{children}</>;
  }

  return <>{parts}</>;
}

export default AutoBibleLinks;
