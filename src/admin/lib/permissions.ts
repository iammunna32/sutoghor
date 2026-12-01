/**
 * Role-based access control (RBAC) matrix, order workflow state machine,
 * and atomic stock accounting rules (enforced both on server and tested in Vitest).
 */

export type StaffRole = 'owner' | 'manager' | 'content_editor' | 'order_handler';

export type AdminPermission =
  | 'dashboard.view'
  | 'products.read'
  | 'products.write'
  | 'products.delete'
  | 'categories.write'
  | 'media.read'
  | 'media.write'
  | 'media.delete'
  | 'orders.read'
  | 'orders.write'
  | 'orders.create_manual'
  | 'orders.refund'
  | 'stock.adjust'
  | 'customers.read'
  | 'content.write'
  | 'settings.basic'
  | 'settings.danger_zone'
  | 'staff.manage'
  | 'audit.read';

export const ROLE_LABELS: Record<StaffRole, { en: string; bn: string }> = {
  owner: { en: 'Owner', bn: 'মালিক (Owner)' },
  manager: { en: 'Manager', bn: 'ম্যানেজার (Manager)' },
  content_editor: { en: 'Content Editor', bn: 'কনটেন্ট এডিটর' },
  order_handler: { en: 'Order Handler', bn: 'অর্ডার হ্যান্ডলার' }
};

export const ROLE_PERMISSIONS: Record<StaffRole, AdminPermission[]> = {
  owner: [
    'dashboard.view',
    'products.read',
    'products.write',
    'products.delete',
    'categories.write',
    'media.read',
    'media.write',
    'media.delete',
    'orders.read',
    'orders.write',
    'orders.create_manual',
    'orders.refund',
    'stock.adjust',
    'customers.read',
    'content.write',
    'settings.basic',
    'settings.danger_zone',
    'staff.manage',
    'audit.read'
  ],
  manager: [
    'dashboard.view',
    'products.read',
    'products.write',
    'products.delete',
    'categories.write',
    'media.read',
    'media.write',
    'media.delete',
    'orders.read',
    'orders.write',
    'orders.create_manual',
    'orders.refund',
    'stock.adjust',
    'customers.read',
    'content.write',
    'settings.basic',
    'audit.read'
  ],
  content_editor: [
    'dashboard.view',
    'products.read',
    'products.write',
    'categories.write',
    'media.read',
    'media.write',
    'media.delete',
    'content.write'
  ],
  order_handler: [
    'dashboard.view',
    'products.read',
    'orders.read',
    'orders.write',
    'orders.create_manual',
    'orders.refund',
    'stock.adjust',
    'customers.read'
  ]
};

export function hasPermission(
  role: StaffRole | null | undefined,
  permission: AdminPermission
): boolean {
  if (!role) return false;
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}

export interface AuthCheckResult {
  allowed: boolean;
  status: 200 | 401 | 403;
  message: string;
}

/**
 * Mirrors server-side authorization:
 * - Unauthenticated -> 401
 * - Authenticated without required permission -> 403
 * - Authorized -> 200
 */
export function assertAuthorized(
  session: { role: StaffRole; isActive: boolean } | null | undefined,
  permission: AdminPermission
): AuthCheckResult {
  if (!session || !session.isActive) {
    return { allowed: false, status: 401, message: 'Authentication required' };
  }
  if (!hasPermission(session.role, permission)) {
    return {
      allowed: false,
      status: 403,
      message: `Role "${session.role}" is not permitted to perform "${permission}"`
    };
  }
  return { allowed: true, status: 200, message: 'OK' };
}

// ============================================================================
// ORDER STATUS WORKFLOW (Enforced transitions)
// ============================================================================
export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'packed'
  | 'shipped'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled'
  | 'return_requested'
  | 'returned'
  | 'refunded';

export const ORDER_STATUS_LABELS: Record<OrderStatus, { en: string; bn: string }> = {
  pending: { en: 'Pending', bn: 'অপেক্ষমাণ' },
  confirmed: { en: 'Confirmed', bn: 'নিশ্চিত' },
  packed: { en: 'Packed', bn: 'প্যাক করা হয়েছে' },
  shipped: { en: 'Shipped', bn: 'পাঠানো হয়েছে' },
  out_for_delivery: { en: 'Out for delivery', bn: 'ডেলিভারির পথে' },
  delivered: { en: 'Delivered', bn: 'ডেলিভারি সম্পন্ন' },
  cancelled: { en: 'Cancelled', bn: 'বাতিল' },
  return_requested: { en: 'Return requested', bn: 'রিটার্ন অনুরোধ' },
  returned: { en: 'Returned', bn: 'রিটার্ন সম্পন্ন' },
  refunded: { en: 'Refunded', bn: 'রিফান্ড সম্পন্ন' }
};

export const ORDER_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  pending: ['confirmed', 'cancelled'],
  confirmed: ['packed', 'cancelled'],
  packed: ['shipped', 'cancelled'],
  shipped: ['out_for_delivery', 'delivered', 'return_requested'],
  out_for_delivery: ['delivered', 'return_requested'],
  delivered: ['return_requested'],
  cancelled: ['refunded'],
  return_requested: ['returned', 'delivered'],
  returned: ['refunded'],
  refunded: []
};

export function canTransitionOrderStatus(
  from: OrderStatus,
  to: OrderStatus
): boolean {
  return ORDER_TRANSITIONS[from]?.includes(to) ?? false;
}

// ============================================================================
// ATOMIC STOCK ACCOUNTING RULES
// ============================================================================
export interface StockState {
  stockQuantity: number;
  stockReserved: number;
}

export function getAvailableStock(s: StockState): number {
  return Math.max(0, s.stockQuantity - s.stockReserved);
}

export function reserveStock(s: StockState, qty: number): StockState {
  if (qty <= 0) throw new Error('Quantity must be positive');
  const available = getAvailableStock(s);
  if (qty > available) {
    throw new Error(`Insufficient stock: requested ${qty}, available ${available}`);
  }
  return {
    stockQuantity: s.stockQuantity,
    stockReserved: s.stockReserved + qty
  };
}

export function commitShippedStock(s: StockState, qty: number): StockState {
  if (qty <= 0) throw new Error('Quantity must be positive');
  return {
    stockQuantity: Math.max(0, s.stockQuantity - qty),
    stockReserved: Math.max(0, s.stockReserved - qty)
  };
}

export function restoreStock(
  s: StockState,
  qty: number,
  wasAlreadyShipped: boolean
): StockState {
  if (qty <= 0) throw new Error('Quantity must be positive');
  if (wasAlreadyShipped) {
    return {
      stockQuantity: s.stockQuantity + qty,
      stockReserved: s.stockReserved
    };
  }
  return {
    stockQuantity: s.stockQuantity,
    stockReserved: Math.max(0, s.stockReserved - qty)
  };
}
