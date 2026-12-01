import React, { useMemo, useState } from 'react';
import {
  Plus,
  Printer,
  Eye,
  X,
  Truck,
  RotateCcw,
  Sparkles
} from 'lucide-react';
import {
  type AdminSession,
  type OrderRecord,
  listOrders,
  listAdminProducts,
  createStorefrontOrder,
  transitionOrderStatus,
  updateOrderDetails
} from '../lib/adminDataService';
import {
  type OrderStatus,
  ORDER_STATUS_LABELS,
  ORDER_TRANSITIONS,
  hasPermission
} from '../lib/permissions';
import { AdminDataTable, type ColumnDef } from '../components/AdminDataTable';

interface Props {
  session: AdminSession;
  lang: 'bn' | 'en';
  globalSearch: string;
}

function openPrintableDocument(
  order: OrderRecord,
  docType: 'invoice' | 'packing_slip' | 'label',
  paperSize: 'A4' | 'thermal'
) {
  const win = window.open('', '_blank', 'width=800,height=900');
  if (!win) return;
  const pageWidth = paperSize === 'thermal' ? '78mm' : '190mm';
  const itemsHtml = order.items
    .map(
      (it) =>
        `<tr>
          <td style="padding:6px 4px;border-bottom:1px solid #E3D8C3;">${it.productNameEn} / ${it.productNameBn}</td>
          <td style="padding:6px 4px;border-bottom:1px solid #E3D8C3;text-align:center;">${it.quantity}</td>
          ${
            docType === 'invoice'
              ? `<td style="padding:6px 4px;border-bottom:1px solid #E3D8C3;text-align:right;">৳${(
                  it.unitPrice * it.quantity
                ).toLocaleString()}</td>`
              : ''
          }
        </tr>`
    )
    .join('');

  win.document.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Suto Ghor ${docType} - ${order.orderNumber}</title>
  <style>
    body { font-family: system-ui, sans-serif; color: #2B2623; margin: 16px auto; max-width: ${pageWidth}; }
    h1 { color: #1F2A5C; margin: 0; font-size: ${paperSize === 'thermal' ? '16px' : '22px'}; }
    .meta { font-size: 12px; color: #6B6159; margin-bottom: 12px; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; margin: 12px 0; }
    .card { border: 1.5px dashed #E0A526; background: #FAF5EA; padding: 10px; border-radius: 8px; margin-top: 14px; font-size: 12px; }
  </style>
</head>
<body>
  <h1>সুতো ঘর · Suto Ghor</h1>
  <div class="meta">Woven by hand. Worn with a story. · ${docType.replace('_', ' ').toUpperCase()} (${paperSize})</div>
  <hr />
  <p style="font-size:13px;"><strong>Order:</strong> ${order.orderNumber} &nbsp;|&nbsp; <strong>Status:</strong> ${order.status}</p>
  <p style="font-size:13px;"><strong>Customer:</strong> ${order.customerName} (${order.customerPhone})<br/>
  <strong>Address:</strong> ${order.address}, ${order.district}</p>
  ${order.courierName ? `<p style="font-size:12px;"><strong>Courier:</strong> ${order.courierName} · Tracking: ${order.trackingNumber || 'Pending'}</p>` : ''}
  <table>
    <thead>
      <tr style="background:#F0E6D2;">
        <th style="text-align:left;padding:6px 4px;">Item</th>
        <th style="text-align:center;padding:6px 4px;">Qty</th>
        ${docType === 'invoice' ? '<th style="text-align:right;padding:6px 4px;">Amount</th>' : ''}
      </tr>
    </thead>
    <tbody>${itemsHtml}</tbody>
  </table>
  ${
    docType === 'invoice'
      ? `<p style="text-align:right;font-size:14px;"><strong>Total: ৳${order.total.toLocaleString()}</strong> (${order.paymentMethod.toUpperCase()} · ${order.paymentStatus})</p>`
      : ''
  }
  <div class="card">
    <strong>Signed Craft Card · স্বাক্ষরিত কারুশিল্প কার্ড</strong><br/>
    Handmade in Bangladesh by regional artisan groups. Verified weave & stitch · Packed in reusable unbleached cotton.
  </div>
  <script>window.onload = () => window.print();</script>
</body>
</html>`);
  win.document.close();
}

export function AdminOrdersPage({ session, lang, globalSearch }: Props) {
  const [orders, setOrders] = useState<OrderRecord[]>(() => listOrders(session));
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [paymentFilter, setPaymentFilter] = useState<string>('all');
  const [activeOrder, setActiveOrder] = useState<OrderRecord | null>(null);
  const [statusNote, setStatusNote] = useState('');
  const [restockOnCancel, setRestockOnCancel] = useState(true);
  const [manualOpen, setManualOpen] = useState(false);
  const [manualForm, setManualForm] = useState({
    customerName: '',
    customerPhone: '',
    district: 'Dhaka',
    address: '',
    source: 'manual_phone' as 'manual_phone' | 'manual_facebook',
    productId: listAdminProducts()[0]?.id || 'p01',
    quantity: 1
  });
  const [toast, setToast] = useState('');

  const canWrite = hasPermission(session.role, 'orders.write');
  const canCreateManual = hasPermission(session.role, 'orders.create_manual');

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  const refresh = () => {
    const fresh = listOrders(session);
    setOrders(fresh);
    if (activeOrder) {
      setActiveOrder(fresh.find((o) => o.id === activeOrder.id) || null);
    }
  };

  const filtered = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter !== 'all' && o.status !== statusFilter) return false;
      if (paymentFilter !== 'all' && o.paymentStatus !== paymentFilter) return false;
      if (q) {
        const hay = `${o.orderNumber} ${o.customerName} ${o.customerPhone} ${o.district}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [orders, statusFilter, paymentFilter, globalSearch]);

  const handleTransition = (orderId: string, nextStatus: OrderStatus) => {
    const res = transitionOrderStatus(session, orderId, nextStatus, {
      note: statusNote,
      restock: restockOnCancel
    });
    if (!res.ok) {
      notify(res.error || 'Transition failed.');
      return;
    }
    setStatusNote('');
    refresh();
    notify(`Order updated to ${nextStatus}.`);
  };

  const handleManualCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const product = listAdminProducts().find((p) => p.id === manualForm.productId);
    if (!product) return;
    const res = await createStorefrontOrder({
      customerName: manualForm.customerName,
      customerPhone: manualForm.customerPhone,
      district: manualForm.district,
      address: manualForm.address,
      paymentMethod: 'cod',
      source: manualForm.source,
      items: [
        {
          productId: product.id,
          productNameEn: product.nameEn,
          productNameBn: product.nameBn,
          imageUrl: product.images[0]?.url,
          unitPrice: product.price,
          quantity: manualForm.quantity
        }
      ]
    });
    if (!res.ok) {
      notify(res.error || 'Failed to create order.');
      return;
    }
    setManualOpen(false);
    setManualForm({ ...manualForm, customerName: '', customerPhone: '', address: '' });
    refresh();
    notify(`Manual order ${res.order?.orderNumber} created & stock reserved.`);
  };

  const handleGenerateSampleOrder = async () => {
    const p = listAdminProducts()[0];
    if (!p) return;
    const res = await createStorefrontOrder({
      customerName: 'Sample Customer (Test)',
      customerPhone: '01711000123',
      district: 'Dhaka',
      address: 'House 14, Road 6, Dhanmondi',
      paymentMethod: 'cod',
      source: 'sample',
      items: [
        {
          productId: p.id,
          productNameEn: p.nameEn,
          productNameBn: p.nameBn,
          imageUrl: p.images[0]?.url,
          unitPrice: p.price,
          quantity: 1
        }
      ]
    });
    if (res.ok) {
      refresh();
      notify(`Sample order ${res.order?.orderNumber} created for testing.`);
    }
  };

  const columns: ColumnDef<OrderRecord>[] = [
    {
      key: 'orderNumber',
      label: 'Order #',
      sortable: true,
      sortValue: (o) => o.orderNumber,
      render: (o) => (
        <div>
          <span className="font-bold text-primary">{o.orderNumber}</span>
          <span className="block text-[10px] text-muted">{new Date(o.createdAt).toLocaleDateString()}</span>
        </div>
      )
    },
    {
      key: 'customer',
      label: lang === 'bn' ? 'ক্রেতা' : 'Customer',
      sortable: true,
      sortValue: (o) => o.customerName,
      render: (o) => (
        <div>
          <p className="font-semibold text-ink">{o.customerName}</p>
          <p className="text-[11px] text-muted">{o.customerPhone} · {o.district}</p>
        </div>
      )
    },
    {
      key: 'total',
      label: lang === 'bn' ? 'মোট' : 'Total',
      sortable: true,
      sortValue: (o) => o.total,
      render: (o) => (
        <div>
          <span className="font-bold">৳{o.total.toLocaleString()}</span>
          <span className="block text-[10px] text-muted uppercase">{o.paymentMethod} · {o.paymentStatus}</span>
        </div>
      )
    },
    {
      key: 'status',
      label: lang === 'bn' ? 'স্ট্যাটাস' : 'Status',
      sortable: true,
      sortValue: (o) => o.status,
      render: (o) => (
        <span className="px-2.5 py-0.5 rounded-pill text-[11px] font-semibold bg-bg-alt border border-line text-primary">
          {ORDER_STATUS_LABELS[o.status]?.[lang] || o.status}
        </span>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (o) => (
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setActiveOrder(o)}
            className="min-h-[36px] px-2.5 py-1 rounded-lg bg-bg-alt border border-line text-xs font-semibold text-primary inline-flex items-center gap-1 hover:border-primary"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Open</span>
          </button>
          <button
            type="button"
            onClick={() => openPrintableDocument(o, 'invoice', 'A4')}
            aria-label={`Print invoice ${o.orderNumber}`}
            className="p-2 rounded-lg hover:bg-bg-alt text-muted hover:text-primary"
          >
            <Printer className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-primary">
            {lang === 'bn' ? 'অর্ডার ব্যবস্থাপনা' : 'Orders'}
          </h1>
          <p className="text-xs text-muted">
            Enforced status workflow, atomic stock reservation, courier tracking, and printable invoices.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {canCreateManual && (
            <>
              <button
                type="button"
                onClick={handleGenerateSampleOrder}
                className="min-h-[40px] px-3.5 py-2 rounded-pill border border-line bg-bg-alt text-xs font-semibold text-primary inline-flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-highlight" />
                <span>Generate Sample Order</span>
              </button>
              <button
                type="button"
                onClick={() => setManualOpen(true)}
                className="btn-primary text-xs py-2 px-4 min-h-[40px]"
              >
                <Plus className="w-4 h-4" />
                <span>Manual Order (Phone/FB)</span>
              </button>
            </>
          )}
        </div>
      </div>

      {toast && (
        <div className="p-3 rounded-xl bg-secondary/15 border border-secondary text-secondary text-xs font-semibold">
          {toast}
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <select
          aria-label="Filter by order status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="min-h-[38px] px-3 rounded-pill bg-bg border border-line text-xs"
        >
          <option value="all">All statuses</option>
          {(Object.keys(ORDER_STATUS_LABELS) as OrderStatus[]).map((st) => (
            <option key={st} value={st}>
              {ORDER_STATUS_LABELS[st][lang]}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by payment status"
          value={paymentFilter}
          onChange={(e) => setPaymentFilter(e.target.value)}
          className="min-h-[38px] px-3 rounded-pill bg-bg border border-line text-xs"
        >
          <option value="all">All payment states</option>
          <option value="cod_pending">COD Pending</option>
          <option value="cod_collected">COD Collected</option>
          <option value="paid">Paid</option>
          <option value="unpaid">Unpaid</option>
          <option value="refunded">Refunded</option>
        </select>

        {selectedIds.length > 0 && canWrite && (
          <div className="flex flex-wrap items-center gap-2 ml-auto bg-bg-alt px-3 py-1.5 rounded-xl border border-line text-xs">
            <span className="font-semibold text-primary">{selectedIds.length} selected:</span>
            <button
              type="button"
              onClick={() => {
                selectedIds.forEach((id) => transitionOrderStatus(session, id, 'confirmed'));
                setSelectedIds([]);
                refresh();
                notify('Selected pending orders confirmed.');
              }}
              className="underline text-secondary"
            >
              Confirm
            </button>
            <button
              type="button"
              onClick={() => {
                selectedIds.forEach((id) => {
                  const ord = orders.find((o) => o.id === id);
                  if (ord) openPrintableDocument(ord, 'packing_slip', 'A4');
                });
              }}
              className="underline text-primary"
            >
              Bulk Print Slips
            </button>
          </div>
        )}
      </div>

      <AdminDataTable
        rows={filtered}
        columns={columns}
        selectedIds={selectedIds}
        onToggleSelect={(id) =>
          setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
          )
        }
        onToggleSelectAll={setSelectedIds}
        emptyText="No orders yet. Orders placed from storefront checkout or manual phone orders will appear here."
        exportFilename="sutoghor-orders.csv"
        exportHeaders={['order_number', 'customer_name', 'phone', 'district', 'total', 'payment_status', 'status', 'created_at']}
        exportRow={(o) => [o.orderNumber, o.customerName, o.customerPhone, o.district, o.total, o.paymentStatus, o.status, o.createdAt]}
      />

      {/* Order Detail Modal */}
      {activeOrder && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
          <div className="fixed inset-0 bg-ink/55" onClick={() => setActiveOrder(null)} />
          <div className="relative z-10 w-full max-w-3xl max-h-[90vh] bg-bg border border-line rounded-card shadow-warm-lg flex flex-col overflow-hidden">
            <div className="px-5 py-4 border-b border-line bg-bg-alt flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-primary">
                  Order {activeOrder.orderNumber}
                </h2>
                <p className="text-xs text-muted">
                  Status: <strong>{ORDER_STATUS_LABELS[activeOrder.status]?.[lang]}</strong> · Payment: {activeOrder.paymentStatus}
                </p>
              </div>
              <button type="button" onClick={() => setActiveOrder(null)} aria-label="Close"><X className="w-5 h-5" /></button>
            </div>

            <div className="p-5 overflow-y-auto space-y-5 text-xs sm:text-sm">
              {/* Printable Documents Row */}
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => openPrintableDocument(activeOrder, 'invoice', 'A4')} className="px-3 py-1.5 rounded-pill border border-line bg-bg-alt text-xs font-semibold inline-flex items-center gap-1">
                  <Printer className="w-3.5 h-3.5" /> Invoice (A4)
                </button>
                <button type="button" onClick={() => openPrintableDocument(activeOrder, 'invoice', 'thermal')} className="px-3 py-1.5 rounded-pill border border-line bg-bg-alt text-xs font-semibold inline-flex items-center gap-1">
                  <Printer className="w-3.5 h-3.5" /> Thermal (80mm)
                </button>
                <button type="button" onClick={() => openPrintableDocument(activeOrder, 'packing_slip', 'A4')} className="px-3 py-1.5 rounded-pill border border-line bg-bg-alt text-xs font-semibold inline-flex items-center gap-1">
                  <Printer className="w-3.5 h-3.5" /> Packing Slip
                </button>
                <button type="button" onClick={() => openPrintableDocument(activeOrder, 'label', 'thermal')} className="px-3 py-1.5 rounded-pill border border-line bg-bg-alt text-xs font-semibold inline-flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5" /> Delivery Label
                </button>
              </div>

              {/* Customer & Courier Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-bg-alt/60 border border-line space-y-1">
                  <p className="font-semibold text-primary">Customer & Delivery</p>
                  <p>{activeOrder.customerName} · {activeOrder.customerPhone}</p>
                  <p className="text-muted">{activeOrder.address}, {activeOrder.district}</p>
                  {activeOrder.customerNote && (
                    <p className="text-xs italic text-accent pt-1">Customer note: {activeOrder.customerNote}</p>
                  )}
                </div>

                <div className="p-4 rounded-xl bg-bg-alt/60 border border-line space-y-2">
                  <p className="font-semibold text-primary">Courier & Tracking</p>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Courier (e.g. Steadfast)"
                      defaultValue={activeOrder.courierName}
                      onBlur={(e) => {
                        updateOrderDetails(session, activeOrder.id, { courierName: e.target.value });
                        refresh();
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-bg border border-line text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Tracking #"
                      defaultValue={activeOrder.trackingNumber}
                      onBlur={(e) => {
                        updateOrderDetails(session, activeOrder.id, { trackingNumber: e.target.value });
                        refresh();
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-bg border border-line text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* Items */}
              <div className="border border-line rounded-xl overflow-hidden">
                {activeOrder.items.map((it, idx) => (
                  <div key={idx} className="p-3 flex items-center justify-between gap-3 border-b last:border-b-0 border-line">
                    <div className="flex items-center gap-2.5">
                      {it.imageUrl && <img src={it.imageUrl} alt="" className="w-10 h-12 rounded object-cover border border-line" />}
                      <div>
                        <p className="font-semibold text-primary">{it.productNameEn}</p>
                        <p className="text-xs text-muted">Qty {it.quantity} × ৳{it.unitPrice.toLocaleString()}</p>
                      </div>
                    </div>
                    <span className="font-bold">৳{(it.unitPrice * it.quantity).toLocaleString()}</span>
                  </div>
                ))}
                <div className="p-3 bg-bg-alt/50 flex justify-between font-bold text-primary">
                  <span>Total (incl. ৳{activeOrder.deliveryCharge} delivery)</span>
                  <span>৳{activeOrder.total.toLocaleString()}</span>
                </div>
              </div>

              {/* Enforced Status Workflow Controls */}
              {canWrite && ORDER_TRANSITIONS[activeOrder.status].length > 0 && (
                <div className="p-4 rounded-xl bg-bg-alt border border-line space-y-3">
                  <p className="font-semibold text-primary flex items-center gap-1.5">
                    <RotateCcw className="w-4 h-4 text-accent" />
                    <span>Next Allowed Workflow Transitions</span>
                  </p>
                  <input
                    type="text"
                    value={statusNote}
                    onChange={(e) => setStatusNote(e.target.value)}
                    placeholder="Optional note / cancellation or return reason..."
                    className="w-full px-3 py-2 rounded-lg bg-bg border border-line text-xs"
                  />
                  <label className="inline-flex items-center gap-2 text-xs text-muted">
                    <input
                      type="checkbox"
                      checked={restockOnCancel}
                      onChange={(e) => setRestockOnCancel(e.target.checked)}
                      className="accent-primary"
                    />
                    <span>Restore stock automatically if cancelled or returned</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {ORDER_TRANSITIONS[activeOrder.status].map((nextSt) => (
                      <button
                        key={nextSt}
                        type="button"
                        onClick={() => handleTransition(activeOrder.id, nextSt)}
                        className={`min-h-[38px] px-4 py-1.5 rounded-pill text-xs font-semibold ${
                          nextSt === 'cancelled' || nextSt === 'returned'
                            ? 'bg-accent text-white'
                            : 'bg-primary text-bg'
                        }`}
                      >
                        Mark as {ORDER_STATUS_LABELS[nextSt].en}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Audit Timeline */}
              <div className="space-y-2">
                <p className="font-semibold text-primary">Order Timeline</p>
                <ol className="space-y-2 border-l-2 border-highlight pl-4">
                  {activeOrder.timeline.map((ev, i) => (
                    <li key={i} className="text-xs">
                      <span className="font-semibold text-primary">{ORDER_STATUS_LABELS[ev.toStatus]?.en || ev.toStatus}</span>
                      <span className="text-muted"> · by {ev.actorUsername} · {new Date(ev.createdAt).toLocaleString()}</span>
                      {ev.note && <p className="text-muted">{ev.note}</p>}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Manual Order Modal (Phone / Facebook) */}
      {manualOpen && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-ink/55" onClick={() => setManualOpen(false)} />
          <form
            onSubmit={handleManualCreate}
            className="relative z-10 w-full max-w-lg bg-bg border border-line rounded-card p-5 space-y-4 shadow-warm-lg text-xs sm:text-sm"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-primary">Create Manual Order</h2>
              <button type="button" onClick={() => setManualOpen(false)} aria-label="Close"><X className="w-5 h-5" /></button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                placeholder="Customer Name"
                value={manualForm.customerName}
                onChange={(e) => setManualForm({ ...manualForm, customerName: e.target.value })}
                className="min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
              />
              <input
                type="tel"
                required
                placeholder="Phone (e.g. 017...)"
                value={manualForm.customerPhone}
                onChange={(e) => setManualForm({ ...manualForm, customerPhone: e.target.value })}
                className="min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
              />
              <select
                value={manualForm.source}
                onChange={(e) => setManualForm({ ...manualForm, source: e.target.value as 'manual_phone' | 'manual_facebook' })}
                className="min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
              >
                <option value="manual_phone">Phone Order</option>
                <option value="manual_facebook">Facebook / Messenger</option>
              </select>
              <input
                type="text"
                required
                placeholder="District"
                value={manualForm.district}
                onChange={(e) => setManualForm({ ...manualForm, district: e.target.value })}
                className="min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
              />
            </div>
            <input
              type="text"
              required
              placeholder="Full Delivery Address"
              value={manualForm.address}
              onChange={(e) => setManualForm({ ...manualForm, address: e.target.value })}
              className="w-full min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
            />
            <div className="grid grid-cols-3 gap-2">
              <select
                value={manualForm.productId}
                onChange={(e) => setManualForm({ ...manualForm, productId: e.target.value })}
                className="col-span-2 min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
              >
                {listAdminProducts().map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nameEn} (৳{p.price})
                  </option>
                ))}
              </select>
              <input
                type="number"
                min={1}
                max={20}
                value={manualForm.quantity}
                onChange={(e) => setManualForm({ ...manualForm, quantity: Number(e.target.value) })}
                className="min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setManualOpen(false)} className="btn-secondary text-xs py-2 px-4 min-h-[40px]">Cancel</button>
              <button type="submit" className="btn-primary text-xs py-2 px-5 min-h-[40px]">Create & Reserve Stock</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
