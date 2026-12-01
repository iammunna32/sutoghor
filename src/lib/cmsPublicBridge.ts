/**
 * Ultra-lightweight public CMS reader & theme applier (0 external dependencies!).
 * Reads cached published content synchronously for instant first paint,
 * supports `?preview=draft` live preview from /admin, and refreshes in the
 * background from Supabase REST API with cached fallback if offline.
 */

export const CMS_STORAGE_KEYS = {
  HOMEPAGE_DRAFT: 'sutoghor_cms_homepage_draft_v1',
  HOMEPAGE_PUBLISHED: 'sutoghor_cms_homepage_published_v1',
  THEME_DRAFT: 'sutoghor_cms_theme_draft_v1',
  THEME_PUBLISHED: 'sutoghor_cms_theme_published_v1',
  NAV_DRAFT: 'sutoghor_cms_nav_draft_v1',
  NAV_PUBLISHED: 'sutoghor_cms_nav_published_v1',
  TRANS_DRAFT: 'sutoghor_cms_trans_draft_v1',
  TRANS_PUBLISHED: 'sutoghor_cms_trans_published_v1',
  PAGES: 'sutoghor_cms_pages_v1',
  VERSIONS: 'sutoghor_cms_versions_v1'
};

export interface HomepageSectionItem {
  id:
    | 'hero'
    | 'marquee'
    | 'trust_strip'
    | 'shop_by_category'
    | 'top_picks'
    | 'festival_edit'
    | 'process_strip'
    | 'customer_voices'
    | 'styled_by_you'
    | 'quick_answers'
    | 'launch_list';
  labelEn: string;
  labelBn: string;
  visible: boolean;
}

export interface HomepageCmsConfig {
  sections: HomepageSectionItem[];
  hero: {
    headlineBn: string;
    headlineEn: string;
    subheadBn: string;
    subheadEn: string;
    primaryCtaBn: string;
    primaryCtaEn: string;
    primaryHref: string;
    secondaryCtaBn: string;
    secondaryCtaEn: string;
    secondaryHref: string;
    bgMode: 'illustration' | 'video';
    videoSrc: string | null;
    posterSrc: string | null;
    overlayStrength: number;
    enableOnMobile: boolean;
  };
  announcements: Array<{
    id: string;
    bn: string;
    en: string;
    startDate: string;
    endDate: string;
  }>;
  festivalEdit: {
    countdownTarget: string;
    productIds: string[];
    editionQty: number;
  };
  styledHotspots: Array<{
    id: string;
    productId: string;
    x: number;
    y: number;
  }>;
}

export interface ThemeTokensConfig {
  bg: string;
  bgAlt: string;
  primary: string;
  accent: string;
  highlight: string;
  secondary: string;
  buttonRadius: '999px' | '14px' | '8px';
}

export const DEFAULT_THEME_TOKENS: ThemeTokensConfig = {
  bg: '#F5EDDC',
  bgAlt: '#F0E6D2',
  primary: '#1F2A5C',
  accent: '#B5472E',
  highlight: '#E0A526',
  secondary: '#3E6B4F',
  buttonRadius: '999px'
};

export const DEFAULT_HOMEPAGE_CMS: HomepageCmsConfig = {
  sections: [
    { id: 'hero', labelEn: 'Hero', labelBn: 'হিরো ব্যানার', visible: true },
    { id: 'marquee', labelEn: 'Craft Text Marquee', labelBn: 'কারুশিল্প মার্কি', visible: true },
    { id: 'trust_strip', labelEn: 'Trust Strip', labelBn: 'বিশ্বস্ততা বার', visible: true },
    { id: 'shop_by_category', labelEn: 'Shop by Category Arches', labelBn: 'বিভাগ অনুযায়ী কিনুন', visible: true },
    { id: 'top_picks', labelEn: 'Our Top Picks Grid', labelBn: 'আমাদের সেরা পছন্দ', visible: true },
    { id: 'festival_edit', labelEn: 'Festival Edit Coverflow', labelBn: 'দ্য ফেস্টিভ্যাল এডিট', visible: true },
    { id: 'process_strip', labelEn: 'Compact Process Strip', labelBn: 'কীভাবে তৈরি হয়', visible: true },
    { id: 'customer_voices', labelEn: 'Customer Voices', labelBn: 'ক্রেতাদের কথা', visible: true },
    { id: 'styled_by_you', labelEn: 'Styled by You Mosaic', labelBn: 'আপনার সাজে সুতো ঘর', visible: true },
    { id: 'quick_answers', labelEn: 'Quick Answers FAQ', labelBn: 'দ্রুত উত্তর', visible: true },
    { id: 'launch_list', labelEn: 'Join the Launch List', labelBn: 'লঞ্চ তালিকা', visible: true }
  ],
  hero: {
    headlineBn: 'হাতে বোনা, গল্পে গাঁথা',
    headlineEn: 'Woven by hand. Worn with a story.',
    subheadBn:
      'টাঙ্গাইল, যশোর, রাজশাহী, সিলেট, ধামরাই ও পাহাড়ি অঞ্চলের ঐতিহ্যবাহী শাড়ি, কাঁথা ও অনুষঙ্গ—প্রতিদিনের ব্যবহারের জন্য।',
    subheadEn:
      'Sarees, kantha, and everyday accessories crafted by artisan groups across Tangail, Jessore, Rajshahi, Sylhet, Dhamrai, and the hill districts.',
    primaryCtaBn: 'সংগ্রহ দেখুন',
    primaryCtaEn: 'Shop the collection',
    primaryHref: '/shop',
    secondaryCtaBn: 'আমাদের কারুশিল্প দেখুন',
    secondaryCtaEn: 'Explore our crafts',
    secondaryHref: '/crafts',
    bgMode: 'illustration',
    videoSrc: null,
    posterSrc: null,
    overlayStrength: 20,
    enableOnMobile: false
  },
  announcements: [
    {
      id: 'ann-1',
      bn: '৩,০০০ টাকার উপরে বিনামূল্যে ডেলিভারি',
      en: 'Free delivery on orders over ৳3,000',
      startDate: '',
      endDate: ''
    },
    {
      id: 'ann-2',
      bn: 'প্রতিটি পণ্য হাতে তৈরি এবং কারুশিল্পের স্বাক্ষরিত কার্ডসহ',
      en: 'Every piece is handmade and includes a signed craft card',
      startDate: '',
      endDate: ''
    }
  ],
  festivalEdit: {
    countdownTarget: '2026-12-01T18:00:00+06:00',
    productIds: ['p04', 'p12', 'p01', 'p03', 'p07', 'p09', 'p06'],
    editionQty: 40
  },
  styledHotspots: [
    { id: 'hs-stole', productId: 'p01', x: 54, y: 34 },
    { id: 'hs-tote', productId: 'p06', x: 34, y: 54 },
    { id: 'hs-pouch', productId: 'p05', x: 68, y: 58 }
  ]
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? ({ ...fallback, ...JSON.parse(raw) } as T) : fallback;
  } catch {
    return fallback;
  }
}

export function isDraftPreviewMode(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('preview') === 'draft';
}

export function getPublicHomepageConfig(): HomepageCmsConfig {
  const key = isDraftPreviewMode()
    ? CMS_STORAGE_KEYS.HOMEPAGE_DRAFT
    : CMS_STORAGE_KEYS.HOMEPAGE_PUBLISHED;
  return safeRead<HomepageCmsConfig>(key, DEFAULT_HOMEPAGE_CMS);
}

export function getPublicThemeTokens(): ThemeTokensConfig {
  const key = isDraftPreviewMode()
    ? CMS_STORAGE_KEYS.THEME_DRAFT
    : CMS_STORAGE_KEYS.THEME_PUBLISHED;
  const tokens = safeRead<ThemeTokensConfig>(key, DEFAULT_THEME_TOKENS);
  if (tokens.bg?.toUpperCase() === '#FAF5EA' || tokens.bg?.toUpperCase() === '#EDE8DD') {
    return { ...tokens, bg: DEFAULT_THEME_TOKENS.bg };
  }
  return tokens;
}

export function getPublicTranslationOverrides(): Record<string, { en: string; bn: string }> {
  const key = isDraftPreviewMode()
    ? CMS_STORAGE_KEYS.TRANS_DRAFT
    : CMS_STORAGE_KEYS.TRANS_PUBLISHED;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;

/**
 * Safely applies only the 6 approved brand color tokens & button radius to :root.
 */
export function applyThemeTokensToDocument(tokens: ThemeTokensConfig): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement.style;
  if (HEX_COLOR.test(tokens.bg)) root.setProperty('--bg', tokens.bg);
  if (HEX_COLOR.test(tokens.bgAlt)) root.setProperty('--bg-alt', tokens.bgAlt);
  if (HEX_COLOR.test(tokens.primary)) root.setProperty('--primary', tokens.primary);
  if (HEX_COLOR.test(tokens.accent)) root.setProperty('--accent', tokens.accent);
  if (HEX_COLOR.test(tokens.highlight)) root.setProperty('--highlight', tokens.highlight);
  if (HEX_COLOR.test(tokens.secondary)) root.setProperty('--secondary', tokens.secondary);
}

export interface PublicStoreAvailability {
  acceptOrders: boolean;
  maintenanceMode: boolean;
}

const ADMIN_SETTINGS_STORAGE_KEY = 'sutoghor_admin_settings_v1';
export const ADMIN_PRODUCTS_STORAGE_KEY = 'sutoghor_admin_products_v1';
export const ADMIN_DELETED_PRODUCTS_KEY = 'sutoghor_admin_deleted_products_v1';

interface StoredAdminImage {
  id: string;
  url: string;
  altEn?: string;
  altBn?: string;
  isMain?: boolean;
  isHover?: boolean;
}

interface StoredAdminProduct {
  id: string;
  slug: string;
  nameEn: string;
  nameBn: string;
  shortDescEn?: string;
  shortDescBn?: string;
  longDescEn?: string;
  longDescBn?: string;
  categorySlug: string;
  subcategorySlug: string;
  craftRegionSlug: string;
  craftEn?: string;
  craftBn?: string;
  techniqueEn?: string;
  techniqueBn?: string;
  hoursToMake?: number;
  badges?: string[];
  tags?: string[];
  fabricCareEn?: string;
  fabricCareBn?: string;
  sizeInfoEn?: string;
  sizeInfoBn?: string;
  price: number;
  stockQuantity?: number;
  stockReserved?: number;
  isFeatured?: boolean;
  isTopPick?: boolean;
  status: 'draft' | 'published' | 'scheduled';
  images?: StoredAdminImage[];
  variants?: Array<{ id: string; labelEn: string; labelBn: string }>;
}

const CATEGORY_SLUG_TO_ID: Record<string, string> = {
  sarees: 'Sarees',
  kantha: 'Kantha',
  'community-weaves': 'Community weaves',
  accessories: 'Accessories',
  gifts: 'Gift sets'
};

/**
 * Merges live Admin product edits (images, Main/Hover order, alt text, price,
 * title, description, stock, published status, new/deleted products) over the
 * static catalog so changes in /admin appear immediately on the storefront.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getPublicProducts<T extends Record<string, any>>(baseProducts: T[]): T[] {
  try {
    const raw = localStorage.getItem(ADMIN_PRODUCTS_STORAGE_KEY);
    if (!raw) return baseProducts;
    const adminList = JSON.parse(raw) as StoredAdminProduct[];
    if (!Array.isArray(adminList) || adminList.length === 0) return baseProducts;

    const deletedRaw = localStorage.getItem(ADMIN_DELETED_PRODUCTS_KEY);
    const deletedIds = new Set<string>(deletedRaw ? JSON.parse(deletedRaw) : []);
    const baseById = new Map<string, T>(baseProducts.map((p) => [p.id, p]));
    const handledIds = new Set<string>();
    const result: T[] = [];

    for (const ap of adminList) {
      handledIds.add(ap.id);
      if (ap.status !== 'published') continue;
      const base = baseById.get(ap.id);

      // Order images so Main is always [0] and Hover is always [1]
      const rawImgs = Array.isArray(ap.images) ? ap.images.filter((i) => i && i.url) : [];
      const mainImg = rawImgs.find((i) => i.isMain) || rawImgs[0];
      const hoverImg = rawImgs.find((i) => i.isHover && i !== mainImg);
      const orderedImgs: StoredAdminImage[] = [];
      if (mainImg) orderedImgs.push(mainImg);
      if (hoverImg) orderedImgs.push(hoverImg);
      for (const img of rawImgs) {
        if (img !== mainImg && img !== hoverImg) orderedImgs.push(img);
      }

      const imageUrls = orderedImgs.map((i) => i.url);
      const altEn = mainImg?.altEn || base?.alt?.en || ap.nameEn;
      const altBn = mainImg?.altBn || base?.alt?.bn || ap.nameBn;
      const categoryId = CATEGORY_SLUG_TO_ID[ap.categorySlug] || base?.category || 'Sarees';

      if (base) {
        result.push({
          ...base,
          name: { en: ap.nameEn || base.name.en, bn: ap.nameBn || base.name.bn },
          price: typeof ap.price === 'number' ? ap.price : base.price,
          category: categoryId,
          categorySlug: ap.categorySlug || base.categorySlug,
          subcategory: ap.subcategorySlug || base.subcategory,
          badge: ap.badges?.[0] || base.badge,
          hoursToMake: ap.hoursToMake ?? base.hoursToMake,
          isTopPick: typeof ap.isTopPick === 'boolean' ? ap.isTopPick : base.isTopPick,
          tags: Array.isArray(ap.tags) && ap.tags.length > 0 ? ap.tags : base.tags,
          description: {
            en: ap.longDescEn || ap.shortDescEn || base.description.en,
            bn: ap.longDescBn || ap.shortDescBn || base.description.bn
          },
          images: imageUrls.length > 0 ? imageUrls : Array.isArray(ap.images) ? [] : base.images,
          alt: { en: altEn, bn: altBn },
          stockAvailable:
            typeof ap.stockQuantity === 'number'
              ? Math.max(0, ap.stockQuantity - (ap.stockReserved || 0))
              : undefined
        } as T);
      } else {
        // Newly created product from /admin
        const fallbackBase = baseProducts[0];
        result.push({
          ...fallbackBase,
          id: ap.id,
          name: { en: ap.nameEn, bn: ap.nameBn },
          category: categoryId,
          categorySlug: ap.categorySlug || 'sarees',
          subcategory: ap.subcategorySlug || 'tangail-cotton-sarees',
          subcategoryName: { en: ap.subcategorySlug || '', bn: ap.subcategorySlug || '' },
          price: ap.price,
          badge: ap.badges?.[0] || 'Handwoven',
          origin: {
            slug: ap.craftRegionSlug || 'tangail',
            regionName: { en: ap.craftRegionSlug || 'Tangail', bn: ap.craftRegionSlug || 'টাঙ্গাইল' },
            craft: { en: ap.craftEn || 'Handloom craft', bn: ap.craftBn || 'তাঁতশিল্প' },
            technique: { en: ap.techniqueEn || '', bn: ap.techniqueBn || '' }
          },
          hoursToMake: ap.hoursToMake || 12,
          description: {
            en: ap.longDescEn || ap.shortDescEn || ap.nameEn,
            bn: ap.longDescBn || ap.shortDescBn || ap.nameBn
          },
          fabricAndSize: {
            en: ap.sizeInfoEn || 'Handcrafted standard size',
            bn: ap.sizeInfoBn || 'হাতে তৈরি স্ট্যান্ডার্ড মাপ'
          },
          careNote: {
            en: ap.fabricCareEn || 'Gentle hand wash in cold water.',
            bn: ap.fabricCareBn || 'ঠান্ডা পানিতে মৃদু সাবান দিয়ে হাতে ধুয়ে নিন।'
          },
          tags: ap.tags || [],
          images: imageUrls,
          alt: { en: altEn, bn: altBn },
          variants:
            ap.variants && ap.variants.length > 0
              ? ap.variants.map((v) => ({ id: v.id, label: { en: v.labelEn, bn: v.labelBn } }))
              : [{ id: 'std', label: { en: 'Standard Artisanal Size', bn: 'স্ট্যান্ডার্ড মাপ' } }],
          isTopPick: Boolean(ap.isTopPick),
          isGiftEligible: false,
          stockAvailable:
            typeof ap.stockQuantity === 'number'
              ? Math.max(0, ap.stockQuantity - (ap.stockReserved || 0))
              : undefined
        } as T);
      }
    }

    // Preserve remaining base products that were neither edited nor deleted
    for (const bp of baseProducts) {
      if (!handledIds.has(bp.id) && !deletedIds.has(bp.id)) {
        result.push(bp);
      }
    }

    return result;
  } catch {
    return baseProducts;
  }
}

export function getPublicStoreAvailability(): PublicStoreAvailability {
  try {
    const raw = localStorage.getItem(ADMIN_SETTINGS_STORAGE_KEY);
    if (!raw) return { acceptOrders: true, maintenanceMode: false };
    const parsed = JSON.parse(raw);
    return {
      acceptOrders: parsed.acceptOrders !== false,
      maintenanceMode: Boolean(parsed.maintenanceMode)
    };
  } catch {
    return { acceptOrders: true, maintenanceMode: false };
  }
}

/**
 * Background revalidation from Supabase REST API using public publishable key (zero heavy SDK).
 * Silently keeps cached fallback if Supabase is unreachable.
 */
export async function revalidateCmsFromSupabase(): Promise<boolean> {
  const url = (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_SUPABASE_URL;
  const key = (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_SUPABASE_ANON_KEY;
  if (!url || !key || url.includes('your-project-ref')) return false;

  let changed = false;
  try {
    const [cmsResp, settingsResp, productsResp, imagesResp] = await Promise.all([
      fetch(`${url}/rest/v1/site_content?select=key,published_data`, {
        headers: { apikey: key, Authorization: `Bearer ${key}` }
      }),
      fetch(`${url}/rest/v1/store_settings?id=eq.1&select=accept_orders,maintenance_mode`, {
        headers: { apikey: key, Authorization: `Bearer ${key}` }
      }),
      fetch(`${url}/rest/v1/products?select=*`, {
        headers: { apikey: key, Authorization: `Bearer ${key}` }
      }),
      fetch(`${url}/rest/v1/product_images?select=*&order=sort_order.asc`, {
        headers: { apikey: key, Authorization: `Bearer ${key}` }
      })
    ]);

    if (cmsResp.ok) {
      const rows: Array<{ key: string; published_data: Record<string, unknown> }> = await cmsResp.json();
      for (const row of rows) {
        if (row.key === 'homepage' && Object.keys(row.published_data || {}).length > 0) {
          localStorage.setItem(CMS_STORAGE_KEYS.HOMEPAGE_PUBLISHED, JSON.stringify(row.published_data));
          changed = true;
        } else if (row.key === 'theme' && Object.keys(row.published_data || {}).length > 0) {
          localStorage.setItem(CMS_STORAGE_KEYS.THEME_PUBLISHED, JSON.stringify(row.published_data));
          applyThemeTokensToDocument(row.published_data as unknown as ThemeTokensConfig);
          changed = true;
        } else if (row.key === 'translations' && Object.keys(row.published_data || {}).length > 0) {
          localStorage.setItem(CMS_STORAGE_KEYS.TRANS_PUBLISHED, JSON.stringify(row.published_data));
          changed = true;
        }
      }
    }

    if (settingsResp.ok) {
      const sRows: Array<{ accept_orders?: boolean; maintenance_mode?: boolean }> = await settingsResp.json();
      if (sRows[0]) {
        const current = (() => {
          try {
            return JSON.parse(localStorage.getItem(ADMIN_SETTINGS_STORAGE_KEY) || '{}');
          } catch {
            return {};
          }
        })();
        localStorage.setItem(
          ADMIN_SETTINGS_STORAGE_KEY,
          JSON.stringify({
            ...current,
            acceptOrders: sRows[0].accept_orders !== false,
            maintenanceMode: Boolean(sRows[0].maintenance_mode)
          })
        );
        changed = true;
      }
    }

    if (productsResp.ok) {
      const dbProducts: Array<Record<string, unknown>> = await productsResp.json();
      const dbImages: Array<Record<string, unknown>> = imagesResp.ok ? await imagesResp.json() : [];
      if (Array.isArray(dbProducts) && dbProducts.length > 0) {
        const imgsByPid = new Map<string, StoredAdminImage[]>();
        for (const row of dbImages) {
          const pid = String(row.product_id || '');
          if (!pid) continue;
          const list = imgsByPid.get(pid) || [];
          list.push({
            id: String(row.id || `${pid}-img-${list.length}`),
            url: String(row.url || ''),
            altEn: String(row.alt_en || ''),
            altBn: String(row.alt_bn || ''),
            isMain: Boolean(row.is_main),
            isHover: Boolean(row.is_hover)
          });
          imgsByPid.set(pid, list);
        }

        const existingLocal: StoredAdminProduct[] = (() => {
          try {
            const raw = localStorage.getItem(ADMIN_PRODUCTS_STORAGE_KEY);
            return raw ? JSON.parse(raw) : [];
          } catch {
            return [];
          }
        })();
        const mergedById = new Map<string, StoredAdminProduct>(existingLocal.map((p) => [p.id, p]));

        for (const row of dbProducts) {
          const id = String(row.id || '');
          if (!id) continue;
          const prev = mergedById.get(id);
          const imgs = imgsByPid.get(id);
          mergedById.set(id, {
            ...(prev || {}),
            id,
            slug: String(row.slug || prev?.slug || id),
            nameEn: String(row.name_en || prev?.nameEn || ''),
            nameBn: String(row.name_bn || prev?.nameBn || ''),
            shortDescEn: String(row.short_desc_en ?? prev?.shortDescEn ?? ''),
            shortDescBn: String(row.short_desc_bn ?? prev?.shortDescBn ?? ''),
            longDescEn: String(row.long_desc_en ?? prev?.longDescEn ?? ''),
            longDescBn: String(row.long_desc_bn ?? prev?.longDescBn ?? ''),
            categorySlug: String(row.category_slug || prev?.categorySlug || 'sarees'),
            subcategorySlug: String(row.subcategory_slug || prev?.subcategorySlug || ''),
            craftRegionSlug: String(row.craft_region_slug || prev?.craftRegionSlug || 'tangail'),
            craftEn: String(row.craft_en ?? prev?.craftEn ?? ''),
            craftBn: String(row.craft_bn ?? prev?.craftBn ?? ''),
            techniqueEn: String(row.technique_en ?? prev?.techniqueEn ?? ''),
            techniqueBn: String(row.technique_bn ?? prev?.techniqueBn ?? ''),
            hoursToMake: typeof row.hours_to_make === 'number' ? row.hours_to_make : prev?.hoursToMake ?? 12,
            badges: Array.isArray(row.badges) ? (row.badges as string[]) : prev?.badges ?? [],
            tags: Array.isArray(row.tags) ? (row.tags as string[]) : prev?.tags ?? [],
            fabricCareEn: String(row.fabric_care_en ?? prev?.fabricCareEn ?? ''),
            fabricCareBn: String(row.fabric_care_bn ?? prev?.fabricCareBn ?? ''),
            sizeInfoEn: String(row.size_info_en ?? prev?.sizeInfoEn ?? ''),
            sizeInfoBn: String(row.size_info_bn ?? prev?.sizeInfoBn ?? ''),
            price: typeof row.price === 'number' ? row.price : prev?.price ?? 0,
            stockQuantity: typeof row.stock_quantity === 'number' ? row.stock_quantity : prev?.stockQuantity ?? 10,
            stockReserved: typeof row.stock_reserved === 'number' ? row.stock_reserved : prev?.stockReserved ?? 0,
            isFeatured: typeof row.is_featured === 'boolean' ? row.is_featured : prev?.isFeatured ?? false,
            isTopPick: typeof row.is_top_pick === 'boolean' ? row.is_top_pick : prev?.isTopPick ?? false,
            status: (row.status as StoredAdminProduct['status']) || prev?.status || 'published',
            ...(imgs && imgs.length > 0 ? { images: imgs } : prev?.images ? { images: prev.images } : {})
          });
        }

        localStorage.setItem(ADMIN_PRODUCTS_STORAGE_KEY, JSON.stringify(Array.from(mergedById.values())));
        changed = true;
      }
    }
    return changed;
  } catch {
    return false;
  }
}
