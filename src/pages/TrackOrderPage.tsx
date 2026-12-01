import React, { useState } from 'react';
import { Package, Search, Truck, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PageMeta } from '../components/PageMeta';
import { trackOrderPublic } from '../admin/lib/adminDataService';
import { ORDER_STATUS_LABELS, type OrderStatus } from '../admin/lib/permissions';

export function TrackOrderPage() {
  const { lang } = useStore();
  const [orderNumber, setOrderNumber] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    orderNumber: string;
    status: OrderStatus;
    courierName?: string;
    trackingNumber?: string;
    createdAt: string;
    timeline: Array<{ toStatus: OrderStatus; note: string; createdAt: string }>;
    items: Array<{ productNameEn: string; productNameBn: string; quantity: number }>;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setResult(null);
    setLoading(true);
    const res = await trackOrderPublic(orderNumber, phone);
    setLoading(false);
    if (!res.ok || !res.result) {
      setError(
        res.error ||
          (lang === 'bn'
            ? 'এই অর্ডার নম্বর ও ফোন নম্বরের সাথে কোনো অর্ডার মেলেনি।'
            : 'No matching order found for that order number and phone.')
      );
      return;
    }
    setResult(res.result);
  };

  return (
    <div className="animate-page-fade py-10 lg:py-16 max-w-2xl mx-auto px-4 md:px-6 space-y-6">
      <PageMeta
        title={lang === 'bn' ? 'অর্ডার ট্র্যাক করুন' : 'Track My Order'}
        description="Track your Suto Ghor order status using your order number and phone number."
      />

      <div className="text-center space-y-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-primary/10 text-primary text-xs font-semibold">
          <Truck className="w-3.5 h-3.5 text-accent" />
          <span>{lang === 'bn' ? 'অর্ডার স্ট্যাটাস' : 'Order Status'}</span>
        </span>
        <h1 className="heading-2">
          {lang === 'bn' ? 'আপনার অর্ডার ট্র্যাক করুন' : 'Track your order'}
        </h1>
        <p className="text-sm text-muted">
          {lang === 'bn'
            ? 'আপনার অর্ডার নম্বর এবং অর্ডারে ব্যবহৃত ফোন নম্বর দিন। নিরাপত্তার স্বার্থে এখানে কোনো ব্যক্তিগত ঠিকানা দেখানো হয় না।'
            : 'Enter your order number and phone number used at checkout. For your privacy, only the status timeline is displayed.'}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-bg-alt/70 border border-line rounded-card p-5 sm:p-7 shadow-warm space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="track-order-num" className="block text-xs font-semibold text-primary mb-1">
              {lang === 'bn' ? 'অর্ডার নম্বর' : 'Order Number'}
            </label>
            <input
              id="track-order-num"
              type="text"
              required
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              placeholder="TB-2026-4821"
              className="w-full min-h-[46px] px-4 rounded-xl bg-bg border border-line text-ink"
            />
          </div>
          <div>
            <label htmlFor="track-phone" className="block text-xs font-semibold text-primary mb-1">
              {lang === 'bn' ? 'ফোন নম্বর' : 'Phone Number'}
            </label>
            <input
              id="track-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="017XXXXXXXX"
              className="w-full min-h-[46px] px-4 rounded-xl bg-bg border border-line text-ink"
            />
          </div>
        </div>

        {error && (
          <div role="alert" className="p-3 rounded-xl bg-accent/15 text-accent text-xs font-semibold">
            {error}
          </div>
        )}

        <button type="submit" disabled={loading} className="btn-primary w-full">
          <Search className="w-4 h-4" />
          <span>{lang === 'bn' ? 'স্ট্যাটাস দেখুন' : 'Check Status'}</span>
        </button>
      </form>

      {result && (
        <div className="bg-bg border border-line rounded-card p-5 sm:p-6 shadow-warm space-y-5 animate-page-fade">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-line">
            <div>
              <p className="text-xs text-muted">{lang === 'bn' ? 'অর্ডার নম্বর' : 'Order'}</p>
              <p className="font-display text-lg font-bold text-primary">{result.orderNumber}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-secondary/15 text-secondary text-xs font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{ORDER_STATUS_LABELS[result.status]?.[lang] || result.status}</span>
            </span>
          </div>

          {result.courierName && (
            <p className="text-xs text-muted">
              <strong>Courier:</strong> {result.courierName}
              {result.trackingNumber ? ` · Tracking #${result.trackingNumber}` : ''}
            </p>
          )}

          <div className="space-y-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted flex items-center gap-1.5">
              <Package className="w-3.5 h-3.5 text-accent" />
              <span>{lang === 'bn' ? 'পণ্যসমূহ' : 'Items'}</span>
            </h2>
            <ul className="text-sm space-y-1">
              {result.items.map((it, idx) => (
                <li key={idx} className="text-ink">
                  {lang === 'bn' ? it.productNameBn : it.productNameEn} × {it.quantity}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 pt-2 border-t border-line">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">
              {lang === 'bn' ? 'অর্ডার টাইমলাইন' : 'Status Timeline'}
            </h2>
            <ol className="space-y-3 border-l-2 border-highlight pl-4">
              {result.timeline.map((ev, idx) => (
                <li key={idx} className="text-xs sm:text-sm">
                  <p className="font-semibold text-primary">
                    {ORDER_STATUS_LABELS[ev.toStatus]?.[lang] || ev.toStatus}
                  </p>
                  {ev.note && <p className="text-xs text-muted">{ev.note}</p>}
                  <p className="text-[11px] text-muted/80">
                    {new Date(ev.createdAt).toLocaleString()}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}
