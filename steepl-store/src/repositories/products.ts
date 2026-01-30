import { ProductsRepository } from "@/repositories/interfaces";
import { memoryDb } from "@/repositories/memory/db";
import { Product } from "@/domain/product";

export function createProductsRepository(): ProductsRepository {
  const db = memoryDb();
  
  return {
    async list() {
      return db.products;
    },
    
    async getById(id: string) {
      return db.products.find(x => x.id === id) || null;
    },
    
    async getBySlug(slug: string) {
      return db.products.find(x => x.slug === slug) || null;
    },
    
    async getByCategory(category: string) {
      return db.products.filter(x => x.category === category);
    },
    
    async getByTags(tags: string[]) {
      return db.products.filter(x => 
        x.tags && x.tags.some(tag => tags.includes(tag))
      );
    },
    
    async getByVisibility(visibility: 'public' | 'members' | 'private') {
      return db.products.filter(x => x.visibility === visibility);
    },
    
    async updateInventory(id: string, delta: number) {
      const product = db.products.find(x => x.id === id);
      if (!product) return null;
      
      product.inventory = Math.max(0, product.inventory + delta);
      product.updatedAt = new Date().toISOString();
      
      return product;
    },
    
    async create(item: Product) {
      db.products.push(item);
      return item;
    },
    
    async update(id: string, update: Partial<Product>) {
      const idx = db.products.findIndex(x => x.id === id);
      if (idx === -1) return null;
      
      db.products[idx] = {
        ...db.products[idx],
        ...update,
        updatedAt: new Date().toISOString()
      };
      
      return db.products[idx];
    },
    
    async delete(id: string) {
      const before = db.products.length;
      db.products = db.products.filter(x => x.id !== id) as any;
      return db.products.length < before;
    },
  } as ProductsRepository;
}
