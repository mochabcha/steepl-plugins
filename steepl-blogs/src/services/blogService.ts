import { createBlogRepository } from '../repositories/blog';

const blogRepo = createBlogRepository();

export async function listBlog() {
  return blogRepo.latest(20);
}

export async function getBlogBySlug(slug: string) {
  return blogRepo.getBySlug(slug);
}

export async function listByCategory(slug: string) {
  return blogRepo.byCategory(slug);
}

