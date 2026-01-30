/**
 * BlogPostTemplate - Page Template
 * 
 * Blog post layout with hero, article content, and optional sidebar.
 */

'use client';

import React, { type ReactNode } from 'react';

export interface BlogPostTemplateProps {
  header?: ReactNode;
  hero?: ReactNode;
  children: ReactNode;
  sidebar?: ReactNode;
  footer?: ReactNode;
  bg?: string;
}

export function BlogPostTemplate({
  header,
  hero,
  children,
  sidebar,
  footer,
  bg = '#ffffff',
}: BlogPostTemplateProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: bg }}>
      {header && <header style={{ width: '100%' }}>{header}</header>}
      {hero && <section style={{ width: '100%' }}>{hero}</section>}
      <main style={{ flex: 1, width: '100%', maxWidth: '1536px', margin: '0 auto', padding: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: sidebar ? '1fr 300px' : '1fr', gap: '2rem' }}>
          <article style={{ maxWidth: '48rem' }}>{children}</article>
          {sidebar && (
            <aside style={{ position: 'sticky', top: '1rem', alignSelf: 'start' }}>
              {sidebar}
            </aside>
          )}
        </div>
      </main>
      {footer && <footer style={{ width: '100%' }}>{footer}</footer>}
    </div>
  );
}
