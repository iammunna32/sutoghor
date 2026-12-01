import { describe, it, expect } from 'vitest';
import {
  assertAuthorized,
  canTransitionOrderStatus,
  reserveStock,
  commitShippedStock,
  restoreStock,
  getAvailableStock
} from '../src/admin/lib/permissions';
import {
  strongPasswordSchema,
  sanitizeRichText,
  productCsvRowSchema,
  storefrontOrderSchema
} from '../src/admin/lib/schemas';
import { usernameToInternalEmail } from '../src/admin/lib/supabaseClient';

describe('Phase 1: Auth, Permissions & Security', () => {
  it('maps username to internal email cleanly', () => {
    expect(usernameToInternalEmail(' Munna_Admin ')).toBe('munna_admin@staff.sutoghor.internal');
  });

  it('enforces strong password rules (min 10 chars, upper, lower, digit)', () => {
    expect(strongPasswordSchema.safeParse('short1A').success).toBe(false);
    expect(strongPasswordSchema.safeParse('alllowercase123').success).toBe(false);
    expect(strongPasswordSchema.safeParse('StrongPass2026').success).toBe(true);
  });

  it('returns 401 when unauthenticated and 403 when role lacks permission', () => {
    expect(assertAuthorized(null, 'products.write').status).toBe(401);
    expect(assertAuthorized({ role: 'owner', isActive: false }, 'products.write').status).toBe(401);

    // Manager cannot manage staff or danger-zone settings
    expect(assertAuthorized({ role: 'manager', isActive: true }, 'staff.manage').status).toBe(403);
    expect(assertAuthorized({ role: 'manager', isActive: true }, 'settings.danger_zone').status).toBe(403);
    expect(assertAuthorized({ role: 'manager', isActive: true }, 'orders.write').status).toBe(200);

    // Content Editor can edit products/media but cannot handle orders
    expect(assertAuthorized({ role: 'content_editor', isActive: true }, 'products.write').status).toBe(200);
    expect(assertAuthorized({ role: 'content_editor', isActive: true }, 'orders.read').status).toBe(403);

    // Order Handler can handle orders & stock, cannot delete products or manage staff
    expect(assertAuthorized({ role: 'order_handler', isActive: true }, 'orders.write').status).toBe(200);
    expect(assertAuthorized({ role: 'order_handler', isActive: true }, 'products.delete').status).toBe(403);

    // Owner has full access
    expect(assertAuthorized({ role: 'owner', isActive: true }, 'staff.manage').status).toBe(200);
    expect(assertAuthorized({ role: 'owner', isActive: true }, 'settings.danger_zone').status).toBe(200);
  });

  it('sanitizes dangerous rich text payloads', () => {
    const dirty = '<p>Safe</p><script>alert(1)</script><a href="javascript:evil()" onclick="steal()">Link</a>';
    const clean = sanitizeRichText(dirty);
    expect(clean).not.toContain('<script>');
    expect(clean).not.toContain('onclick');
    expect(clean).not.toContain('javascript:');
    expect(clean).toContain('<p>Safe</p>');
  });
});

describe('Phase 1: Order Workflow State Machine', () => {
  it('allows valid sequential transitions and rejects invalid jumps', () => {
    expect(canTransitionOrderStatus('pending', 'confirmed')).toBe(true);
    expect(canTransitionOrderStatus('confirmed', 'packed')).toBe(true);
    expect(canTransitionOrderStatus('packed', 'shipped')).toBe(true);
    expect(canTransitionOrderStatus('shipped', 'delivered')).toBe(true);
    expect(canTransitionOrderStatus('delivered', 'return_requested')).toBe(true);
    expect(canTransitionOrderStatus('return_requested', 'returned')).toBe(true);
    expect(canTransitionOrderStatus('returned', 'refunded')).toBe(true);

    // Invalid transitions blocked
    expect(canTransitionOrderStatus('pending', 'delivered')).toBe(false);
    expect(canTransitionOrderStatus('delivered', 'cancelled')).toBe(false);
    expect(canTransitionOrderStatus('refunded', 'confirmed')).toBe(false);
  });
});

describe('Phase 1: Atomic Stock Rules & Validation', () => {
  it('reserves on order, blocks overselling, deducts on ship, restores on cancel/return', () => {
    let stock = { stockQuantity: 5, stockReserved: 0 };
    expect(getAvailableStock(stock)).toBe(5);

    // Place order for 3 units -> reserved becomes 3, available becomes 2
    stock = reserveStock(stock, 3);
    expect(stock).toEqual({ stockQuantity: 5, stockReserved: 3 });
    expect(getAvailableStock(stock)).toBe(2);

    // Attempting to buy 3 more units must fail (oversell prevention)
    expect(() => reserveStock(stock, 3)).toThrow(/Insufficient stock/);

    // Ship the 3 reserved units -> stockQuantity drops to 2, reserved returns to 0
    stock = commitShippedStock(stock, 3);
    expect(stock).toEqual({ stockQuantity: 2, stockReserved: 0 });

    // Customer returns 1 shipped unit -> stockQuantity restored to 3
    stock = restoreStock(stock, 1, true);
    expect(stock).toEqual({ stockQuantity: 3, stockReserved: 0 });
  });

  it('validates CSV rows and storefront order payloads strictly', () => {
    expect(
      productCsvRowSchema.safeParse({
        sku: 'TB-101',
        name_en: 'Test Saree',
        name_bn: 'টেস্ট শাড়ি',
        category_slug: 'sarees',
        subcategory_slug: 'tangail-cotton-sarees',
        craft_region_slug: 'tangail',
        price: 3200,
        stock_quantity: 5,
        status: 'published'
      }).success
    ).toBe(true);

    expect(
      productCsvRowSchema.safeParse({ sku: 'TB-102', price: -10 }).success
    ).toBe(false);

    expect(
      storefrontOrderSchema.safeParse({
        customerName: 'Nadia Rahman',
        customerPhone: '01711000000',
        district: 'Dhaka',
        address: 'House 12, Road 4, Dhanmondi',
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
      }).success
    ).toBe(true);
  });
});
