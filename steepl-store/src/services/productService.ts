import { getRepositories } from "@/repositories/factory";
import { Product, ProductVariant, ProductOption } from "@/domain/product";

/**
 * NOTE: Variants are now embedded in the Product model.
 * The repository layer still exists for backwards compatibility,
 * but variants are stored as an array within each product document.
 */

/**
 * Generate all possible variants from product options
 * Example: sizes: [S, M, L], colors: [Red, Blue] => 6 variants
 * Returns variant objects to be embedded in the product
 */
export async function generateVariants(
  productId: string,
  options: ProductOption[],
  basePrice: number,
  baseSku: string
): Promise<ProductVariant[]> {
  if (options.length === 0) {
    return [];
  }

  // Generate all combinations
  const combinations = generateCombinations(options);
  const variants: ProductVariant[] = [];
  const now = new Date().toISOString();

  for (let i = 0; i < combinations.length; i++) {
    const combo = combinations[i];
    const variantName = Object.values(combo).join(' / ');
    const sku = `${baseSku}-${i + 1}`;

    const variant: ProductVariant = {
      id: `${productId}-var-${i + 1}`,
      productId,
      sku,
      name: variantName,
      options: combo,
      price: basePrice,
      inventory: 0,
      requiresShipping: true,
      createdAt: now,
      updatedAt: now,
    };

    variants.push(variant);
  }

  // Variants are now embedded - caller should update product with these variants
  return variants;
}

/**
 * Generate all combinations of options
 */
function generateCombinations(options: ProductOption[]): Record<string, string>[] {
  if (options.length === 0) return [{}];
  if (options.length === 1) {
    return options[0].values.map(value => ({ [options[0].name]: value }));
  }

  const [first, ...rest] = options;
  const restCombinations = generateCombinations(rest);
  const result: Record<string, string>[] = [];

  for (const value of first.values) {
    for (const combo of restCombinations) {
      result.push({ [first.name]: value, ...combo });
    }
  }

  return result;
}

/**
 * Get product with its variants (variants are embedded)
 */
export async function getProductWithVariants(productId: string) {
  const { products } = getRepositories();
  
  const product = await products.getById(productId);
  if (!product) return null;

  return {
    product,
    variants: product.variants || [],
  };
}

/**
 * Get a product by slug with its variants
 * Variants are now embedded in the product
 */
export async function getProductBySlugWithVariants(slug: string) {
  const repos = getRepositories();
  const product = await repos.products.getBySlug(slug);
  
  if (!product) {
    return null;
  }

  return {
    product,
    variants: product.variants || [],
  };
}

/**
 * Update product inventory (aggregates variant inventory)
 */
export async function syncProductInventory(productId: string) {
  const { products } = getRepositories();
  
  const product = await products.getById(productId);
  if (!product) return 0;
  
  const totalInventory = (product.variants || []).reduce((sum, v) => sum + v.inventory, 0);
  
  await products.update(productId, { inventory: totalInventory });
  
  return totalInventory;
}

/**
 * Decrease variant inventory (for order fulfillment)
 * Finds the variant within the product and updates it
 */
export async function decreaseInventory(productId: string, variantId: string, quantity: number) {
  const { products } = getRepositories();
  
  const product = await products.getById(productId);
  if (!product) throw new Error('Product not found');
  
  const variants = product.variants || [];
  const variantIndex = variants.findIndex(v => v.id === variantId);
  
  if (variantIndex === -1) throw new Error('Variant not found');
  
  const variant = variants[variantIndex];
  if (variant.inventory < quantity) {
    throw new Error('Insufficient inventory');
  }
  
  // Update variant inventory
  variants[variantIndex] = {
    ...variant,
    inventory: variant.inventory - quantity,
  };
  
  // Update product with new variants array
  await products.update(productId, { variants });
  await syncProductInventory(productId);
  
  return true;
}

/**
 * Get all public products
 */
export async function getPublicProducts() {
  const { products } = getRepositories();
  return products.getByVisibility('public');
}

/**
 * Get products by category
 */
export async function getProductsByCategory(category: string) {
  const { products } = getRepositories();
  return products.getByCategory(category);
}

/**
 * Get products by tags
 */
export async function getProductsByTags(tags: string[]) {
  const { products } = getRepositories();
  return products.getByTags(tags);
}
