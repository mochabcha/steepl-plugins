'use client';

/**
 * FeaturedBlogView - CMS Block Integration Layer
 */

import React from 'react';
import { BlogPostCard } from './BlogPostCard/BlogPostCard';

interface FeaturedBlogViewProps {
  title?: string;
  subtitle?: string;
  autoFetch?: boolean;
  specificPost?: string;
  layout?: 'hero' | 'card' | 'minimal';
  showExcerpt?: boolean;
  showAuthor?: boolean;
  showDate?: boolean;
  showImage?: boolean;
  post?: any;
  posts?: any[];
  sectionWidth?: string;
  sectionPadding?: string;
  backgroundScheme?: string;
  customBackground?: string;
  customForeground?: string;
  anchorId?: string;
  [key: string]: any;
}

export const FeaturedBlogView: React.FC<FeaturedBlogViewProps> = (props) => {
  const { 
    title = 'Featured Post',
    subtitle,
    sectionWidth = 'container',
    sectionPadding = 'md',
    backgroundScheme = 'none',
    customBackground,
    customForeground,
    anchorId,
  } = props;
  
  const paddingMap: Record<string, string> = { none: '0', sm: '1rem', md: '2rem', lg: '4rem', xl: '6rem' };
  const widthMap: Record<string, string> = { 
    full: '100%', 
    container: '1280px', 
    narrow: '768px', 
    wide: '1536px' 
  };
  
  const post = props.post || (props as any)._post || (props.posts && props.posts[0]);

  if (!post) {
    return null;
  }

  const containerStyle: React.CSSProperties = {
    maxWidth: widthMap[sectionWidth] || '1280px',
    margin: '0 auto',
    padding: paddingMap[sectionPadding] || '2rem',
    backgroundColor: customBackground || undefined,
    color: customForeground || undefined,
  };

  return (
    <section id={anchorId} style={containerStyle}>
      {(title || subtitle) && (
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          {title && <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{title}</h2>}
          {subtitle && <p style={{ color: '#64748b', maxWidth: '48rem', margin: '0 auto' }}>{subtitle}</p>}
        </div>
      )}
      <BlogPostCard post={post} />
    </section>
  );
};
