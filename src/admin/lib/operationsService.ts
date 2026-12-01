import { ALL_DISTRICTS, DELIVERY_TIERS, FREE_DELIVERY_THRESHOLD } from '../../data/deliveryDistricts';
import { SAMPLE_REVIEWS } from '../../data/products';
import {
  type AdminSession,
  type OrderRecord,
  listOrders,
  listAdminProducts,
  listAuditLogs,
  getStoreSettings
} from './adminDataService';
import { assertAuthorized } from './permissions';
import { emailAdapter } from './emailAdapter';

// ============================================================================
// TYPES
// ============================================================================
export interface CustomerProfile {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  district: string;
  address: string;
  ordersCount: number;
  totalSpent: number;
  notes: string;
  tags: string[];
  isAnonymized: boolean;
  lastOrderAt: string;
}

export interface CouponRecord {
  id: string;
  code: string;
  type: 'percent' | 'fixed' | 'free_delivery';
  value: number;
  minSpend: number;
  startDate: string;
  endDate: string;
  usageLimit: number | null;
  usedCount: number;
  applicableCategory: string;
  firstOrderOnly: boolean;
  isActive: boolean;
}

export interface DeliveryZoneRecord {
  districtId: string;
  divisionEn: string;
  divisionBn: string;
  districtEn: string;
  districtBn: string;
  charge: number;
  minDays: number;
  maxDays: number;
  freeThreshold: number;
  codAvailable: boolean;
}

export interface ReviewRecord {
  id: string;
  productId: string;
  reviewerName: string;
  city: string;
  rating: number;
  commentEn: string;
  commentBn: string;
  status: 'pending' | 'approved' | 'rejected';
  adminReply: string;
  pinnedHomepage: boolean;
  createdAt: string;
}

export interface InboxMessageRecord {
  id: string;
  senderName: string;
  contact: string;
  type: 'contact' | 'gift_enquiry';
  subject: string;
  body: string;
  status: 'new' | 'in_progress' | 'resolved';
  internalNote: string;
  createdAt: string;
}

export interface ShortLinkRecord {
  id: string;
  slug: string;
  destinationPath: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmContent: string;
  utmTerm: string;
  clickCount: number;
  createdAt: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  firstName: string;
  status: 'subscribed' | 'unsubscribed';
  createdAt: string;
}

export interface EmailTemplateRecord {
  key: 'order_confirmation' | 'shipped' | 'delivered' | 'cancelled' | 'refund_issued' | 'password_reset';
  label: string;
  subjectEn: string;
  subjectBn: string;
  bodyEn: string;
  bodyBn: string;
}

const OP_KEYS = {
  CUSTOMER_META: 'sutoghor_op_customer_meta_v1',
  COUPONS: 'sutoghor_op_coupons_v1',
  ZONES: 'sutoghor_op_zones_v1',
  REVIEWS: 'sutoghor_op_reviews_v1',
  MESSAGES: 'sutoghor_op_messages_v1',
  LINKS: 'sutoghor_op_short_links_v1',
  SUBSCRIBERS: 'sutoghor_op_subscribers_v1',
  EMAIL_TEMPLATES: 'sutoghor_op_email_templates_v1',
  ORDERS: 'sutoghor_admin_orders_v1'
};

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

// ============================================================================
// 1. CUSTOMERS & PRIVACY TOOLS
// ============================================================================
export function listCustomers(session: AdminSession | null): CustomerProfile[] {
  const auth = assertAuthorized(session, 'customers.read');
  if (!auth.allowed) return [];

  const orders = listOrders(session);
  const metaMap = readJson<Record<string, { notes: string; tags: string[]; isAnonymized?: boolean }>>(
    OP_KEYS.CUSTOMER_META,
    {}
  );

  const byPhone = new Map<string, CustomerProfile>();
  for (const ord of orders) {
    const phoneKey = ord.customerPhone.replace(/[^0-9]/g, '') || ord.customerPhone;
    const meta = metaMap[phoneKey] || { notes: '', tags: [], isAnonymized: false };
    const existing = byPhone.get(phoneKey);
    if (existing) {
      existing.ordersCount += 1;
      existing.totalSpent += ord.total;
      if (ord.createdAt > existing.lastOrderAt) existing.lastOrderAt = ord.createdAt;
    } else {
      byPhone.set(phoneKey, {
        id: phoneKey,
        fullName: meta.isAnonymized ? 'Anonymized Customer' : ord.customerName,
        phone: meta.isAnonymized ? 'REDACTED' : ord.customerPhone,
        email: meta.isAnonymized ? '' : ord.customerEmail || '',
        district: ord.district,
        address: meta.isAnonymized ? 'REDACTED' : ord.address,
        ordersCount: 1,
        totalSpent: ord.total,
        notes: meta.notes,
        tags: meta.tags,
        isAnonymized: Boolean(meta.isAnonymized),
        lastOrderAt: ord.createdAt
      });
    }
  }
  return Array.from(byPhone.values());
}

export function updateCustomerMeta(
  session: AdminSession | null,
  customerId: string,
  patch: { notes?: string; tags?: string[] }
): { ok: boolean; status?: number; error?: string } {
  const auth = assertAuthorized(session, 'customers.read');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };
  const metaMap = readJson<Record<string, { notes: string; tags: string[]; isAnonymized?: boolean }>>(
    OP_KEYS.CUSTOMER_META,
    {}
  );
  const current = metaMap[customerId] || { notes: '', tags: [] };
  metaMap[customerId] = { ...current, ...patch };
  writeJson(OP_KEYS.CUSTOMER_META, metaMap);
  return { ok: true };
}

/**
 * Privacy deletion on request: removes PII from customer profile and matching orders
 * while keeping anonymized order totals intact for accounting.
 */
export function anonymizeCustomerData(
  session: AdminSession | null,
  customerId: string
): { ok: boolean; status?: number; error?: string } {
  const auth = assertAuthorized(session, 'customers.read');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };

  const metaMap = readJson<Record<string, { notes: string; tags: string[]; isAnonymized?: boolean }>>(
    OP_KEYS.CUSTOMER_META,
    {}
  );
  metaMap[customerId] = { notes: 'Anonymized on privacy request', tags: ['anonymized'], isAnonymized: true };
  writeJson(OP_KEYS.CUSTOMER_META, metaMap);

  const orders = readJson<OrderRecord[]>(OP_KEYS.ORDERS, []);
  const scrubbed = orders.map((o) => {
    const key = o.customerPhone.replace(/[^0-9]/g, '') || o.customerPhone;
    if (key !== customerId) return o;
    return {
      ...o,
      customerName: 'Anonymized Customer',
      customerPhone: 'REDACTED',
      customerEmail: undefined,
      address: 'REDACTED'
    };
  });
  writeJson(OP_KEYS.ORDERS, scrubbed);
  return { ok: true };
}

// ============================================================================
// 2. DISCOUNTS / COUPONS (5 Sample Coupons Included)
// ============================================================================
const DEFAULT_COUPONS: CouponRecord[] = [
  { id: 'cp-1', code: 'SUTOGHOR10', type: 'percent', value: 10, minSpend: 1000, startDate: '', endDate: '', usageLimit: null, usedCount: 14, applicableCategory: 'all', firstOrderOnly: false, isActive: true },
  { id: 'cp-2', code: 'WELCOME15', type: 'percent', value: 15, minSpend: 1500, startDate: '', endDate: '', usageLimit: 100, usedCount: 9, applicableCategory: 'all', firstOrderOnly: true, isActive: true },
  { id: 'cp-3', code: 'FREESHIP', type: 'free_delivery', value: 0, minSpend: 1200, startDate: '', endDate: '', usageLimit: 200, usedCount: 22, applicableCategory: 'all', firstOrderOnly: false, isActive: true },
  { id: 'cp-4', code: 'FESTIVAL500', type: 'fixed', value: 500, minSpend: 4000, startDate: '', endDate: '', usageLimit: 50, usedCount: 6, applicableCategory: 'sarees', firstOrderOnly: false, isActive: true },
  { id: 'cp-5', code: 'KANTHA12', type: 'percent', value: 12, minSpend: 1800, startDate: '', endDate: '', usageLimit: 75, usedCount: 11, applicableCategory: 'kantha', firstOrderOnly: false, isActive: true }
];

export function listCoupons(): CouponRecord[] {
  const stored = readJson<CouponRecord[] | null>(OP_KEYS.COUPONS, null);
  if (stored && stored.length > 0) return stored;
  writeJson(OP_KEYS.COUPONS, DEFAULT_COUPONS);
  return DEFAULT_COUPONS;
}

export function saveCoupon(
  session: AdminSession | null,
  coupon: CouponRecord
): { ok: boolean; status?: number; error?: string } {
  const auth = assertAuthorized(session, 'settings.basic');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };
  const cleanCode = coupon.code.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
  if (cleanCode.length < 3) return { ok: false, status: 400, error: 'Coupon code must be at least 3 characters.' };

  const all = listCoupons();
  const idx = all.findIndex((c) => c.id === coupon.id);
  const record: CouponRecord = { ...coupon, id: coupon.id || `cp_${Date.now()}`, code: cleanCode };
  if (idx >= 0) all[idx] = record;
  else all.unshift(record);
  writeJson(OP_KEYS.COUPONS, all);
  return { ok: true };
}

export function validateCouponCode(
  code: string,
  subtotal: number,
  isFirstOrder = true
): { ok: boolean; discount: number; freeDelivery: boolean; error?: string } {
  const clean = code.trim().toUpperCase();
  const match = listCoupons().find((c) => c.code === clean && c.isActive);
  if (!match) return { ok: false, discount: 0, freeDelivery: false, error: 'Invalid or inactive coupon code.' };
  if (subtotal < match.minSpend) {
    return { ok: false, discount: 0, freeDelivery: false, error: `Minimum spend of ৳${match.minSpend} required.` };
  }
  if (match.usageLimit !== null && match.usedCount >= match.usageLimit) {
    return { ok: false, discount: 0, freeDelivery: false, error: 'Coupon usage limit reached.' };
  }
  if (match.firstOrderOnly && !isFirstOrder) {
    return { ok: false, discount: 0, freeDelivery: false, error: 'This coupon is valid for first orders only.' };
  }
  if (match.endDate && new Date(match.endDate).getTime() < Date.now()) {
    return { ok: false, discount: 0, freeDelivery: false, error: 'This coupon has expired.' };
  }
  if (match.type === 'free_delivery') {
    return { ok: true, discount: 0, freeDelivery: true };
  }
  const discount =
    match.type === 'percent' ? Math.round((subtotal * match.value) / 100) : Math.min(subtotal, match.value);
  return { ok: true, discount, freeDelivery: false };
}

// ============================================================================
// 3. DELIVERY ZONES (All 64 Districts)
// ============================================================================
export function listDeliveryZones(): DeliveryZoneRecord[] {
  const stored = readJson<DeliveryZoneRecord[] | null>(OP_KEYS.ZONES, null);
  if (stored && stored.length === 64) return stored;
  const seeded: DeliveryZoneRecord[] = ALL_DISTRICTS.map((d) => {
    const tier = DELIVERY_TIERS[d.tier as 'dhaka' | 'standard'] || DELIVERY_TIERS.standard;
    return {
      districtId: d.id,
      divisionEn: d.division.en,
      divisionBn: d.division.bn,
      districtEn: d.en,
      districtBn: d.bn,
      charge: tier.charge,
      minDays: tier.minDays,
      maxDays: tier.maxDays,
      freeThreshold: FREE_DELIVERY_THRESHOLD,
      codAvailable: true
    };
  });
  writeJson(OP_KEYS.ZONES, seeded);
  return seeded;
}

export function saveDeliveryZone(
  session: AdminSession | null,
  zone: DeliveryZoneRecord
): { ok: boolean; status?: number; error?: string } {
  const auth = assertAuthorized(session, 'settings.basic');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };
  const next = listDeliveryZones().map((z) => (z.districtId === zone.districtId ? zone : z));
  writeJson(OP_KEYS.ZONES, next);
  return { ok: true };
}

// ============================================================================
// 4. REVIEWS MODERATION & CONTACT / GIFT MESSAGES INBOX
// ============================================================================
export function listReviews(): ReviewRecord[] {
  const stored = readJson<ReviewRecord[] | null>(OP_KEYS.REVIEWS, null);
  if (stored) return stored;
  const seeded: ReviewRecord[] = SAMPLE_REVIEWS.map((r, i) => ({
    id: r.id,
    productId: r.productId,
    reviewerName: r.reviewer.en,
    city: i === 0 ? 'Dhaka' : i === 1 ? 'Sylhet' : 'Chattogram',
    rating: r.rating,
    commentEn: r.quote.en,
    commentBn: r.quote.bn,
    status: i === 2 ? 'pending' : 'approved',
    adminReply: '',
    pinnedHomepage: i < 2,
    createdAt: new Date().toISOString()
  }));
  writeJson(OP_KEYS.REVIEWS, seeded);
  return seeded;
}

export function updateReview(
  session: AdminSession | null,
  id: string,
  patch: Partial<Pick<ReviewRecord, 'status' | 'adminReply' | 'pinnedHomepage'>>
) {
  const auth = assertAuthorized(session, 'content.write');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };
  writeJson(
    OP_KEYS.REVIEWS,
    listReviews().map((r) => (r.id === id ? { ...r, ...patch } : r))
  );
  return { ok: true };
}

const DEFAULT_MESSAGES: InboxMessageRecord[] = [
  {
    id: 'msg-1',
    senderName: 'Samira Karim',
    contact: '01711-223344',
    type: 'gift_enquiry',
    subject: '25 Corporate Kantha Stoles for Pohela Boishakh',
    body: 'Hello, we would like custom-wrapped Jessore kantha stoles with our company greeting card.',
    status: 'new',
    internalNote: '',
    createdAt: new Date().toISOString()
  }
];

export function listInboxMessages(): InboxMessageRecord[] {
  return readJson<InboxMessageRecord[]>(OP_KEYS.MESSAGES, DEFAULT_MESSAGES);
}

export function updateInboxMessage(
  session: AdminSession | null,
  id: string,
  patch: Partial<Pick<InboxMessageRecord, 'status' | 'internalNote'>>
) {
  const auth = assertAuthorized(session, 'orders.read');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };
  writeJson(
    OP_KEYS.MESSAGES,
    listInboxMessages().map((m) => (m.id === id ? { ...m, ...patch } : m))
  );
  return { ok: true };
}

// ============================================================================
// 5. SHORT VANITY LINKS (/go/:slug) & UTM BUILDER
// ============================================================================
const DEFAULT_LINKS: ShortLinkRecord[] = [
  {
    id: 'lnk-1',
    slug: 'spring',
    destinationPath: '/shop/sarees',
    utmSource: 'instagram',
    utmMedium: 'bio',
    utmCampaign: 'spring_loom_2026',
    utmContent: 'story_link',
    utmTerm: '',
    clickCount: 18,
    createdAt: new Date().toISOString()
  }
];

export function listShortLinks(): ShortLinkRecord[] {
  return readJson<ShortLinkRecord[]>(OP_KEYS.LINKS, DEFAULT_LINKS);
}

export function buildUtmUrl(link: Pick<ShortLinkRecord, 'destinationPath' | 'utmSource' | 'utmMedium' | 'utmCampaign' | 'utmContent' | 'utmTerm'>): string {
  const params = new URLSearchParams();
  if (link.utmSource) params.set('utm_source', link.utmSource);
  if (link.utmMedium) params.set('utm_medium', link.utmMedium);
  if (link.utmCampaign) params.set('utm_campaign', link.utmCampaign);
  if (link.utmContent) params.set('utm_content', link.utmContent);
  if (link.utmTerm) params.set('utm_term', link.utmTerm);
  const qs = params.toString();
  const base = link.destinationPath.startsWith('/') ? link.destinationPath : `/${link.destinationPath}`;
  return qs ? `${base}?${qs}` : base;
}

export function saveShortLink(
  session: AdminSession | null,
  input: Omit<ShortLinkRecord, 'id' | 'clickCount' | 'createdAt'>
): { ok: boolean; status?: number; error?: string } {
  const auth = assertAuthorized(session, 'content.write');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };
  const slug = input.slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
  if (slug.length < 2) return { ok: false, status: 400, error: 'Short slug must be at least 2 characters.' };
  const all = listShortLinks();
  if (all.some((l) => l.slug === slug)) return { ok: false, status: 409, error: `Slug "/go/${slug}" already exists.` };
  writeJson(OP_KEYS.LINKS, [
    { ...input, id: `lnk_${Date.now()}`, slug, clickCount: 0, createdAt: new Date().toISOString() },
    ...all
  ]);
  return { ok: true };
}

export function resolveAndTrackShortLink(slug: string): string | null {
  const all = listShortLinks();
  const idx = all.findIndex((l) => l.slug.toLowerCase() === slug.toLowerCase());
  if (idx === -1) return null;
  all[idx] = { ...all[idx], clickCount: all[idx].clickCount + 1 };
  writeJson(OP_KEYS.LINKS, all);
  return buildUtmUrl(all[idx]);
}

// ============================================================================
// 6. NEWSLETTER & BILINGUAL EMAIL TEMPLATES
// ============================================================================
export function listSubscribers(): NewsletterSubscriber[] {
  return readJson<NewsletterSubscriber[]>(OP_KEYS.SUBSCRIBERS, [
    { id: 'sub-1', email: 'reader@sutoghor.com', firstName: 'Anika', status: 'subscribed', createdAt: new Date().toISOString() }
  ]);
}

export function toggleSubscriberStatus(session: AdminSession | null, id: string) {
  const auth = assertAuthorized(session, 'settings.basic');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };
  writeJson(
    OP_KEYS.SUBSCRIBERS,
    listSubscribers().map((s) =>
      s.id === id ? { ...s, status: s.status === 'subscribed' ? 'unsubscribed' : 'subscribed' } : s
    )
  );
  return { ok: true };
}

const DEFAULT_EMAIL_TEMPLATES: EmailTemplateRecord[] = [
  { key: 'order_confirmation', label: 'Order Confirmation', subjectEn: 'Your Suto Ghor order {{order_number}} is received', subjectBn: 'আপনার সুতো ঘর অর্ডার {{order_number}} গৃহীত হয়েছে', bodyEn: 'Thank you for supporting Bangladeshi handloom & kantha artisans.', bodyBn: 'বাংলাদেশের কারিগরদের পাশে থাকার জন্য ধন্যবাদ।' },
  { key: 'shipped', label: 'Shipped with Tracking', subjectEn: 'Your Suto Ghor parcel {{order_number}} is on the way', subjectBn: 'আপনার পার্সেল {{order_number}} পাঠানো হয়েছে', bodyEn: 'Your parcel has been handed to {{courier}} (Tracking: {{tracking}}).', bodyBn: 'আপনার পার্সেল {{courier}}-এর মাধ্যমে পাঠানো হয়েছে (ট্র্যাকিং: {{tracking}})।' },
  { key: 'delivered', label: 'Delivered & Review Request', subjectEn: 'How do you love your Suto Ghor piece?', subjectBn: 'সুতো ঘরের পণ্যটি কেমন লাগল?', bodyEn: 'Your order arrived! Share a short review with #WornWithAStory.', bodyBn: 'আপনার অর্ডার পৌঁছে গেছে! #WornWithAStory দিয়ে অনুভূতি শেয়ার করুন।' },
  { key: 'cancelled', label: 'Order Cancelled', subjectEn: 'Order {{order_number}} cancelled', subjectBn: 'অর্ডার {{order_number}} বাতিল হয়েছে', bodyEn: 'Your order has been cancelled as requested.', bodyBn: 'অনুরোধ অনুযায়ী আপনার অর্ডার বাতিল করা হয়েছে।' },
  { key: 'refund_issued', label: 'Refund Issued', subjectEn: 'Refund processed for {{order_number}}', subjectBn: '{{order_number}}-এর রিফান্ড সম্পন্ন হয়েছে', bodyEn: 'Your refund of {{amount}} has been processed.', bodyBn: '{{amount}} রিফান্ড প্রক্রিয়া সম্পন্ন হয়েছে।' },
  { key: 'password_reset', label: 'Staff Password Reset', subjectEn: 'Suto Ghor Admin temporary password issued', subjectBn: 'সুতো ঘর অ্যাডমিন অস্থায়ী পাসওয়ার্ড', bodyEn: 'Your Store Owner issued a one-time temporary password.', bodyBn: 'স্টোর ওনার আপনার জন্য একটি অস্থায়ী পাসওয়ার্ড সেট করেছেন।' }
];

export function listEmailTemplates(): EmailTemplateRecord[] {
  return readJson<EmailTemplateRecord[]>(OP_KEYS.EMAIL_TEMPLATES, DEFAULT_EMAIL_TEMPLATES);
}

export function saveEmailTemplate(session: AdminSession | null, tpl: EmailTemplateRecord) {
  const auth = assertAuthorized(session, 'settings.basic');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };
  writeJson(
    OP_KEYS.EMAIL_TEMPLATES,
    listEmailTemplates().map((t) => (t.key === tpl.key ? tpl : t))
  );
  return { ok: true };
}

export async function sendTestEmailTemplate(session: AdminSession | null, tpl: EmailTemplateRecord) {
  const auth = assertAuthorized(session, 'settings.basic');
  if (!auth.allowed) return { ok: false, status: auth.status, error: auth.message };
  const settings = getStoreSettings();
  await emailAdapter.send({
    to: settings.email,
    subject: `[TEST] ${tpl.subjectEn}`,
    text: tpl.bodyEn
  });
  return { ok: true };
}

// ============================================================================
// 7. FULL DATA EXPORT & DELETE SAMPLE DATA
// ============================================================================
export function exportFullStoreDataJson(session: AdminSession | null): string | null {
  const auth = assertAuthorized(session, 'settings.basic');
  if (!auth.allowed) return null;
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      settings: getStoreSettings(),
      products: listAdminProducts(),
      orders: listOrders(session),
      coupons: listCoupons(),
      deliveryZones: listDeliveryZones(),
      reviews: listReviews(),
      messages: listInboxMessages(),
      shortLinks: listShortLinks(),
      subscribers: listSubscribers(),
      auditLogs: listAuditLogs(session)
    },
    null,
    2
  );
}

export function deleteSampleOrders(session: AdminSession | null): { ok: boolean; removed: number } {
  const auth = assertAuthorized(session, 'orders.write');
  if (!auth.allowed) return { ok: false, removed: 0 };
  const all = readJson<OrderRecord[]>(OP_KEYS.ORDERS, []);
  const kept = all.filter((o) => o.source !== 'sample');
  writeJson(OP_KEYS.ORDERS, kept);
  return { ok: true, removed: all.length - kept.length };
}
