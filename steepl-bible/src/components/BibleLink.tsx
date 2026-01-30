"use client";

import React, { useState } from 'react';
import { useBibleDrawer } from '../contexts/BibleDrawerContext';

export interface BibleLinkProps {
  reference: string;
  displayText?: string;
  bibleId?: string;
  className?: string;
}

/**
 * BibleLink - A clickable link that opens the Bible drawer
 * 
 * This component requires the BibleDrawerProvider to be in the component tree.
 * The host app should wrap this in their own hover card/popover if desired.
 */
export function BibleLink({ 
  reference, 
  displayText, 
  bibleId = 'de4e12af7f28f599-02',
  className 
}: BibleLinkProps) {
  const { openPassage } = useBibleDrawer();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    openPassage(reference, displayText);
  };

  return (
    <a
      href="#"
      onClick={handleClick}
      className={className}
      style={{
        color: 'var(--color-primary)',
        fontWeight: 500,
        cursor: 'pointer',
        textDecoration: 'underline',
        textDecorationStyle: 'dotted',
      }}
    >
      {displayText || reference}
    </a>
  );
}

export default BibleLink;
