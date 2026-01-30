import type { CollectionConfig } from 'payload';
import { autoGenerateSlug, slugify } from '../utils/slugify';

/**
 * Generate variants from product options
 */
function generateVariantsFromOptions(options: any[], basePrice: number, productSlug: string, productId: string) {
  if (!options || options.length === 0) {
    return [];
  }

  // Generate all combinations
  const combinations = generateCombinations(options);
  const variants: any[] = [];
  const now = new Date().toISOString();

  for (let i = 0; i < combinations.length; i++) {
    const combo = combinations[i];
    const variantName = Object.values(combo).join(' / ');
    // Generate slug from product slug + variant name
    const variantSlug = `${productSlug}-${slugify(variantName)}`;
    const sku = variantSlug;

    variants.push({
      id: `${productId}-var-${i + 1}`,
      name: variantName,
      slug: variantSlug,
      sku,
      options: combo,
      price: basePrice,
      compareAtPrice: undefined,
      inventory: 0,
      images: [],
    });
  }

  return variants;
}

function generateCombinations(options: any[]): Record<string, string>[] {
  if (options.length === 0) return [{}];
  if (options.length === 1) {
    return options[0].values.map((v: any) => ({ [options[0].name]: v.value }));
  }

  const [first, ...rest] = options;
  const restCombinations = generateCombinations(rest);
  const result: Record<string, string>[] = [];

  for (const val of first.values) {
    for (const combo of restCombinations) {
      result.push({ [first.name]: val.value, ...combo });
    }
  }

  return result;
}

const Products: CollectionConfig = {
  slug: 'products',
  labels: { singular: 'Product', plural: 'Products' },
  hooks: {
    beforeChange: [
      async ({ data, operation, req, originalDoc }) => {
        // Auto-generate slug from title if not provided
        autoGenerateSlug(data);
        
        // Auto-generate/update variants if options are provided
        if (data.options && data.options.length > 0) {
          const productId = data.id || originalDoc?.id || `prod-${Date.now()}`;
          const productSlug = data.slug || productId;
          const basePrice = data.price || 0;
          
          const optionsChanged = JSON.stringify(originalDoc?.options) !== JSON.stringify(data.options);
          const shouldRegenerate = 
            operation === 'create' || 
            !data.variants || 
            data.variants.length === 0 ||
            optionsChanged;
          
          if (shouldRegenerate) {
            // Build a map of existing variant data by option values
            const existingVariantData = new Map();
            if (data.variants && data.variants.length > 0) {
              data.variants.forEach((v: any) => {
                // Create a normalized key from option values (not names)
                const optionValues = Object.values(v.options || {}).sort().join('|');
                existingVariantData.set(optionValues, {
                  inventory: v.inventory,
                  price: v.price,
                  compareAtPrice: v.compareAtPrice,
                  images: v.images,
                });
              });
            }
            
            // Generate new variants with updated option names/values
            const newVariants = generateVariantsFromOptions(
              data.options,
              basePrice,
              productSlug,
              productId
            );
            
            // Restore data for variants with matching option values
            newVariants.forEach((variant: any) => {
              const optionValues = Object.values(variant.options || {}).sort().join('|');
              const existing = existingVariantData.get(optionValues);
              if (existing) {
                // Preserve inventory, pricing, and images
                variant.inventory = existing.inventory;
                variant.price = existing.price || variant.price;
                variant.compareAtPrice = existing.compareAtPrice;
                variant.images = existing.images || [];
              }
            });
            
            data.variants = newVariants;
          } else if (data.variants && data.variants.length > 0) {
            // Even if not regenerating, update slugs if product slug changed
            if (originalDoc?.slug && data.slug !== originalDoc.slug) {
              data.variants = data.variants.map((v: any) => {
                const variantName = v.name || Object.values(v.options || {}).join(' / ');
                const newSlug = `${productSlug}-${slugify(variantName)}`;
                return {
                  ...v,
                  slug: newSlug,
                  sku: newSlug,
                };
              });
            }
          }
        }
        
        // Sync total inventory from variants
        if (data.variants && data.variants.length > 0) {
          data.inventory = data.variants.reduce((sum: number, v: any) => sum + (v.inventory || 0), 0);
        }
        
        return data;
      },
    ],
  },
  access: {
    read: () => true,
    create: ({ req }) => {
      const roles: string[] = Array.isArray(req.user?.roles) ? req.user.roles : [];
      return roles.some((role) => ['admin', 'editor'].includes(role));
    },
    update: ({ req }) => {
      const roles: string[] = Array.isArray(req.user?.roles) ? req.user.roles : [];
      return roles.some((role) => ['admin', 'editor'].includes(role));
    },
    delete: ({ req }) => {
      const roles: string[] = Array.isArray(req.user?.roles) ? req.user.roles : [];
      return roles.some((role) => ['admin'].includes(role));
    },
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'price', 'inventory', 'visibility', 'updatedAt'],
    description: '📤 Use the JSON Upload tool in the admin panel to bulk import products.',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      admin: {
        description: '🔗 Auto-generated from title. Leave blank to auto-generate.',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
    },
    {
      name: 'images',
      type: 'array',
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
      admin: {
        description: 'Product image gallery',
      },
    },
    {
      name: 'price',
      type: 'number',
      required: true,
      min: 0,
      admin: {
        description: 'Price in cents (e.g., 1999 = $19.99)',
      },
    },
    {
      name: 'compareAtPrice',
      type: 'number',
      min: 0,
      admin: {
        description: 'Original price for sale display (in cents)',
      },
    },
    {
      name: 'options',
      type: 'array',
      admin: {
        description: '⚡ Add options here (e.g., Size, Color) and variants will be auto-generated when you save!',
      },
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },
        {
          name: 'values',
          type: 'array',
          required: true,
          fields: [
            {
              name: 'value',
              type: 'text',
              required: true,
            },
          ],
        },
      ],
    },
    {
      name: 'variants',
      type: 'array',
      admin: {
        description: '✨ Auto-generated from options above. You can edit prices and inventory for each variant here.',
      },
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
          admin: {
            description: 'Variant name (e.g., "Small / Blue")',
          },
        },
        {
          name: 'slug',
          type: 'text',
          admin: {
            description: 'Auto-generated: product-slug-variant-name',
          },
        },
        {
          name: 'sku',
          type: 'text',
          required: true,
          admin: {
            description: 'Stock Keeping Unit (auto-generated from slug)',
          },
        },
        {
          name: 'options',
          type: 'json',
          required: true,
          admin: {
            description: 'Selected options for this variant (e.g., {"Size": "Small", "Color": "Blue"})',
          },
        },
        {
          name: 'price',
          type: 'number',
          required: true,
          admin: {
            description: 'Price in cents (e.g., 2999 = $29.99)',
          },
        },
        {
          name: 'compareAtPrice',
          type: 'number',
          admin: {
            description: 'Original price for sale items (in cents)',
          },
        },
        {
          name: 'inventory',
          type: 'number',
          required: true,
          defaultValue: 0,
          admin: {
            description: 'Available inventory for this variant',
          },
        },
        {
          name: 'images',
          type: 'array',
          fields: [
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
            },
          ],
          admin: {
            description: 'Variant-specific images (optional)',
          },
        },
      ],
    },
    {
      name: 'inventory',
      type: 'number',
      required: true,
      defaultValue: 0,
      min: 0,
      admin: {
        description: 'Total inventory across all variants',
      },
    },
    {
      name: 'requiresShipping',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'digitalDownload',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'downloadUrl',
      type: 'text',
      admin: {
        condition: (data) => data.digitalDownload === true,
        description: 'URL or file path for digital download',
      },
    },
    {
      name: 'category',
      type: 'text',
    },
    {
      name: 'tags',
      type: 'array',
      fields: [
        {
          name: 'tag',
          type: 'text',
        },
      ],
    },
    {
      name: 'visibility',
      type: 'select',
      options: ['public', 'members', 'private'],
      defaultValue: 'public',
      required: true,
    },
    {
      name: 'linkedEventId',
      type: 'relationship',
      relationTo: 'events',
      admin: {
        description: 'Link this product to an event for registration',
      },
    },
    {
      name: 'linkedMinistryId',
      type: 'relationship',
      relationTo: 'ministries',
      admin: {
        description: 'Link this product to a ministry',
      },
    },
    {
      name: 'metaTitle',
      type: 'text',
      admin: {
        description: 'SEO meta title',
      },
    },
    {
      name: 'metaDescription',
      type: 'textarea',
      admin: {
        description: 'SEO meta description',
      },
    },
  ],
};

export default Products;
