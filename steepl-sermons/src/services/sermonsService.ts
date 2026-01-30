import { getRepositories } from "@/repositories/factory";

export async function getLatestSermon() {
  const { sermons } = getRepositories();
  return sermons.latest();
}

export async function getSermonWithRelated(slug: string) {
  const { sermons, blog } = getRepositories();
  const s = await sermons.getBySlug(slug);
  if (!s) return null;
  const relatedPosts = s.attachedBlogSlugs ? await Promise.all(s.attachedBlogSlugs.map(sl => blog.getBySlug(sl))) : [];
  return { sermon: s, relatedPosts: relatedPosts.filter(Boolean) };
}

