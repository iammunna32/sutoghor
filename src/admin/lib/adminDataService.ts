import { PRODUCTS, CATEGORIES, SUBCATEGORIES, CRAFT_REGIONS } from '../../data/products';
import {
  getSupabaseClient,
  isSupabaseConfigured,
  usernameToInternalEmail
} from './supabaseClient';
import {
  type StaffRole,
  type OrderStatus,
  assertAuthorized,
  canTransitionOrderStatus,
  reserveStock,
  commitShippedStock,
  restoreStock,
  getAvailableStock
} from './permissions';
import {
  loginSchema,
  strongPasswordSchema,
  staffCreateSchema,
  productSchema,
  productCsvRowSchema,
  storefrontOrderSchema,
  storeSettingsSchema,
  sanitizeRichText
} from './schemas';
import { emailAdapter } from './emailAdapter';

// ============================================================================
// TYPES
// ============================================================================
export interface StaffMember {
  id: string;
  username: string;
  fullName: string;
  role: StaffRole;
  preferredLang: 'bn' | 'en';
  isActive: boolean;
  mustChangePassword: boolean;
  failedLoginAttempts: number;
  lockedUntil: string | null;
  totpEnabled: boolean;
  passwordHash?: string; // local preview only (SHA-256 hex, never plain text)
  createdAt: string;
}

export interface AdminSession {
  userId: string;
  username: string;
  fullName: string;
  role: StaffRole;
  preferredLang: 'bn' | 'en';
  isActive: boolean;
  mustChangePassword: boolean;
  totpEnabled: boolean;
  lastActivityAt: number;
}

export interface AdminProduct {
  id: string;
  slug: string;
  nameEn: string;
  nameBn: string;
  shortDescEn: string;
  shortDescBn: string;
  longDescEn: string;
  longDescBn: string;
  categorySlug: string;
  subcategorySlug: string;
  craftRegionSlug: string;
  craftEn: string;
  craftBn: string;
  techniqueEn: string;
  techniqueBn: string;
  hoursToMake: number;
  badges: string[];
  tags: string[];
  fabricCareEn: string;
  fabricCareBn: string;
  sizeInfoEn: string;
  sizeInfoBn: string;
  price: number;
  compareAtPrice: number | null;
  costPrice: number | null;
  sku: string;
  stockQuantity: number;
  stockReserved: number;
  lowStockThreshold: number;
  weightGrams: number;
  isFeatured: boolean;
  isTopPick: boolean;
  limitedDropTotal: number | null;
  seoTitleEn: string;
  seoTitleBn: string;
  seoDescEn: string;
  seoDescBn: string;
  status: 'draft' | 'published' | 'scheduled' | 'archived';
  scheduledAt: string | null;
  images: Array<{
    id: string;
    url: string;
    altEn: string;
    altBn: string;
    focalX: number;
    focalY: number;
    isMain: boolean;
    isHover: boolean;
  }>;
  variants: Array<{
    id: string;
    labelEn: string;
    labelBn: string;
    sku: string;
    priceOverride: number | null;
    stockQuantity: number;
  }>;
}

export interface MediaAsset {
  id: string;
  filename: string;
  folder: string;
  url: string;
  posterUrl?: string;
  mimeType: string;
  sizeBytes: number;
  width: number;
  height: number;
  altEn: string;
  altBn: string;
  responsiveWidths: number[];
  usageCount: number;
  createdAt: string;
}

export interface OrderItemRecord {
  productId: string;
  productNameEn: string;
  productNameBn: string;
  imageUrl?: string;
  variantLabel?: string;
  unitPrice: number;
  quantity: number;
  craftOriginText?: string;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  source: 'storefront' | 'manual_phone' | 'manual_facebook' | 'sample';
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  district: string;
  address: string;
  customerNote: string;
  internalNote: string;
  utmSource?: string;
  items: OrderItemRecord[];
  subtotal: number;
  discountAmount: number;
  deliveryCharge: number;
  total: number;
  paymentMethod: 'cod' | 'bkash' | 'nagad' | 'card';
  paymentStatus: 'unpaid' | 'cod_pending' | 'cod_collected' | 'paid' | 'refunded';
  status: OrderStatus;
  courierName: string;
  trackingNumber: string;
  cancelReason?: string;
  returnReason?: string;
  refundAmount?: number;
  refundMethod?: string;
  timeline: Array<{
    fromStatus: OrderStatus | null;
    toStatus: OrderStatus;
    actorUsername: string;
    note: string;
    createdAt: string;
  }>;
  createdAt: string;
  updatedAt: string;
}

export interface StoreSettings {
  storeNameEn: string;
  storeNameBn: string;
  phone: string;
  email: string;
  addressEn: string;
  addressBn: string;
  logoUrl: string;
  faviconUrl: string;
  currency: string;
  orderNumberPrefix: string;
  acceptOrders: boolean;
  maintenanceMode: boolean;
  sessionTimeoutHours: number;
  paymentProviders: {
    cod: { enabled: boolean; label: string };
    bkash: { enabled: boolean; status: string; label: string };
    nagad: { enabled: boolean; status: string; label: string };
    card: { enabled: boolean; status: string; label: string };
  };
  policies: {
    deliveryEn: string;
    deliveryBn: string;
    returnsEn: string;
    returnsBn: string;
    privacyEn: string;
    privacyBn: string;
    termsEn: string;
    termsBn: string;
  };
}

export interface AuditEntry {
  id: string;
  actorUsername: string;
  action: string;
  entityType: string;
  entityId?: string;
  createdAt: string;
}

export interface CategoryRecord {
  slug: string;
  nameEn: string;
  nameBn: string;
  descriptionEn: string;
  descriptionBn: string;
  illustrationType: string;
  sortOrder: number;
}

export interface RegionRecord {
  slug: string;
  nameEn: string;
  nameBn: string;
  craftEn: string;
  craftBn: string;
  techniqueEn: string;
  techniqueBn: string;
  sortOrder: number;
}

// ============================================================================
// LOCAL STORAGE KEYS & CRYPTO HASH (No plaintext passwords ever stored!)
// ============================================================================
const KEYS = {
  SESSION: 'sutoghor_admin_session_v1',
  STAFF: 'sutoghor_admin_staff_v1',
  PRODUCTS: 'sutoghor_admin_products_v1',
  DELETED_PRODUCTS: 'sutoghor_admin_deleted_products_v1',
  CATEGORIES: 'sutoghor_admin_categories_v1',
  REGIONS: 'sutoghor_admin_regions_v1',
  REDIRECTS: 'sutoghor_admin_redirects_v1',
  MEDIA: 'sutoghor_admin_media_v1',
  ORDERS: 'sutoghor_admin_orders_v1',
  SETTINGS: 'sutoghor_admin_settings_v1',
  AUDIT: 'sutoghor_admin_audit_v1',
  TRACK_RL: 'sutoghor_track_rl_v1'
};

function notifyStorefrontProductsUpdated(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('sutoghor:products-updated'));
  }
}

async function hashPassword(plain: string): Promise<string> {
  const data = new TextEncoder().encode(`tb_salt_v1:${plain}`);
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const buf = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Fallback deterministic hash for non-subtle test environments
  let h = 2166136261;
  for (let i = 0; i < data.length; i++) {
    h ^= data[i];
    h = Math.imul(h, 16777619);
  }
  return `fnv_${(h >>> 0).toString(16)}`;
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function buildInitialProducts(): AdminProduct[] {
  return PRODUCTS.map((p, idx) => ({
    id: p.id,
    slug: p.id + '-' + p.name.en.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    nameEn: p.name.en,
    nameBn: p.name.bn,
    shortDescEn: p.description.en.slice(0, 140),
    shortDescBn: p.description.bn.slice(0, 140),
    longDescEn: p.description.en,
    longDescBn: p.description.bn,
    categorySlug: p.categorySlug,
    subcategorySlug: p.subcategory,
    craftRegionSlug: p.origin?.slug || 'tangail',
    craftEn: p.origin?.craft?.en || '',
    craftBn: p.origin?.craft?.bn || '',
    techniqueEn: p.origin?.technique?.en || '',
    techniqueBn: p.origin?.technique?.bn || '',
    hoursToMake: p.hoursToMake || 12,
    badges: p.badge ? [p.badge] : [],
    tags: p.tags || [],
    fabricCareEn: p.care?.en || '',
    fabricCareBn: p.care?.bn || '',
    sizeInfoEn: p.dimensions?.en || '',
    sizeInfoBn: p.dimensions?.bn || '',
    price: p.price,
    compareAtPrice: null,
    costPrice: Math.round(p.price * 0.52),
    sku: `TB-${String(idx + 1).padStart(3, '0')}`,
    stockQuantity: idx % 5 === 0 ? 2 : 12,
    stockReserved: 0,
    lowStockThreshold: 3,
    weightGrams: 380,
    isFeatured: Boolean(p.isTopPick),
    isTopPick: Boolean(p.isTopPick),
    limitedDropTotal: p.badge === 'Limited drop' ? 40 : null,
    seoTitleEn: `${p.name.en} | Suto Ghor`,
    seoTitleBn: `${p.name.bn} | সুতো ঘর`,
    seoDescEn: p.description.en.slice(0, 155),
    seoDescBn: p.description.bn.slice(0, 155),
    status: 'published',
    scheduledAt: null,
    images: (p.images || []).map((url, i) => ({
      id: `${p.id}-img-${i}`,
      url,
      altEn: p.alt?.en || p.name.en,
      altBn: p.alt?.bn || p.name.bn,
      focalX: 50,
      focalY: 50,
      isMain: i === 0,
      isHover: i === 1
    })),
    variants: (p.variants || []).map((v, vi) => ({
      id: `${p.id}-v-${vi}`,
      labelEn: v.label.en,
      labelBn: v.label.bn,
      sku: `TB-${String(idx + 1).padStart(3, '0')}-${vi + 1}`,
      priceOverride: null,
      stockQuantity: 6
    }))
  }));
}

export const DEFAULT_SETTINGS: StoreSettings = {
  storeNameEn: 'Suto Ghor',
  storeNameBn: 'সুতো ঘর',
  phone: '+880 1700-000000',
  email: 'orders@sutoghor.com',
  addressEn: 'Dhanmondi, Dhaka, Bangladesh',
  addressBn: 'ধানমন্ডি, ঢাকা, বাংলাদেশ',
  logoUrl: '/favicon.svg',
  faviconUrl: '/favicon.svg',
  currency: 'BDT',
  orderNumberPrefix: 'SG-2026-',
  acceptOrders: true,
  maintenanceMode: false,
  sessionTimeoutHours: 8,
  paymentProviders: {
    cod: { enabled: true, label: 'Cash on Delivery (COD)' },
    bkash: { enabled: false, status: 'not_connected_yet', label: 'bKash' },
    nagad: { enabled: false, status: 'not_connected_yet', label: 'Nagad' },
    card: { enabled: false, status: 'not_connected_yet', label: 'Visa / Mastercard' }
  },
  policies: {
    deliveryEn: '<p>Dhaka 2–3 working days (৳80). Other districts 3–5 working days (৳130). Free over ৳3,000.</p>',
    deliveryBn: '<p>ঢাকা ২–৩ কর্মদিবস (৳৮০)। অন্যান্য জেলা ৩–৫ কর্মদিবস (৳১৩০)। ৳৩,০০০+ বিনামূল্যে।</p>',
    returnsEn: '<p>7-day easy returns and exchanges for unused items with original tags.</p>',
    returnsBn: '<p>মূল ট্যাগসহ অব্যবহৃত পণ্য ৭ দিনের মধ্যে সহজ রিটার্ন বা এক্সচেঞ্জ।</p>',
    privacyEn: '<p>We collect only the details needed to deliver your order and never sell personal data.</p>',
    privacyBn: '<p>শুধু অর্ডার ডেলিভারির জন্য প্রয়োজনীয় তথ্য সংরক্ষণ করা হয়।</p>',
    termsEn: '<p>All Suto Ghor pieces are handmade; natural variations in weave and color are normal.</p>',
    termsBn: '<p>সুতো ঘরের প্রতিটি পণ্য হাতে তৈরি; বুনন ও রঙে সূক্ষ্ম বৈচিত্র্য স্বাভাবিক।</p>'
  }
};

function appendAudit(actorUsername: string, action: string, entityType: string, entityId?: string) {
  const logs = readJson<AuditEntry[]>(KEYS.AUDIT, []);
  logs.unshift({
    id: `aud_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    actorUsername,
    action,
    entityType,
    entityId,
    createdAt: new Date().toISOString()
  });
  writeJson(KEYS.AUDIT, logs.slice(0, 200));
}

// ============================================================================
// AUTH & SESSION MANAGEMENT
// ============================================================================
export function hasAnyOwnerAccount(): boolean {
  if (isSupabaseConfigured()) return true;
  const staff = readJson<StaffMember[]>(KEYS.STAFF, []);
  return staff.some((s) => s.role === 'owner' && s.isActive);
}

export async function createInitialLocalOwner(input: {
  username: string;
  fullName: string;
  password: string;
}): Promise<{ ok: boolean; error?: string }> {
  const parsed = staffCreateSchema.safeParse({
    username: input.username,
    fullName: input.fullName,
    role: 'owner',
    tempPassword: input.password,
    preferredLang: 'bn'
  });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid input' };
  }
  const existing = readJson<StaffMember[]>(KEYS.STAFF, []);
  if (existing.some((s) => s.role === 'owner')) {
    return { ok: false, error: 'Owner account already exists.' };
  }
  const hash = await hashPassword(parsed.data.tempPassword);
  const owner: StaffMember = {
    id: `staff_owner_${Date.now()}`,
    username: parsed.data.username.toLowerCase(),
    fullName: parsed.data.fullName,
    role: 'owner',
    preferredLang: 'bn',
    isActive: true,
    mustChangePassword: false,
    failedLoginAttempts: 0,
    lockedUntil: null,
    totpEnabled: false,
    passwordHash: hash,
    createdAt: new Date().toISOString()
  };
  writeJson(KEYS.STAFF, [owner]);
  appendAudit(owner.username, 'owner_created', 'staff', owner.id);
  return { ok: true };
}

export async function loginAdmin(
  username: string,
  password: string
): Promise<{ ok: boolean; session?: AdminSession; error?: string }> {
  const parsed = loginSchema.safeParse({ username, password });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid credentials' };
  }

  const cleanUser = parsed.data.username.toLowerCase();
  const sb = getSupabaseClient();

  if (sb) {
    // 1. Server-side username resolution & lockout check
    const { data: resolved, error: rpcErr } = await sb.rpc('resolve_staff_login', {
      p_username: cleanUser
    });
    if (rpcErr || !resolved?.ok) {
      await sb.rpc('record_login_attempt', { p_username: cleanUser, p_success: false });
      if (resolved?.error === 'locked') {
        return {
          ok: false,
          error: 'Account temporarily locked after 5 failed attempts. Try again in 15 minutes.'
        };
      }
      return { ok: false, error: 'Invalid username or password.' };
    }

    // 2. Authenticate with Supabase Auth using internal email
    const { data: authData, error: authErr } = await sb.auth.signInWithPassword({
      email: resolved.internal_email || usernameToInternalEmail(cleanUser),
      password: parsed.data.password
    });

    if (authErr || !authData.user) {
      await sb.rpc('record_login_attempt', { p_username: cleanUser, p_success: false });
      return { ok: false, error: 'Invalid username or password.' };
    }

    await sb.rpc('record_login_attempt', { p_username: cleanUser, p_success: true });

    const { data: profile } = await sb
      .from('staff_profiles')
      .select('*')
      .eq('id', authData.user.id)
      .single();

    if (!profile || !profile.is_active) {
      await sb.auth.signOut();
      return { ok: false, error: 'Account is deactivated.' };
    }

    const session: AdminSession = {
      userId: profile.id,
      username: profile.username,
      fullName: profile.full_name,
      role: profile.role,
      preferredLang: profile.preferred_lang || 'bn',
      isActive: profile.is_active,
      mustChangePassword: Boolean(profile.must_change_password),
      totpEnabled: Boolean(profile.totp_enabled),
      lastActivityAt: Date.now()
    };
    writeJson(KEYS.SESSION, session);
    return { ok: true, session };
  }

  // Local preview mode (same lockout, hashing & audit enforcement)
  const staff = readJson<StaffMember[]>(KEYS.STAFF, []);
  const member = staff.find((s) => s.username.toLowerCase() === cleanUser);

  if (!member || !member.isActive) {
    appendAudit(cleanUser, 'login_failed', 'auth');
    return { ok: false, error: 'Invalid username or password.' };
  }

  if (member.lockedUntil && new Date(member.lockedUntil).getTime() > Date.now()) {
    return {
      ok: false,
      error: 'Account temporarily locked after 5 failed attempts. Please wait 15 minutes.'
    };
  }

  const candidateHash = await hashPassword(parsed.data.password);
  if (candidateHash !== member.passwordHash) {
    member.failedLoginAttempts += 1;
    if (member.failedLoginAttempts >= 5) {
      member.lockedUntil = new Date(Date.now() + 15 * 60 * 1000).toISOString();
    }
    writeJson(KEYS.STAFF, staff);
    appendAudit(member.username, 'login_failed', 'auth', member.id);
    return {
      ok: false,
      error:
        member.failedLoginAttempts >= 5
          ? 'Too many failed attempts. Account locked for 15 minutes.'
          : 'Invalid username or password.'
    };
  }

  member.failedLoginAttempts = 0;
  member.lockedUntil = null;
  writeJson(KEYS.STAFF, staff);
  appendAudit(member.username, 'login_success', 'auth', member.id);

  const session: AdminSession = {
    userId: member.id,
    username: member.username,
    fullName: member.fullName,
    role: member.role,
    preferredLang: member.preferredLang,
    isActive: member.isActive,
    mustChangePassword: member.mustChangePassword,
    totpEnabled: member.totpEnabled,
    lastActivityAt: Date.now()
  };
  writeJson(KEYS.SESSION, session);
  return { ok: true, session };
}

export function getActiveSession(): AdminSession | null {
  const session = readJson<AdminSession | null>(KEYS.SESSION, null);
  if (!session) return null;
  const settings = getStoreSettings();
  const timeoutMs = (settings.sessionTimeoutHours || 8) * 60 * 60 * 1000;
  if (Date.now() - session.lastActivityAt > timeoutMs) {
    localStorage.removeItem(KEYS.SESSION);
    return null;
  }
  return session;
}

export function touchSessionActivity(): void {
  const session = readJson<AdminSession | null>(KEYS.SESSION, null);
  if (session) {
    session.lastActivityAt = Date.now();
    writeJson(KEYS.SESSION, session);
  }
}

export async function logoutAdmin(everywhere = false): Promise<void> {
  const sb = getSupabaseClient();
  if (sb) {
    await sb.auth.signOut({ scope: everywhere ? 'global' : 'local' });
  }
  localStorage.removeItem(KEYS.SESSION);
}

export async function changeOwnPassword(
  session: AdminSession,
  newPassword: string
): Promise<{ ok: boolean; error?: string }> {
  const check = strongPasswordSchema.safeParse(newPassword);
  if (!check.success) {
    return { ok: false, error: check.error.issues[0]?.message };
  }
  const sb = getSupabaseClient();
  if (sb) {
    const { error } = await sb.auth.updateUser({ password: newPassword });
    if (error) return { ok: false, error: error.message };
    await sb
      .from('staff_profiles')
      .update({ must_change_password: false })
      .eq('id', session.userId);
  } else {
    const staff = readJson<StaffMember[]>(KEYS.STAFF, []);
    const target = staff.find((s) => s.id === session.userId);
    if (target) {
      target.passwordHash = await hashPassword(newPassword);
      target.mustChangePassword = false;
      writeJson(KEYS.STAFF, staff);
    }
  }
  const updated = { ...session, mustChangePassword: false };
  writeJson(KEYS.SESSION, updated);
  appendAudit(session.username, 'password_changed', 'staff', session.userId);
  return { ok: true };
}

// ============================================================================
// STAFF MANAGEMENT (Owner Only)
// ============================================================================
export function listStaff(session: AdminSession | null): StaffMember[] {
  const auth = assertAuthorized(session, 'staff.manage');
  if (!auth.allowed) return [];
  return readJson<StaffMember[]>(KEYS.STAFF, []);
}

export async function createStaffMember(
  session: AdminSession | null,
  input: {
    username: string;
    fullName: string;
    role: StaffRole;
    tempPassword: string;
    preferredLang?: 'bn' | 'en';
  }
): Promise<{ ok: boolean; status?: number; error?: string }> {
  const auth = assertAuthorized(session, 'staff.manage');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };

  const parsed = staffCreateSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, status: 400, error: parsed.error.issues[0]?.message };
  }

  const staff = readJson<StaffMember[]>(KEYS.STAFF, []);
  if (staff.some((s) => s.username.toLowerCase() === parsed.data.username.toLowerCase())) {
    return { ok: false, status: 409, error: 'Username already exists.' };
  }

  const member: StaffMember = {
    id: `staff_${Date.now()}`,
    username: parsed.data.username.toLowerCase(),
    fullName: parsed.data.fullName,
    role: parsed.data.role,
    preferredLang: parsed.data.preferredLang,
    isActive: true,
    mustChangePassword: true,
    failedLoginAttempts: 0,
    lockedUntil: null,
    totpEnabled: false,
    passwordHash: await hashPassword(parsed.data.tempPassword),
    createdAt: new Date().toISOString()
  };
  writeJson(KEYS.STAFF, [...staff, member]);
  appendAudit(session!.username, 'staff_created', 'staff', member.id);
  return { ok: true, status: 200 };
}

export function updateStaffMember(
  session: AdminSession | null,
  staffId: string,
  patch: Partial<Pick<StaffMember, 'role' | 'isActive' | 'fullName' | 'preferredLang'>>
): { ok: boolean; status?: number; error?: string } {
  const auth = assertAuthorized(session, 'staff.manage');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };
  const staff = readJson<StaffMember[]>(KEYS.STAFF, []);
  const next = staff.map((s) => (s.id === staffId ? { ...s, ...patch } : s));
  writeJson(KEYS.STAFF, next);
  appendAudit(session!.username, 'staff_updated', 'staff', staffId);
  return { ok: true };
}

export function deleteStaffMember(
  session: AdminSession | null,
  staffId: string
): { ok: boolean; status?: number; error?: string } {
  const auth = assertAuthorized(session, 'staff.manage');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };
  if (session?.userId === staffId) {
    return { ok: false, status: 400, error: 'You cannot delete your own account.' };
  }
  const staff = readJson<StaffMember[]>(KEYS.STAFF, []);
  writeJson(
    KEYS.STAFF,
    staff.filter((s) => s.id !== staffId)
  );
  appendAudit(session!.username, 'staff_deleted', 'staff', staffId);
  return { ok: true };
}

// ============================================================================
// PRODUCTS, CATEGORIES, REGIONS & CSV IMPORT
// ============================================================================
export function listAdminProducts(): AdminProduct[] {
  const stored = readJson<AdminProduct[] | null>(KEYS.PRODUCTS, null);
  if (stored && stored.length > 0) return stored;
  const seeded = buildInitialProducts();
  writeJson(KEYS.PRODUCTS, seeded);
  return seeded;
}

export function saveAdminProduct(
  session: AdminSession | null,
  raw: AdminProduct
): { ok: boolean; status?: number; error?: string; product?: AdminProduct } {
  const auth = assertAuthorized(session, 'products.write');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };

  const parsed = productSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, status: 400, error: parsed.error.issues[0]?.message };
  }

  const all = listAdminProducts();
  const existingIdx = all.findIndex((p) => p.id === raw.id);
  const product: AdminProduct = {
    ...raw,
    ...parsed.data,
    id: raw.id || `p${String(all.length + 1).padStart(2, '0')}_${Date.now().toString(36)}`,
    stockReserved: existingIdx >= 0 ? all[existingIdx].stockReserved : 0
  };

  if (existingIdx >= 0) {
    const prevSlug = all[existingIdx].slug;
    if (prevSlug !== product.slug) {
      const redirects = readJson<Array<{ oldSlug: string; newSlug: string; type: string }>>(KEYS.REDIRECTS, []);
      redirects.push({ oldSlug: prevSlug, newSlug: product.slug, type: 'product' });
      writeJson(KEYS.REDIRECTS, redirects);
    }
    all[existingIdx] = product;
    appendAudit(session!.username, 'product_updated', 'product', product.id);
  } else {
    all.unshift(product);
    appendAudit(session!.username, 'product_created', 'product', product.id);
  }

  const saved = writeJson(KEYS.PRODUCTS, all);
  if (!saved) {
    return {
      ok: false,
      status: 507,
      error: 'Browser storage is full. Please remove unused media or upload smaller images.'
    };
  }
  notifyStorefrontProductsUpdated();

  // Persist product & images to Supabase when connected
  syncProductToSupabase(product);

  return { ok: true, product };
}

async function syncProductToSupabase(product: AdminProduct): Promise<void> {
  const sb = getSupabaseClient();
  if (!sb) return;
  try {
    const { error: prodErr } = await sb.from('products').upsert(
      {
        id: product.id,
        slug: product.slug,
        name_en: product.nameEn,
        name_bn: product.nameBn,
        short_desc_en: product.shortDescEn || '',
        short_desc_bn: product.shortDescBn || '',
        long_desc_en: product.longDescEn || '',
        long_desc_bn: product.longDescBn || '',
        category_slug: product.categorySlug,
        subcategory_slug: product.subcategorySlug,
        craft_region_slug: product.craftRegionSlug,
        craft_en: product.craftEn || '',
        craft_bn: product.craftBn || '',
        technique_en: product.techniqueEn || '',
        technique_bn: product.techniqueBn || '',
        hours_to_make: product.hoursToMake || 12,
        badges: product.badges || [],
        tags: product.tags || [],
        fabric_care_en: product.fabricCareEn || '',
        fabric_care_bn: product.fabricCareBn || '',
        size_info_en: product.sizeInfoEn || '',
        size_info_bn: product.sizeInfoBn || '',
        price: product.price,
        compare_at_price: product.compareAtPrice ?? null,
        cost_price: product.costPrice ?? null,
        sku: product.sku || null,
        stock_quantity: product.stockQuantity ?? 10,
        stock_reserved: product.stockReserved ?? 0,
        low_stock_threshold: product.lowStockThreshold ?? 3,
        weight_grams: product.weightGrams ?? 380,
        is_featured: Boolean(product.isFeatured),
        is_top_pick: Boolean(product.isTopPick),
        limited_drop_total: product.limitedDropTotal ?? null,
        seo_title_en: product.seoTitleEn || '',
        seo_title_bn: product.seoTitleBn || '',
        seo_desc_en: product.seoDescEn || '',
        seo_desc_bn: product.seoDescBn || '',
        status: product.status || 'published',
        scheduled_at: product.scheduledAt || null,
        updated_at: new Date().toISOString()
      },
      { onConflict: 'id' }
    );
    if (prodErr) {
      console.error('[Suto Ghor] Failed syncing product to Supabase:', prodErr.message);
      return;
    }

    // Replace product_images rows for this product
    await sb.from('product_images').delete().eq('product_id', product.id);
    if (product.images && product.images.length > 0) {
      const imgRows = product.images.map((img, idx) => ({
        product_id: product.id,
        url: img.url,
        alt_en: img.altEn || product.nameEn,
        alt_bn: img.altBn || product.nameBn,
        focal_x: img.focalX ?? 50,
        focal_y: img.focalY ?? 50,
        sort_order: idx,
        is_main: Boolean(img.isMain),
        is_hover: Boolean(img.isHover)
      }));
      const { error: imgErr } = await sb.from('product_images').insert(imgRows);
      if (imgErr) {
        console.error('[Suto Ghor] Failed syncing product images to Supabase:', imgErr.message);
      }
    }
  } catch (err) {
    console.error('[Suto Ghor] Supabase product sync error:', err);
  }
}

export async function syncProductsFromSupabase(): Promise<AdminProduct[]> {
  const local = listAdminProducts();
  const sb = getSupabaseClient();
  if (!sb) return local;

  try {
    const [{ data: dbProducts, error: pErr }, { data: dbImages, error: iErr }] = await Promise.all([
      sb.from('products').select('*'),
      sb.from('product_images').select('*').order('sort_order', { ascending: true })
    ]);

    if (pErr || !dbProducts || dbProducts.length === 0) {
      return local;
    }

    const imagesByProduct = new Map<string, AdminProduct['images']>();
    if (!iErr && Array.isArray(dbImages)) {
      for (const row of dbImages as Array<Record<string, unknown>>) {
        const pid = String(row.product_id || '');
        if (!pid) continue;
        const list = imagesByProduct.get(pid) || [];
        list.push({
          id: String(row.id || `${pid}-img-${list.length}`),
          url: String(row.url || ''),
          altEn: String(row.alt_en || ''),
          altBn: String(row.alt_bn || ''),
          focalX: typeof row.focal_x === 'number' ? row.focal_x : 50,
          focalY: typeof row.focal_y === 'number' ? row.focal_y : 50,
          isMain: Boolean(row.is_main),
          isHover: Boolean(row.is_hover)
        });
        imagesByProduct.set(pid, list);
      }
    }

    const localById = new Map<string, AdminProduct>(local.map((p) => [p.id, p]));
    const mergedById = new Map<string, AdminProduct>(local.map((p) => [p.id, p]));

    for (const row of dbProducts as Array<Record<string, unknown>>) {
      const id = String(row.id || '');
      if (!id) continue;
      const existing = localById.get(id);
      const dbImgs = imagesByProduct.get(id);

      mergedById.set(id, {
        id,
        slug: String(row.slug || existing?.slug || id),
        nameEn: String(row.name_en || existing?.nameEn || ''),
        nameBn: String(row.name_bn || existing?.nameBn || ''),
        shortDescEn: String(row.short_desc_en ?? existing?.shortDescEn ?? ''),
        shortDescBn: String(row.short_desc_bn ?? existing?.shortDescBn ?? ''),
        longDescEn: String(row.long_desc_en ?? existing?.longDescEn ?? ''),
        longDescBn: String(row.long_desc_bn ?? existing?.longDescBn ?? ''),
        categorySlug: String(row.category_slug || existing?.categorySlug || 'sarees'),
        subcategorySlug: String(row.subcategory_slug || existing?.subcategorySlug || ''),
        craftRegionSlug: String(row.craft_region_slug || existing?.craftRegionSlug || 'tangail'),
        craftEn: String(row.craft_en ?? existing?.craftEn ?? ''),
        craftBn: String(row.craft_bn ?? existing?.craftBn ?? ''),
        techniqueEn: String(row.technique_en ?? existing?.techniqueEn ?? ''),
        techniqueBn: String(row.technique_bn ?? existing?.techniqueBn ?? ''),
        hoursToMake: typeof row.hours_to_make === 'number' ? row.hours_to_make : existing?.hoursToMake ?? 12,
        badges: Array.isArray(row.badges) ? (row.badges as string[]) : existing?.badges ?? [],
        tags: Array.isArray(row.tags) ? (row.tags as string[]) : existing?.tags ?? [],
        fabricCareEn: String(row.fabric_care_en ?? existing?.fabricCareEn ?? ''),
        fabricCareBn: String(row.fabric_care_bn ?? existing?.fabricCareBn ?? ''),
        sizeInfoEn: String(row.size_info_en ?? existing?.sizeInfoEn ?? ''),
        sizeInfoBn: String(row.size_info_bn ?? existing?.sizeInfoBn ?? ''),
        price: typeof row.price === 'number' ? row.price : existing?.price ?? 0,
        compareAtPrice: (row.compare_at_price as number | null) ?? existing?.compareAtPrice ?? null,
        costPrice: (row.cost_price as number | null) ?? existing?.costPrice ?? null,
        sku: String(row.sku ?? existing?.sku ?? ''),
        stockQuantity: typeof row.stock_quantity === 'number' ? row.stock_quantity : existing?.stockQuantity ?? 10,
        stockReserved: typeof row.stock_reserved === 'number' ? row.stock_reserved : existing?.stockReserved ?? 0,
        lowStockThreshold: typeof row.low_stock_threshold === 'number' ? row.low_stock_threshold : existing?.lowStockThreshold ?? 3,
        weightGrams: typeof row.weight_grams === 'number' ? row.weight_grams : existing?.weightGrams ?? 380,
        isFeatured: typeof row.is_featured === 'boolean' ? row.is_featured : existing?.isFeatured ?? false,
        isTopPick: typeof row.is_top_pick === 'boolean' ? row.is_top_pick : existing?.isTopPick ?? false,
        limitedDropTotal: (row.limited_drop_total as number | null) ?? existing?.limitedDropTotal ?? null,
        seoTitleEn: String(row.seo_title_en ?? existing?.seoTitleEn ?? ''),
        seoTitleBn: String(row.seo_title_bn ?? existing?.seoTitleBn ?? ''),
        seoDescEn: String(row.seo_desc_en ?? existing?.seoDescEn ?? ''),
        seoDescBn: String(row.seo_desc_bn ?? existing?.seoDescBn ?? ''),
        status: (row.status as AdminProduct['status']) || existing?.status || 'published',
        scheduledAt: (row.scheduled_at as string | null) ?? existing?.scheduledAt ?? null,
        images: dbImgs && dbImgs.length > 0 ? dbImgs : existing?.images ?? [],
        variants: existing?.variants ?? []
      });
    }

    const merged = Array.from(mergedById.values());
    writeJson(KEYS.PRODUCTS, merged);
    notifyStorefrontProductsUpdated();
    return merged;
  } catch {
    return local;
  }
}

export function deleteAdminProducts(
  session: AdminSession | null,
  ids: string[]
): { ok: boolean; status?: number; error?: string } {
  const auth = assertAuthorized(session, 'products.delete');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };
  const remaining = listAdminProducts().filter((p) => !ids.includes(p.id));
  writeJson(KEYS.PRODUCTS, remaining);
  const deleted = readJson<string[]>(KEYS.DELETED_PRODUCTS, []);
  writeJson(KEYS.DELETED_PRODUCTS, Array.from(new Set([...deleted, ...ids])));
  notifyStorefrontProductsUpdated();
  appendAudit(session!.username, 'products_deleted', 'product', ids.join(','));

  const sb = getSupabaseClient();
  if (sb && ids.length > 0) {
    sb.from('products')
      .delete()
      .in('id', ids)
      .then(() => {
        // synced
      });
  }

  return { ok: true };
}

export function bulkUpdateAdminProducts(
  session: AdminSession | null,
  ids: string[],
  action: {
    status?: AdminProduct['status'];
    categorySlug?: string;
    pricePercentDelta?: number;
    addTag?: string;
  }
): { ok: boolean; status?: number; error?: string } {
  const auth = assertAuthorized(session, 'products.write');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };
  const next = listAdminProducts().map((p) => {
    if (!ids.includes(p.id)) return p;
    const updated = { ...p };
    if (action.status) updated.status = action.status;
    if (action.categorySlug) updated.categorySlug = action.categorySlug;
    if (typeof action.pricePercentDelta === 'number' && action.pricePercentDelta !== 0) {
      updated.price = Math.max(1, Math.round(p.price * (1 + action.pricePercentDelta / 100)));
    }
    if (action.addTag && !updated.tags.includes(action.addTag)) {
      updated.tags = [...updated.tags, action.addTag];
    }
    return updated;
  });
  writeJson(KEYS.PRODUCTS, next);
  notifyStorefrontProductsUpdated();
  appendAudit(session!.username, 'products_bulk_updated', 'product', ids.join(','));
  return { ok: true };
}

/**
 * Atomic CSV import: validates EVERY row before writing anything (never half-imports).
 */
export function validateAndImportProductsCsv(
  session: AdminSession | null,
  csvText: string
): { ok: boolean; importedCount: number; errors: Array<{ row: number; message: string }> } {
  const auth = assertAuthorized(session, 'products.write');
  if (!auth.allowed) {
    return { ok: false, importedCount: 0, errors: [{ row: 0, message: auth.message }] };
  }

  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) {
    return { ok: false, importedCount: 0, errors: [{ row: 1, message: 'CSV must include a header row and at least one product row.' }] };
  }

  const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());
  const errors: Array<{ row: number; message: string }> = [];
  const validProducts: AdminProduct[] = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',').map((c) => c.trim().replace(/^"|"$/g, ''));
    const record: Record<string, string> = {};
    headers.forEach((h, idx) => {
      record[h] = cols[idx] ?? '';
    });

    const parsed = productCsvRowSchema.safeParse(record);
    if (!parsed.success) {
      errors.push({
        row: i + 1,
        message: parsed.error.issues.map((iss) => `${iss.path.join('.')}: ${iss.message}`).join('; ')
      });
    } else {
      const d = parsed.data;
      validProducts.push({
        id: `csv_${d.sku.toLowerCase().replace(/[^a-z0-9]/g, '')}_${i}`,
        slug: `${d.sku.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${d.name_en.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        nameEn: d.name_en,
        nameBn: d.name_bn,
        shortDescEn: '',
        shortDescBn: '',
        longDescEn: '',
        longDescBn: '',
        categorySlug: d.category_slug,
        subcategorySlug: d.subcategory_slug,
        craftRegionSlug: d.craft_region_slug,
        craftEn: '',
        craftBn: '',
        techniqueEn: '',
        techniqueBn: '',
        hoursToMake: 12,
        badges: ['Handmade'],
        tags: [],
        fabricCareEn: '',
        fabricCareBn: '',
        sizeInfoEn: '',
        sizeInfoBn: '',
        price: d.price,
        compareAtPrice: null,
        costPrice: null,
        sku: d.sku,
        stockQuantity: d.stock_quantity,
        stockReserved: 0,
        lowStockThreshold: 3,
        weightGrams: 350,
        isFeatured: false,
        isTopPick: false,
        limitedDropTotal: null,
        seoTitleEn: d.name_en,
        seoTitleBn: d.name_bn,
        seoDescEn: '',
        seoDescBn: '',
        status: d.status,
        scheduledAt: null,
        images: [{ id: `img_${i}`, url: '/images/products/p01-1.svg', altEn: d.name_en, altBn: d.name_bn, focalX: 50, focalY: 50, isMain: true, isHover: false }],
        variants: []
      });
    }
  }

  if (errors.length > 0) {
    return { ok: false, importedCount: 0, errors };
  }

  const current = listAdminProducts();
  writeJson(KEYS.PRODUCTS, [...validProducts, ...current]);
  notifyStorefrontProductsUpdated();
  appendAudit(session!.username, 'products_csv_imported', 'product', String(validProducts.length));
  return { ok: true, importedCount: validProducts.length, errors: [] };
}

export function listCategories(): CategoryRecord[] {
  const stored = readJson<CategoryRecord[] | null>(KEYS.CATEGORIES, null);
  if (stored && stored.length > 0) return stored;
  const seeded = CATEGORIES.map((c, idx) => ({
    slug: c.slug,
    nameEn: c.name.en,
    nameBn: c.name.bn,
    descriptionEn: c.description.en,
    descriptionBn: c.description.bn,
    illustrationType: c.illustrationType,
    sortOrder: idx
  }));
  writeJson(KEYS.CATEGORIES, seeded);
  return seeded;
}

export function saveCategories(session: AdminSession | null, categories: CategoryRecord[], oldSlug?: string, newSlug?: string) {
  const auth = assertAuthorized(session, 'categories.write');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };
  if (oldSlug && newSlug && oldSlug !== newSlug) {
    const redirects = readJson<Array<{ oldSlug: string; newSlug: string; type: string }>>(KEYS.REDIRECTS, []);
    redirects.push({ oldSlug, newSlug, type: 'category' });
    writeJson(KEYS.REDIRECTS, redirects);
  }
  writeJson(KEYS.CATEGORIES, categories);
  appendAudit(session!.username, 'categories_updated', 'category');
  return { ok: true };
}

export function listRegions(): RegionRecord[] {
  const stored = readJson<RegionRecord[] | null>(KEYS.REGIONS, null);
  if (stored && stored.length > 0) return stored;
  const seeded = CRAFT_REGIONS.map((r, idx) => ({
    slug: r.slug,
    nameEn: r.regionName.en,
    nameBn: r.regionName.bn,
    craftEn: r.craft.en,
    craftBn: r.craft.bn,
    techniqueEn: r.technique.en,
    techniqueBn: r.technique.bn,
    sortOrder: idx
  }));
  writeJson(KEYS.REGIONS, seeded);
  return seeded;
}

export function saveRegions(session: AdminSession | null, regions: RegionRecord[]) {
  const auth = assertAuthorized(session, 'categories.write');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };
  writeJson(KEYS.REGIONS, regions);
  appendAudit(session!.username, 'regions_updated', 'craft_region');
  return { ok: true };
}

// ============================================================================
// MEDIA LIBRARY
// ============================================================================
export function listMediaAssets(): MediaAsset[] {
  const stored = readJson<MediaAsset[] | null>(KEYS.MEDIA, null);
  if (stored && stored.length > 0) return stored;
  const seeded: MediaAsset[] = PRODUCTS.slice(0, 8).map((p, idx) => ({
    id: `med_${p.id}`,
    filename: `${p.id}-1.svg`,
    folder: p.categorySlug,
    url: p.images[0],
    mimeType: 'image/svg+xml',
    sizeBytes: 3400,
    width: 400,
    height: 500,
    altEn: p.alt.en,
    altBn: p.alt.bn,
    responsiveWidths: [320, 640, 1024],
    usageCount: idx < 3 ? 2 : 0,
    createdAt: new Date().toISOString()
  }));
  writeJson(KEYS.MEDIA, seeded);
  return seeded;
}

export function addMediaAsset(session: AdminSession | null, asset: MediaAsset) {
  const auth = assertAuthorized(session, 'media.write');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };
  const all = listMediaAssets();
  writeJson(KEYS.MEDIA, [asset, ...all]);
  appendAudit(session!.username, 'media_uploaded', 'media', asset.id);
  return { ok: true };
}

export function updateMediaAsset(
  session: AdminSession | null,
  id: string,
  patch: Partial<Pick<MediaAsset, 'filename' | 'altEn' | 'altBn' | 'folder' | 'usageCount'>>
) {
  const auth = assertAuthorized(session, 'media.write');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };
  const all = listMediaAssets();
  const next = all.map((m) => (m.id === id ? { ...m, ...patch } : m));
  writeJson(KEYS.MEDIA, next);
  appendAudit(session!.username, 'media_updated', 'media', id);
  return { ok: true };
}

export function deleteMediaAsset(session: AdminSession | null, id: string) {
  const auth = assertAuthorized(session, 'media.delete');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };
  const all = listMediaAssets();
  const target = all.find((m) => m.id === id);
  if (target && target.usageCount > 0) {
    return {
      ok: false,
      status: 409,
      error: `Cannot delete "${target.filename}" because it is used in ${target.usageCount} place(s).`
    };
  }
  writeJson(
    KEYS.MEDIA,
    all.filter((m) => m.id !== id)
  );
  appendAudit(session!.username, 'media_deleted', 'media', id);
  return { ok: true };
}

// ============================================================================
// ORDERS, STOCK RESERVATION & PUBLIC TRACKING
// ============================================================================
export function listOrders(session: AdminSession | null): OrderRecord[] {
  const auth = assertAuthorized(session, 'orders.read');
  if (!auth.allowed) return [];
  return readJson<OrderRecord[]>(KEYS.ORDERS, []);
}

export async function createStorefrontOrder(payload: {
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  district: string;
  address: string;
  customerNote?: string;
  paymentMethod?: 'cod' | 'bkash' | 'nagad' | 'card';
  utmSource?: string;
  discountAmount?: number;
  deliveryCharge?: number;
  source?: OrderRecord['source'];
  items: OrderItemRecord[];
}): Promise<{ ok: boolean; order?: OrderRecord; error?: string }> {
  const settings = getStoreSettings();
  if (!settings.acceptOrders && payload.source !== 'manual_phone' && payload.source !== 'manual_facebook') {
    return { ok: false, error: 'Orders are currently paused by the store.' };
  }

  const parsed = storefrontOrderSchema.safeParse(payload);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid order details.' };
  }

  // Atomic stock reservation check across all items
  const products = listAdminProducts();
  const updatedProducts = [...products];
  for (const item of parsed.data.items) {
    const idx = updatedProducts.findIndex((p) => p.id === item.productId);
    if (idx >= 0) {
      try {
        const nextStock = reserveStock(
          {
            stockQuantity: updatedProducts[idx].stockQuantity,
            stockReserved: updatedProducts[idx].stockReserved
          },
          item.quantity
        );
        updatedProducts[idx] = {
          ...updatedProducts[idx],
          stockQuantity: nextStock.stockQuantity,
          stockReserved: nextStock.stockReserved
        };
      } catch (err) {
        return {
          ok: false,
          error: `${item.productNameEn}: ${(err as Error).message}`
        };
      }
    }
  }

  const subtotal = parsed.data.items.reduce(
    (sum, it) => sum + it.unitPrice * it.quantity,
    0
  );
  const discountAmount = Math.max(0, payload.discountAmount || 0);
  const deliveryCharge = Math.max(0, payload.deliveryCharge ?? (subtotal >= 3000 ? 0 : 80));
  const total = Math.max(0, subtotal - discountAmount + deliveryCharge);

  const orderNumber = `${settings.orderNumberPrefix}${Math.floor(1000 + Math.random() * 9000)}`;
  const now = new Date().toISOString();

  const order: OrderRecord = {
    id: `ord_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    orderNumber,
    source: payload.source || 'storefront',
    customerName: parsed.data.customerName,
    customerPhone: parsed.data.customerPhone,
    customerEmail: parsed.data.customerEmail || undefined,
    district: parsed.data.district,
    address: parsed.data.address,
    customerNote: parsed.data.customerNote,
    internalNote: '',
    utmSource: parsed.data.utmSource,
    items: parsed.data.items,
    subtotal,
    discountAmount,
    deliveryCharge,
    total,
    paymentMethod: parsed.data.paymentMethod,
    paymentStatus: parsed.data.paymentMethod === 'cod' ? 'cod_pending' : 'unpaid',
    status: 'pending',
    courierName: '',
    trackingNumber: '',
    timeline: [
      {
        fromStatus: null,
        toStatus: 'pending',
        actorUsername: payload.source === 'storefront' || !payload.source ? 'customer' : 'staff',
        note: 'Order placed and stock reserved.',
        createdAt: now
      }
    ],
    createdAt: now,
    updatedAt: now
  };

  writeJson(KEYS.PRODUCTS, updatedProducts);
  const orders = readJson<OrderRecord[]>(KEYS.ORDERS, []);
  writeJson(KEYS.ORDERS, [order, ...orders]);

  // Notify store email via adapter
  await emailAdapter.send({
    to: settings.email,
    subject: `New Suto Ghor Order ${order.orderNumber} (৳${order.total})`,
    text: `New order ${order.orderNumber} from ${order.customerName} (${order.district}) for ৳${order.total}.`
  });

  return { ok: true, order };
}

export function transitionOrderStatus(
  session: AdminSession | null,
  orderId: string,
  newStatus: OrderStatus,
  opts: {
    note?: string;
    courierName?: string;
    trackingNumber?: string;
    restock?: boolean;
    refundAmount?: number;
    refundMethod?: string;
  } = {}
): { ok: boolean; status?: number; error?: string; order?: OrderRecord } {
  const auth = assertAuthorized(session, 'orders.write');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };

  const orders = readJson<OrderRecord[]>(KEYS.ORDERS, []);
  const idx = orders.findIndex((o) => o.id === orderId);
  if (idx === -1) return { ok: false, status: 404, error: 'Order not found.' };

  const order = orders[idx];
  if (!canTransitionOrderStatus(order.status, newStatus)) {
    return {
      ok: false,
      status: 400,
      error: `Invalid status transition from "${order.status}" to "${newStatus}".`
    };
  }

  // Stock transitions: reduce on shipped, restore on cancel/return if requested
  const products = listAdminProducts();
  let stockChanged = false;
  const wasShipped = ['shipped', 'out_for_delivery', 'delivered', 'return_requested', 'returned'].includes(
    order.status
  );

  if (newStatus === 'shipped' && !wasShipped) {
    order.items.forEach((item) => {
      const pIdx = products.findIndex((p) => p.id === item.productId);
      if (pIdx >= 0) {
        const next = commitShippedStock(
          { stockQuantity: products[pIdx].stockQuantity, stockReserved: products[pIdx].stockReserved },
          item.quantity
        );
        products[pIdx] = { ...products[pIdx], ...next };
        stockChanged = true;
      }
    });
  } else if ((newStatus === 'cancelled' || newStatus === 'returned') && opts.restock !== false) {
    order.items.forEach((item) => {
      const pIdx = products.findIndex((p) => p.id === item.productId);
      if (pIdx >= 0) {
        const next = restoreStock(
          { stockQuantity: products[pIdx].stockQuantity, stockReserved: products[pIdx].stockReserved },
          item.quantity,
          wasShipped
        );
        products[pIdx] = { ...products[pIdx], ...next };
        stockChanged = true;
      }
    });
  }

  if (stockChanged) {
    writeJson(KEYS.PRODUCTS, products);
  }

  const now = new Date().toISOString();
  const updated: OrderRecord = {
    ...order,
    status: newStatus,
    courierName: opts.courierName ?? order.courierName,
    trackingNumber: opts.trackingNumber ?? order.trackingNumber,
    paymentStatus:
      newStatus === 'delivered' && order.paymentMethod === 'cod'
        ? 'cod_collected'
        : newStatus === 'refunded'
        ? 'refunded'
        : order.paymentStatus,
    cancelReason: newStatus === 'cancelled' ? opts.note || order.cancelReason : order.cancelReason,
    returnReason: newStatus === 'return_requested' ? opts.note || order.returnReason : order.returnReason,
    refundAmount: opts.refundAmount ?? order.refundAmount,
    refundMethod: opts.refundMethod ?? order.refundMethod,
    updatedAt: now,
    timeline: [
      ...order.timeline,
      {
        fromStatus: order.status,
        toStatus: newStatus,
        actorUsername: session!.username,
        note: opts.note || `Status updated to ${newStatus}`,
        createdAt: now
      }
    ]
  };

  orders[idx] = updated;
  writeJson(KEYS.ORDERS, orders);
  appendAudit(session!.username, `order_${newStatus}`, 'order', order.orderNumber);
  return { ok: true, order: updated };
}

export function updateOrderDetails(
  session: AdminSession | null,
  orderId: string,
  patch: Partial<Pick<OrderRecord, 'address' | 'district' | 'courierName' | 'trackingNumber' | 'internalNote' | 'customerNote' | 'paymentStatus'>>
): { ok: boolean; status?: number; error?: string } {
  const auth = assertAuthorized(session, 'orders.write');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };
  const orders = readJson<OrderRecord[]>(KEYS.ORDERS, []);
  const next = orders.map((o) =>
    o.id === orderId ? { ...o, ...patch, updatedAt: new Date().toISOString() } : o
  );
  writeJson(KEYS.ORDERS, next);
  appendAudit(session!.username, 'order_edited', 'order', orderId);
  return { ok: true };
}

/**
 * Rate-limited public order tracking: returns ONLY order number, status, timeline, and item names/qty.
 * Never exposes customer address, email, or phone.
 */
export async function trackOrderPublic(orderNumber: string, phone: string): Promise<{
  ok: boolean;
  error?: string;
  result?: {
    orderNumber: string;
    status: OrderStatus;
    courierName?: string;
    trackingNumber?: string;
    createdAt: string;
    timeline: OrderRecord['timeline'];
    items: Array<{ productNameEn: string; productNameBn: string; quantity: number }>;
  };
}> {
  // Client-side rate limit (max 10 lookups per minute)
  const now = Date.now();
  const attempts = readJson<number[]>(KEYS.TRACK_RL, []).filter((t) => now - t < 60_000);
  if (attempts.length >= 10) {
    return { ok: false, error: 'Too many tracking requests. Please wait a minute and try again.' };
  }
  writeJson(KEYS.TRACK_RL, [...attempts, now]);

  const sb = getSupabaseClient();
  if (sb) {
    const { data, error } = await sb.rpc('track_order_public', {
      p_order_number: orderNumber,
      p_phone: phone
    });
    if (error || !data?.ok) {
      return { ok: false, error: 'No matching order found for that order number and phone.' };
    }
    return {
      ok: true,
      result: {
        orderNumber: data.order_number,
        status: data.status,
        courierName: data.courier_name,
        trackingNumber: data.tracking_number,
        createdAt: data.created_at,
        timeline: (data.timeline || []).map((t: Record<string, string>) => ({
          fromStatus: null,
          toStatus: t.to_status as OrderStatus,
          actorUsername: '',
          note: t.note,
          createdAt: t.created_at
        })),
        items: (data.items || []).map((it: Record<string, unknown>) => ({
          productNameEn: String(it.product_name_en || ''),
          productNameBn: String(it.product_name_bn || ''),
          quantity: Number(it.quantity || 1)
        }))
      }
    };
  }

  const cleanNum = orderNumber.trim().toUpperCase();
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const orders = readJson<OrderRecord[]>(KEYS.ORDERS, []);
  const match = orders.find(
    (o) =>
      o.orderNumber.toUpperCase() === cleanNum &&
      o.customerPhone.replace(/[^0-9]/g, '') === cleanPhone
  );

  if (!match) {
    return { ok: false, error: 'No matching order found for that order number and phone.' };
  }

  return {
    ok: true,
    result: {
      orderNumber: match.orderNumber,
      status: match.status,
      courierName: match.courierName,
      trackingNumber: match.trackingNumber,
      createdAt: match.createdAt,
      timeline: match.timeline,
      items: match.items.map((it) => ({
        productNameEn: it.productNameEn,
        productNameBn: it.productNameBn,
        quantity: it.quantity
      }))
    }
  };
}

// ============================================================================
// STORE SETTINGS & AUDIT LOGS
// ============================================================================
export function getStoreSettings(): StoreSettings {
  const stored = readJson<Partial<StoreSettings> | null>(KEYS.SETTINGS, null);
  if (!stored || typeof stored !== 'object') return DEFAULT_SETTINGS;
  return {
    ...DEFAULT_SETTINGS,
    ...stored,
    paymentProviders: {
      cod: { ...DEFAULT_SETTINGS.paymentProviders.cod, ...(stored.paymentProviders?.cod || {}) },
      bkash: { ...DEFAULT_SETTINGS.paymentProviders.bkash, ...(stored.paymentProviders?.bkash || {}) },
      nagad: { ...DEFAULT_SETTINGS.paymentProviders.nagad, ...(stored.paymentProviders?.nagad || {}) },
      card: { ...DEFAULT_SETTINGS.paymentProviders.card, ...(stored.paymentProviders?.card || {}) }
    },
    policies: {
      ...DEFAULT_SETTINGS.policies,
      ...(stored.policies || {})
    }
  };
}

export async function syncStoreSettingsFromSupabase(): Promise<StoreSettings> {
  const current = getStoreSettings();
  const sb = getSupabaseClient();
  if (!sb) return current;
  try {
    const { data, error } = await sb.from('store_settings').select('*').eq('id', 1).maybeSingle();
    if (error || !data) return current;
    const merged: StoreSettings = {
      ...current,
      storeNameEn: data.store_name_en || current.storeNameEn,
      storeNameBn: data.store_name_bn || current.storeNameBn,
      phone: data.phone || current.phone,
      email: data.email || current.email,
      addressEn: data.address_en || current.addressEn,
      addressBn: data.address_bn || current.addressBn,
      orderNumberPrefix: data.order_number_prefix || current.orderNumberPrefix,
      acceptOrders: typeof data.accept_orders === 'boolean' ? data.accept_orders : current.acceptOrders,
      maintenanceMode: typeof data.maintenance_mode === 'boolean' ? data.maintenance_mode : current.maintenanceMode,
      sessionTimeoutHours:
        typeof data.session_timeout_hours === 'number' ? data.session_timeout_hours : current.sessionTimeoutHours,
      policies: {
        ...current.policies,
        ...(data.policies && typeof data.policies === 'object' ? data.policies : {})
      }
    };
    writeJson(KEYS.SETTINGS, merged);
    return merged;
  } catch {
    return current;
  }
}

export function saveStoreSettings(
  session: AdminSession | null,
  next: StoreSettings
): { ok: boolean; status?: number; error?: string } {
  const auth = assertAuthorized(session, 'settings.basic');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };

  const current = getStoreSettings();
  const dangerChanged =
    current.acceptOrders !== next.acceptOrders ||
    current.maintenanceMode !== next.maintenanceMode;
  if (dangerChanged) {
    const ownerAuth = assertAuthorized(session, 'settings.danger_zone');
    if (!ownerAuth.allowed) {
      return { ok: false, status: ownerAuth.status, error: 'Only Owner can change store availability switches.' };
    }
  }

  const parsed = storeSettingsSchema.safeParse(next);
  if (!parsed.success) {
    return { ok: false, status: 400, error: parsed.error.issues[0]?.message };
  }

  const sanitized: StoreSettings = {
    ...next,
    policies: {
      deliveryEn: sanitizeRichText(next.policies.deliveryEn),
      deliveryBn: sanitizeRichText(next.policies.deliveryBn),
      returnsEn: sanitizeRichText(next.policies.returnsEn),
      returnsBn: sanitizeRichText(next.policies.returnsBn),
      privacyEn: sanitizeRichText(next.policies.privacyEn),
      privacyBn: sanitizeRichText(next.policies.privacyBn),
      termsEn: sanitizeRichText(next.policies.termsEn),
      termsBn: sanitizeRichText(next.policies.termsBn)
    }
  };

  writeJson(KEYS.SETTINGS, sanitized);
  appendAudit(session!.username, 'settings_updated', 'settings', '1');

  // Sync to Supabase store_settings when connected
  const sb = getSupabaseClient();
  if (sb) {
    sb.from('store_settings')
      .update({
        store_name_en: sanitized.storeNameEn,
        store_name_bn: sanitized.storeNameBn,
        phone: sanitized.phone,
        email: sanitized.email,
        address_en: sanitized.addressEn,
        address_bn: sanitized.addressBn,
        order_number_prefix: sanitized.orderNumberPrefix,
        accept_orders: sanitized.acceptOrders,
        maintenance_mode: sanitized.maintenanceMode,
        session_timeout_hours: sanitized.sessionTimeoutHours,
        policies: sanitized.policies,
        updated_at: new Date().toISOString()
      })
      .eq('id', 1)
      .then(() => {
        // synced
      });
  }

  return { ok: true };
}

export function listAuditLogs(session: AdminSession | null): AuditEntry[] {
  const auth = assertAuthorized(session, 'audit.read');
  if (!auth.allowed) return [];
  return readJson<AuditEntry[]>(KEYS.AUDIT, []);
}

export function isProductOutOfStock(productId: string): boolean {
  const stored = readJson<AdminProduct[] | null>(KEYS.PRODUCTS, null);
  if (!stored) return false;
  const p = stored.find((item) => item.id === productId);
  if (!p) return false;
  return getAvailableStock({ stockQuantity: p.stockQuantity, stockReserved: p.stockReserved }) <= 0;
}
