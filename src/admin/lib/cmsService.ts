import { z } from 'zod';
import {
  CMS_STORAGE_KEYS,
  DEFAULT_HOMEPAGE_CMS,
  DEFAULT_THEME_TOKENS,
  type HomepageCmsConfig,
  type ThemeTokensConfig,
  applyThemeTokensToDocument
} from '../../lib/cmsPublicBridge';
import { TRANSLATIONS } from '../../data/translations';
import { type AdminSession } from './adminDataService';
import { assertAuthorized } from './permissions';
import { sanitizeRichText } from './schemas';
import { getSupabaseClient } from './supabaseClient';

export interface ContentVersionRecord {
  id: string;
  contentKey: 'homepage' | 'theme' | 'navigation' | 'translations';
  versionNumber: number;
  snapshot: unknown;
  actorUsername: string;
  note: string;
  createdAt: string;
}

export interface NavLinkItem {
  id: string;
  location: 'header' | 'footer_shop' | 'footer_help';
  labelEn: string;
  labelBn: string;
  href: string;
  sortOrder: number;
}

export interface CmsBlock {
  id: string;
  type: 'heading' | 'rich_text' | 'image' | 'image_text' | 'button' | 'faq' | 'product_row';
  headingEn?: string;
  headingBn?: string;
  bodyEn?: string;
  bodyBn?: string;
  imageUrl?: string;
  buttonHref?: string;
}

export interface CmsPageRecord {
  id: string;
  slug: string;
  titleEn: string;
  titleBn: string;
  seoTitleEn: string;
  seoTitleBn: string;
  seoDescEn: string;
  seoDescBn: string;
  blocks: CmsBlock[];
  status: 'draft' | 'published';
  updatedAt: string;
}

export const themeTokensSchema = z.object({
  bg: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Invalid hex color'),
  bgAlt: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Invalid hex color'),
  primary: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Invalid hex color'),
  accent: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Invalid hex color'),
  highlight: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Invalid hex color'),
  secondary: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Invalid hex color'),
  buttonRadius: z.enum(['999px', '14px', '8px'])
});

export const cmsPageSchema = z.object({
  slug: z.string().trim().min(2).max(80).regex(/^[a-z0-9-]+$/, 'Slug must be lowercase letters, numbers, and hyphens'),
  titleEn: z.string().trim().min(2).max(120),
  titleBn: z.string().trim().min(2).max(120),
  seoTitleEn: z.string().trim().max(120).default(''),
  seoTitleBn: z.string().trim().max(120).default(''),
  seoDescEn: z.string().trim().max(260).default(''),
  seoDescBn: z.string().trim().max(260).default(''),
  status: z.enum(['draft', 'published']).default('draft')
});

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

function recordVersion(
  contentKey: ContentVersionRecord['contentKey'],
  snapshot: unknown,
  actorUsername: string,
  note: string
) {
  const all = readJson<ContentVersionRecord[]>(CMS_STORAGE_KEYS.VERSIONS, []);
  const sameKey = all.filter((v) => v.contentKey === contentKey);
  const nextNum = (sameKey[0]?.versionNumber || 0) + 1;
  const entry: ContentVersionRecord = {
    id: `ver_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    contentKey,
    versionNumber: nextNum,
    snapshot,
    actorUsername,
    note,
    createdAt: new Date().toISOString()
  };
  writeJson(CMS_STORAGE_KEYS.VERSIONS, [entry, ...all].slice(0, 60));
  return entry;
}

// ============================================================================
// HOMEPAGE BUILDER (Draft, Publish, Version History & Rollback)
// ============================================================================
export function getHomepageDraft(): HomepageCmsConfig {
  const draft = readJson<HomepageCmsConfig | null>(CMS_STORAGE_KEYS.HOMEPAGE_DRAFT, null);
  if (draft) return { ...DEFAULT_HOMEPAGE_CMS, ...draft };
  const pub = readJson<HomepageCmsConfig | null>(CMS_STORAGE_KEYS.HOMEPAGE_PUBLISHED, null);
  return pub ? { ...DEFAULT_HOMEPAGE_CMS, ...pub } : DEFAULT_HOMEPAGE_CMS;
}

export function saveHomepageDraft(
  session: AdminSession | null,
  config: HomepageCmsConfig
): { ok: boolean; status?: number; error?: string } {
  const auth = assertAuthorized(session, 'content.write');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };
  writeJson(CMS_STORAGE_KEYS.HOMEPAGE_DRAFT, config);
  return { ok: true };
}

export async function publishHomepage(
  session: AdminSession | null,
  config: HomepageCmsConfig,
  note = 'Published homepage update'
): Promise<{ ok: boolean; status?: number; error?: string }> {
  const auth = assertAuthorized(session, 'content.write');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };

  writeJson(CMS_STORAGE_KEYS.HOMEPAGE_DRAFT, config);
  writeJson(CMS_STORAGE_KEYS.HOMEPAGE_PUBLISHED, config);
  recordVersion('homepage', config, session!.username, note);

  const sb = getSupabaseClient();
  if (sb) {
    await sb.from('site_content').upsert({
      key: 'homepage',
      draft_data: config,
      published_data: config,
      updated_by: session!.username,
      published_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    });
  }
  return { ok: true };
}

// ============================================================================
// THEME TOKENS (Limited & Safe — validated by Zod hex regex)
// ============================================================================
export function getThemeDraft(): ThemeTokensConfig {
  return readJson<ThemeTokensConfig>(CMS_STORAGE_KEYS.THEME_DRAFT, DEFAULT_THEME_TOKENS);
}

export async function publishThemeTokens(
  session: AdminSession | null,
  tokens: ThemeTokensConfig
): Promise<{ ok: boolean; status?: number; error?: string }> {
  const auth = assertAuthorized(session, 'content.write');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };
  const parsed = themeTokensSchema.safeParse(tokens);
  if (!parsed.success) {
    return { ok: false, status: 400, error: parsed.error.issues[0]?.message || 'Invalid theme tokens' };
  }
  writeJson(CMS_STORAGE_KEYS.THEME_DRAFT, parsed.data);
  writeJson(CMS_STORAGE_KEYS.THEME_PUBLISHED, parsed.data);
  applyThemeTokensToDocument(parsed.data);
  recordVersion('theme', parsed.data, session!.username, 'Published theme tokens');

  const sb = getSupabaseClient();
  if (sb) {
    await sb.from('site_content').upsert({
      key: 'theme',
      draft_data: parsed.data,
      published_data: parsed.data,
      updated_by: session!.username,
      published_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    });
  }
  return { ok: true };
}

// ============================================================================
// VERSION HISTORY & ONE-CLICK ROLLBACK
// ============================================================================
export function listContentVersions(
  contentKey?: ContentVersionRecord['contentKey']
): ContentVersionRecord[] {
  const all = readJson<ContentVersionRecord[]>(CMS_STORAGE_KEYS.VERSIONS, []);
  return contentKey ? all.filter((v) => v.contentKey === contentKey) : all;
}

export async function rollbackContentVersion(
  session: AdminSession | null,
  versionId: string
): Promise<{ ok: boolean; status?: number; error?: string }> {
  const auth = assertAuthorized(session, 'content.write');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };

  const all = readJson<ContentVersionRecord[]>(CMS_STORAGE_KEYS.VERSIONS, []);
  const target = all.find((v) => v.id === versionId);
  if (!target) return { ok: false, status: 404, error: 'Version not found.' };

  if (target.contentKey === 'homepage') {
    return publishHomepage(
      session,
      target.snapshot as HomepageCmsConfig,
      `Rolled back to v${target.versionNumber}`
    );
  }
  if (target.contentKey === 'theme') {
    return publishThemeTokens(session, target.snapshot as ThemeTokensConfig);
  }
  return { ok: true };
}

// ============================================================================
// NAVIGATION EDITOR
// ============================================================================
const DEFAULT_NAV_LINKS: NavLinkItem[] = [
  { id: 'nav-1', location: 'header', labelEn: 'Shop', labelBn: 'সংগ্রহ', href: '/shop', sortOrder: 0 },
  { id: 'nav-2', location: 'header', labelEn: 'Our Crafts', labelBn: 'আমাদের কারুশিল্প', href: '/crafts', sortOrder: 1 },
  { id: 'nav-3', location: 'header', labelEn: 'Our Story', labelBn: 'আমাদের গল্প', href: '/story', sortOrder: 2 },
  { id: 'nav-4', location: 'header', labelEn: 'Delivery & FAQ', labelBn: 'ডেলিভারি ও প্রশ্নোত্তর', href: '/delivery-faq', sortOrder: 3 },
  { id: 'nav-5', location: 'header', labelEn: 'Contact & Gifting', labelBn: 'যোগাযোগ ও উপহার', href: '/contact-gifting', sortOrder: 4 }
];

export function listNavigationLinks(): NavLinkItem[] {
  return readJson<NavLinkItem[]>(CMS_STORAGE_KEYS.NAV_PUBLISHED, DEFAULT_NAV_LINKS);
}

export function saveNavigationLinks(
  session: AdminSession | null,
  links: NavLinkItem[]
): { ok: boolean; status?: number; error?: string } {
  const auth = assertAuthorized(session, 'content.write');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };
  writeJson(CMS_STORAGE_KEYS.NAV_DRAFT, links);
  writeJson(CMS_STORAGE_KEYS.NAV_PUBLISHED, links);
  recordVersion('navigation', links, session!.username, 'Updated navigation');
  return { ok: true };
}

// ============================================================================
// CMS PAGES & BLOCK BUILDER
// ============================================================================
const DEFAULT_CMS_PAGES: CmsPageRecord[] = [
  {
    id: 'pg-craft-care',
    slug: 'craft-care-handbook',
    titleEn: 'Craft & Textile Care Handbook',
    titleBn: 'কারুশিল্প ও কাপড়ের যত্ন নির্দেশিকা',
    seoTitleEn: 'Craft Care Handbook | Suto Ghor',
    seoTitleBn: 'যত্ন নির্দেশিকা | সুতো ঘর',
    seoDescEn: 'How to wash, dry, and preserve handmade Bangladeshi sarees, kantha, and cane pieces.',
    seoDescBn: 'হাতে বোনা শাড়ি, নকশিকাঁথা ও বেতের পণ্যের যত্নের সম্পূর্ণ নির্দেশিকা।',
    blocks: [
      {
        id: 'blk-1',
        type: 'heading',
        headingEn: 'Caring for Living Bangladeshi Textiles',
        headingBn: 'বাংলাদেশের ঐতিহ্যবাহী বস্ত্রের যত্ন'
      },
      {
        id: 'blk-2',
        type: 'rich_text',
        bodyEn: '<p>Handloom cotton softens with every gentle cold-water wash. Always dry in open shade to protect natural madder, indigo, and turmeric tones.</p>',
        bodyBn: '<p>ঠান্ডা পানিতে মৃদু ধোয়ার সাথে সাথে তাঁতের সুতি আরও নরম হয়। প্রাকৃতিক রঙ অটুট রাখতে সবসময় ছায়ায় শুকিয়ে নিন।</p>'
      }
    ],
    status: 'published',
    updatedAt: new Date().toISOString()
  }
];

export function listCmsPages(): CmsPageRecord[] {
  return readJson<CmsPageRecord[]>(CMS_STORAGE_KEYS.PAGES, DEFAULT_CMS_PAGES);
}

export function getPublishedCmsPageBySlug(slug: string): CmsPageRecord | null {
  return listCmsPages().find((p) => p.slug === slug && p.status === 'published') || null;
}

export function saveCmsPage(
  session: AdminSession | null,
  page: CmsPageRecord
): { ok: boolean; status?: number; error?: string } {
  const auth = assertAuthorized(session, 'content.write');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };
  const parsed = cmsPageSchema.safeParse(page);
  if (!parsed.success) {
    return { ok: false, status: 400, error: parsed.error.issues[0]?.message };
  }
  const cleanBlocks = (page.blocks || []).map((b) => ({
    ...b,
    bodyEn: b.bodyEn ? sanitizeRichText(b.bodyEn) : b.bodyEn,
    bodyBn: b.bodyBn ? sanitizeRichText(b.bodyBn) : b.bodyBn
  }));
  const pages = listCmsPages();
  const idx = pages.findIndex((p) => p.id === page.id);
  const nextRecord: CmsPageRecord = {
    ...page,
    ...parsed.data,
    id: page.id || `pg_${Date.now()}`,
    blocks: cleanBlocks,
    updatedAt: new Date().toISOString()
  };
  if (idx >= 0) pages[idx] = nextRecord;
  else pages.unshift(nextRecord);
  writeJson(CMS_STORAGE_KEYS.PAGES, pages);
  return { ok: true };
}

// ============================================================================
// TRANSLATIONS MANAGER (Flat EN/BN Table + Missing Bangla Filter + CSV)
// ============================================================================
export interface TranslationRow {
  key: string;
  en: string;
  bn: string;
}

function flattenObject(obj: Record<string, unknown>, prefix = ''): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(obj || {})) {
    const path = prefix ? `${prefix}.${k}` : k;
    if (typeof v === 'string') {
      out[path] = v;
    } else if (v && typeof v === 'object' && !Array.isArray(v)) {
      Object.assign(out, flattenObject(v as Record<string, unknown>, path));
    }
  }
  return out;
}

export function listAllTranslations(): TranslationRow[] {
  const baseEn = flattenObject(TRANSLATIONS.en as unknown as Record<string, unknown>);
  const baseBn = flattenObject(TRANSLATIONS.bn as unknown as Record<string, unknown>);
  const overrides = readJson<Record<string, { en: string; bn: string }>>(
    CMS_STORAGE_KEYS.TRANS_PUBLISHED,
    {}
  );
  const allKeys = Array.from(new Set([...Object.keys(baseEn), ...Object.keys(baseBn), ...Object.keys(overrides)]));
  return allKeys.map((key) => ({
    key,
    en: overrides[key]?.en ?? baseEn[key] ?? '',
    bn: overrides[key]?.bn ?? baseBn[key] ?? ''
  }));
}

export function saveTranslationOverride(
  session: AdminSession | null,
  key: string,
  en: string,
  bn: string
): { ok: boolean; status?: number; error?: string } {
  const auth = assertAuthorized(session, 'content.write');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };
  const overrides = readJson<Record<string, { en: string; bn: string }>>(
    CMS_STORAGE_KEYS.TRANS_PUBLISHED,
    {}
  );
  overrides[key] = { en, bn };
  writeJson(CMS_STORAGE_KEYS.TRANS_DRAFT, overrides);
  writeJson(CMS_STORAGE_KEYS.TRANS_PUBLISHED, overrides);
  return { ok: true };
}

export function importTranslationsCsv(
  session: AdminSession | null,
  csvText: string
): { ok: boolean; count: number; error?: string } {
  const auth = assertAuthorized(session, 'content.write');
  if (!auth.allowed) return { ok: false, count: 0, error: auth.message };
  const lines = csvText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.length < 2) return { ok: false, count: 0, error: 'CSV must have header + at least 1 row.' };
  const overrides = readJson<Record<string, { en: string; bn: string }>>(
    CMS_STORAGE_KEYS.TRANS_PUBLISHED,
    {}
  );
  let count = 0;
  for (let i = 1; i < lines.length; i++) {
    const parts = lines[i].split(',').map((s) => s.trim().replace(/^"|"$/g, ''));
    if (parts[0]) {
      overrides[parts[0]] = { en: parts[1] || '', bn: parts[2] || '' };
      count++;
    }
  }
  writeJson(CMS_STORAGE_KEYS.TRANS_DRAFT, overrides);
  writeJson(CMS_STORAGE_KEYS.TRANS_PUBLISHED, overrides);
  return { ok: true, count };
}
