"use client";
import React from 'react';
import { BlogPostCard } from '../components/BlogPostCard/BlogPostCard';

export default function BlogListView({ posts }: { posts: any[] }) {
  return (
    <section style={{ padding: '2rem' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Blog</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {posts.map((p) => (
          <BlogPostCard key={p.slug} post={p} />
        ))}
      </div>
    </section>
  );
}

