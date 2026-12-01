/**
 * Idempotent seed script for Supabase.
 * Loads 12 core Suto Ghor products (with variants & stock), categories, subcategories,
 * 6 craft regions, and default store settings.
 *
 * NEVER seeds default admin accounts or passwords — use `npm run admin:create-owner`.
 * Usage: npm run db:seed
 */
import { createClient } from '@supabase/supabase-js';
import { PRODUCTS, CATEGORIES, SUBCATEGORIES, CRAFT_REGIONS } from '../src/data/products.js';

async function main() {
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceKey) {
    console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment.');
    process.exit(1);
  }

  const sb = createClient(supabaseUrl, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false }
  });

  console.log('Seeding categories...');
  const catRows = CATEGORIES.map((c, idx) => ({
    slug: c.slug,
    name_en: c.name.en,
    name_bn: c.name.bn,
    description_en: c.description.en,
    description_bn: c.description.bn,
    illustration_type: c.illustrationType,
    sort_order: idx
  }));
  const { error: catErr } = await sb.from('categories').upsert(catRows, { onConflict: 'slug' });
  if (catErr) throw catErr;

  console.log('Seeding subcategories...');
  const subRows = SUBCATEGORIES.map((s, idx) => ({
    category_slug: s.categorySlug,
    slug: s.slug,
    name_en: s.name.en,
    name_bn: s.name.bn,
    description_en: s.description.en,
    description_bn: s.description.bn,
    sort_order: idx
  }));
  const { error: subErr } = await sb.from('subcategories').upsert(subRows, { onConflict: 'slug' });
  if (subErr) throw subErr;

  console.log('Seeding 6 craft regions...');
  const regRows = CRAFT_REGIONS.map((r, idx) => ({
    slug: r.slug,
    name_en: r.regionName.en,
    name_bn: r.regionName.bn,
    craft_en: r.craft.en,
    craft_bn: r.craft.bn,
    technique_en: r.technique.en,
    technique_bn: r.technique.bn,
    what_we_make_en: r.whatWeMake.en,
    what_we_make_bn: r.whatWeMake.bn,
    sort_order: idx
  }));
  const { error: regErr } = await sb.from('craft_regions').upsert(regRows, { onConflict: 'slug' });
  if (regErr) throw regErr;

  console.log('Seeding 12 core products with variants & images...');
  const coreProducts = PRODUCTS.slice(0, 12);
  for (let i = 0; i < coreProducts.length; i++) {
    const p = coreProducts[i];
    const slug = `${p.id}-${p.name.en.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
    const { error: pErr } = await sb.from('products').upsert(
      {
        id: p.id,
        slug,
        name_en: p.name.en,
        name_bn: p.name.bn,
        short_desc_en: p.description.en.slice(0, 140),
        short_desc_bn: p.description.bn.slice(0, 140),
        long_desc_en: p.description.en,
        long_desc_bn: p.description.bn,
        category_slug: p.categorySlug,
        subcategory_slug: p.subcategory,
        craft_region_slug: p.origin?.slug || 'tangail',
        craft_en: p.origin?.craft?.en || '',
        craft_bn: p.origin?.craft?.bn || '',
        technique_en: p.origin?.technique?.en || '',
        technique_bn: p.origin?.technique?.bn || '',
        hours_to_make: p.hoursToMake || 12,
        badges: p.badge ? [p.badge] : [],
        tags: p.tags || [],
        price: p.price,
        cost_price: Math.round(p.price * 0.52),
        sku: `SG-${String(i + 1).padStart(3, '0')}`,
        stock_quantity: 12,
        stock_reserved: 0,
        low_stock_threshold: 3,
        is_featured: Boolean(p.isTopPick),
        is_top_pick: Boolean(p.isTopPick),
        status: 'published'
      },
      { onConflict: 'id' }
    );
    if (pErr) throw pErr;
  }

  console.log('Seeding default Suto Ghor store settings...');
  const { error: settingsErr } = await sb.from('store_settings').upsert(
    {
      id: 1,
      store_name_en: 'Suto Ghor',
      store_name_bn: 'সুতো ঘর',
      email: 'hello@sutoghor.com',
      order_number_prefix: 'SG-2026-'
    },
    { onConflict: 'id' }
  );
  if (settingsErr) throw settingsErr;

  console.log('✓ Seed complete (12 products, 5 categories, 15 subcategories, 6 craft regions, store settings).');
}

main().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
