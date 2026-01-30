export interface ProductVariant {
  id: string;
  productId: string;
  slug?: string; // e.g., "t-shirt-small-blue"
  sku: string;
  name: string; // e.g., "Large / Blue"
  options: Record<string, string>; // e.g., { size: "Large", color: "Blue" }
  price: number; // in cents
  compareAtPrice?: number; // in cents
  inventory: number;
  images?: string[]; // media IDs
  weight?: number; // in grams
  requiresShipping: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductOption {
  name: string; // e.g., "Size", "Color"
  values: string[]; // e.g., ["Small", "Medium", "Large"]
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  description: string;
  images?: string[];
  price: number; // in cents
  compareAtPrice?: number; // in cents
  options?: ProductOption[];
  variants?: ProductVariant[]; // Embedded variants
  inventory: number;
  requiresShipping: boolean;
  digitalDownload: boolean;
  downloadUrl?: string;
  category?: string;
  tags?: string[];
  visibility: 'public' | 'members' | 'private';
  linkedEventId?: string;
  linkedMinistryId?: string;
  // SEO
  metaTitle?: string;
  metaDescription?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  variantId: string;
  productId: string;
  quantity: number;
  // Cached for display
  productTitle: string;
  variantName: string;
  price: number;
  image?: string;
}
