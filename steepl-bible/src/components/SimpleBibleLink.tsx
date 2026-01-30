"use client";

import React from 'react';
import { useBibleDrawer } from '../contexts/BibleDrawerContext';

export interface SimpleBibleLinkProps {
  reference: string;
  children?: React.ReactNode;
  displayText?: string;
  className?: string;
}

/**
 * SimpleBibleLink - Simple link that opens Bible passages in drawer
 */
export function SimpleBibleLink({ reference, children, className }: SimpleBibleLinkProps) {
  const { openPassage } = useBibleDrawer();
  
  return (
    <a 
      href="#"
      onClick={(e) => { e.preventDefault(); openPassage(reference); }}
      className={className}
      style={{
        color: 'var(--color-primary)',
        textDecoration: 'underline',
        cursor: 'pointer',
      }}
    >
      {children || reference}
    </a>
  );
}

export default SimpleBibleLink;
