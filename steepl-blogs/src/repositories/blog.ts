import type { BlogPost } from '../domain/blog';

export interface BlogRepository {
  list(): Promise<BlogPost[]>;
  getById(id: string): Promise<BlogPost | null>;
  getBySlug(slug: string): Promise<BlogPost | null>;
  latest(limit?: number): Promise<BlogPost[]>;
  byCategory(category: string): Promise<BlogPost[]>;
  byAuthor(authorId: string): Promise<BlogPost[]>;
  create(item: BlogPost): Promise<BlogPost>;
  update(id: string, update: Partial<BlogPost>): Promise<BlogPost | null>;
  delete(id: string): Promise<boolean>;
}

// In-memory storage for demo/testing
let blogStore: BlogPost[] = [];

export function createBlogRepository(): BlogRepository {
  return {
    async list() { return blogStore; },
    async getById(id: string) { return blogStore.find((x: BlogPost) => x.id === id) || null; },
    async getBySlug(slug: string) { return blogStore.find((x: BlogPost) => x.slug === slug) || null; },
    async latest(limit = 6) {
      return [...blogStore]
        .sort((a: BlogPost, b: BlogPost) => new Date(b.publishedAt || '').getTime() - new Date(a.publishedAt || '').getTime())
        .slice(0, limit);
    },
    async byCategory(category: string) { return blogStore.filter((x: BlogPost) => x.categories?.includes(category)); },
    async byAuthor(authorId: string) { return blogStore.filter((x: BlogPost) => x.authorId === authorId); },
    async create(item: BlogPost) { blogStore.push(item); return item; },
    async update(id: string, update: Partial<BlogPost>) {
      const idx = blogStore.findIndex((x: BlogPost) => x.id === id);
      if (idx === -1) return null;
      blogStore[idx] = { ...blogStore[idx], ...update, updatedAt: new Date().toISOString() };
      return blogStore[idx];
    },
    async delete(id: string) {
      const before = blogStore.length;
      blogStore = blogStore.filter((x: BlogPost) => x.id !== id);
      return blogStore.length < before;
    },
  };
}

