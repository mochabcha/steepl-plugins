export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt?: string | null;
  body?: string; // MDX
  heroImage?: { url?: string; alt?: string } | null;
  coverImage?: string;
  authorId?: string;
  categories?: string[];
  attachedSermonSlugs?: string[];
  publishedAt?: string | null;
  updatedAt?: string;
}

