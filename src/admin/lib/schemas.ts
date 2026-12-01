import { z } from 'zod';

/**
 * Strips script tags, iframes, inline event handlers, and javascript: URIs
 * so rich-text policy/description fields are safe before saving or rendering.
 */
export function sanitizeRichText(html: string): string {
  return String(html || '')
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<(iframe|object|embed|form|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/javascript\s*:/gi, '')
    .trim();
}

export const strongPasswordSchema = z
  .string()
  .min(10, 'Password must be at least 10 characters')
  .regex(/[A-Z]/, 'Password must include an uppercase letter')
  .regex(/[a-z]/, 'Password must include a lowercase letter')
  .regex(/[0-9]/, 'Password must include a number');

export const usernameSchema = z
  .string()
  .trim()
  .min(3, 'Username must be at least 3 characters')
  .max(32, 'Username must be 32 characters or fewer')
  .regex(
    /^[a-zA-Z0-9_.-]+$/,
    'Username may contain only letters, numbers, dots, hyphens, and underscores'
  );

export const loginSchema = z.object({
  username: usernameSchema,
  password: z.string().min(1, 'Password is required')
});

export const staffCreateSchema = z.object({
  username: usernameSchema,
  fullName: z.string().trim().min(2, 'Full name is required').max(80),
  role: z.enum(['owner', 'manager', 'content_editor', 'order_handler']),
  tempPassword: strongPasswordSchema,
  preferredLang: z.enum(['bn', 'en']).default('bn')
});

export const productSchema = z.object({
  id: z.string().trim().min(2).max(40).optional(),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase letters, numbers, and hyphens'),
  nameEn: z.string().trim().min(2, 'English name is required').max(140),
  nameBn: z.string().trim().min(2, 'Bangla name is required').max(140),
  shortDescEn: z.string().trim().max(320).default(''),
  shortDescBn: z.string().trim().max(320).default(''),
  longDescEn: z.string().transform(sanitizeRichText).default(''),
  longDescBn: z.string().transform(sanitizeRichText).default(''),
  categorySlug: z.string().trim().min(2),
  subcategorySlug: z.string().trim().min(2),
  craftRegionSlug: z.string().trim().min(2),
  craftEn: z.string().trim().default(''),
  craftBn: z.string().trim().default(''),
  techniqueEn: z.string().trim().default(''),
  techniqueBn: z.string().trim().default(''),
  hoursToMake: z.coerce.number().int().min(1).max(500).default(12),
  badges: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  fabricCareEn: z.string().trim().default(''),
  fabricCareBn: z.string().trim().default(''),
  sizeInfoEn: z.string().trim().default(''),
  sizeInfoBn: z.string().trim().default(''),
  price: z.coerce.number().int().min(1, 'Price must be positive'),
  compareAtPrice: z.coerce.number().int().min(0).nullable().optional(),
  costPrice: z.coerce.number().int().min(0).nullable().optional(),
  sku: z.string().trim().max(64).optional(),
  stockQuantity: z.coerce.number().int().min(0).default(10),
  lowStockThreshold: z.coerce.number().int().min(0).default(3),
  weightGrams: z.coerce.number().int().min(10).default(350),
  isFeatured: z.boolean().default(false),
  isTopPick: z.boolean().default(false),
  limitedDropTotal: z.coerce.number().int().min(1).nullable().optional(),
  seoTitleEn: z.string().trim().max(120).default(''),
  seoTitleBn: z.string().trim().max(120).default(''),
  seoDescEn: z.string().trim().max(260).default(''),
  seoDescBn: z.string().trim().max(260).default(''),
  status: z.enum(['draft', 'published', 'scheduled', 'archived']).default('draft'),
  scheduledAt: z.string().nullable().optional()
});

export const productCsvRowSchema = z.object({
  sku: z.string().trim().min(2, 'SKU required'),
  name_en: z.string().trim().min(2, 'name_en required'),
  name_bn: z.string().trim().min(2, 'name_bn required'),
  category_slug: z.string().trim().min(2, 'category_slug required'),
  subcategory_slug: z.string().trim().min(2, 'subcategory_slug required'),
  craft_region_slug: z.string().trim().min(2, 'craft_region_slug required'),
  price: z.coerce.number().int().min(1, 'price must be > 0'),
  stock_quantity: z.coerce.number().int().min(0, 'stock_quantity must be >= 0'),
  status: z.enum(['draft', 'published', 'archived']).default('draft')
});

export const storefrontOrderSchema = z.object({
  customerName: z.string().trim().min(2, 'Customer name is required').max(100),
  customerPhone: z
    .string()
    .trim()
    .min(8, 'Valid phone number is required')
    .max(24),
  customerEmail: z.string().email().optional().or(z.literal('')),
  district: z.string().trim().min(2, 'District is required'),
  address: z.string().trim().min(5, 'Full delivery address is required').max(400),
  customerNote: z.string().trim().max(400).default(''),
  paymentMethod: z.enum(['cod', 'bkash', 'nagad', 'card']).default('cod'),
  utmSource: z.string().trim().max(80).optional(),
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        productNameEn: z.string().min(1),
        productNameBn: z.string().min(1),
        imageUrl: z.string().optional(),
        variantLabel: z.string().optional(),
        unitPrice: z.number().int().min(1),
        quantity: z.number().int().min(1).max(50),
        craftOriginText: z.string().optional()
      })
    )
    .min(1, 'Order must contain at least one item')
});

export const storeSettingsSchema = z.object({
  storeNameEn: z.string().trim().min(2).max(80),
  storeNameBn: z.string().trim().min(2).max(80),
  phone: z.string().trim().min(6).max(32),
  email: z.string().email(),
  addressEn: z.string().trim().min(4).max(200),
  addressBn: z.string().trim().min(4).max(200),
  currency: z.string().default('BDT'),
  orderNumberPrefix: z.string().trim().min(2).max(20),
  acceptOrders: z.boolean(),
  maintenanceMode: z.boolean(),
  sessionTimeoutHours: z.coerce.number().int().min(1).max(72)
});
