export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
}

export function autoGenerateSlug(data: any, sourceField: string = 'name'): void {
  if (!data.slug && data[sourceField]) {
    data.slug = slugify(data[sourceField]);
  }
}
