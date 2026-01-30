/**
 * BlogPostCard Component
 * 
 * Self-contained blog post card for the blogs plugin.
 */

'use client';

import React from 'react';

export interface BlogPostCardProps {
  post: {
    id: string;
    slug: string;
    title: string;
    excerpt?: string | null;
    publishedAt?: string | null;
    heroImage?: { url?: string; alt?: string } | null;
  };
}

/**
 * BlogPostCard - Blog post display card
 * 
 * @example
 * ```tsx
 * <BlogPostCard post={blogPost} />
 * ```
 */
export function BlogPostCard({ post }: BlogPostCardProps) {
  const formattedDate = post.publishedAt 
    ? new Date(post.publishedAt).toLocaleDateString('en-US', { 
        year: 'numeric', month: 'long', day: 'numeric' 
      })
    : null;

  return (
    <a href={`/blog/${post.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <article style={{ border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden' }}>
        {post.heroImage?.url && (
          <img 
            src={post.heroImage.url} 
            alt={post.heroImage.alt || post.title}
            style={{ width: '100%', height: '200px', objectFit: 'cover' }}
          />
        )}
        <div style={{ padding: '1rem' }}>
          <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.25rem' }}>{post.title}</h3>
          {post.excerpt && (
            <p style={{ margin: '0 0 0.5rem', color: '#64748b', fontSize: '0.875rem' }}>
              {post.excerpt}
            </p>
          )}
          {formattedDate && (
            <time style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{formattedDate}</time>
          )}
        </div>
      </article>
    </a>
  );
}

// Default export for backward compatibility
export default BlogPostCard;
