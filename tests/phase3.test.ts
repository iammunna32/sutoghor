import { describe, it, expect, beforeEach } from 'vitest';
import {
  validateCouponCode,
  buildUtmUrl,
  resolveAndTrackShortLink,
  listShortLinks,
  listDeliveryZones,
  anonymizeCustomerData,
  listCustomers
} from '../src/admin/lib/operationsService';
import { createStorefrontOrder, type AdminSession } from '../src/admin/lib/adminDataService';

const ownerSession: AdminSession = {
  userId: 'u-owner',
  username: 'owner1',
  fullName: 'Owner',
  role: 'owner',
  preferredLang: 'bn',
  isActive: true,
  mustChangePassword: false,
  totpEnabled: false,
  lastActivityAt: Date.now()
};

const contentEditorSession: AdminSession = {
  ...ownerSession,
  userId: 'u-editor',
  username: 'editor1',
  role: 'content_editor'
};

describe('Phase 3: Discounts, 64 Districts, Vanity Links & Customer Privacy', () => {
  beforeEach(() => {
    const store = new Map<string, string>();
    Object.defineProperty(globalThis, 'localStorage', {
      value: {
        getItem: (k: string) => store.get(k) ?? null,
        setItem: (k: string, v: string) => { store.set(k, String(v)); },
        removeItem: (k: string) => { store.delete(k); },
        clear: () => { store.clear(); }
      },
      configurable: true
    });
  });

  it('validates percentage, fixed, free-delivery, and min-spend coupons accurately', () => {
    const pct = validateCouponCode('SUTOGHOR10', 2000);
    expect(pct.ok).toBe(true);
    expect(pct.discount).toBe(200);

    const low = validateCouponCode('FESTIVAL500', 2000);
    expect(low.ok).toBe(false);

    const freeShip = validateCouponCode('FREESHIP', 1500);
    expect(freeShip.ok).toBe(true);
    expect(freeShip.freeDelivery).toBe(true);
  });

  it('provides all 64 Bangladeshi district delivery zones', () => {
    const zones = listDeliveryZones();
    expect(zones.length).toBe(64);
    expect(zones.some((z) => z.districtId === 'dhaka' && z.charge === 80)).toBe(true);
  });

  it('builds UTM URLs and increments click count on /go/:slug resolution', () => {
    const url = buildUtmUrl({
      destinationPath: '/shop/sarees',
      utmSource: 'instagram',
      utmMedium: 'bio',
      utmCampaign: 'spring',
      utmContent: '',
      utmTerm: ''
    });
    expect(url).toBe('/shop/sarees?utm_source=instagram&utm_medium=bio&utm_campaign=spring');

    const before = listShortLinks().find((l) => l.slug === 'spring')!.clickCount;
    const resolved = resolveAndTrackShortLink('spring');
    expect(resolved).toContain('utm_source=instagram');
    const after = listShortLinks().find((l) => l.slug === 'spring')!.clickCount;
    expect(after).toBe(before + 1);
  });

  it('enforces RBAC on customer PII and preserves order totals on anonymization', async () => {
    await createStorefrontOrder({
      customerName: 'Nadia Rahman',
      customerPhone: '01711999888',
      district: 'Dhaka',
      address: 'House 8, Road 3, Banani',
      paymentMethod: 'cod',
      items: [
        {
          productId: 'p01',
          productNameEn: 'Kantha Stole',
          productNameBn: 'কাঁথা স্টোল',
          unitPrice: 2200,
          quantity: 1
        }
      ]
    });

    // Content Editor cannot access or anonymize customer PII
    expect(listCustomers(contentEditorSession).length).toBe(0);
    expect(anonymizeCustomerData(contentEditorSession, '01711999888').status).toBe(403);

    // Owner can anonymize PII while retaining revenue total
    const before = listCustomers(ownerSession);
    expect(before.length).toBe(1);
    const totalBefore = before[0].totalSpent;

    const anon = anonymizeCustomerData(ownerSession, '01711999888');
    expect(anon.ok).toBe(true);

    const after = listCustomers(ownerSession);
    expect(after[0].fullName).toBe('Anonymized Customer');
    expect(after[0].phone).toBe('REDACTED');
    expect(after[0].totalSpent).toBe(totalBefore);
  });
});
