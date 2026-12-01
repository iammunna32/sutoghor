import React, { useState } from 'react';
import { Plus, Tag } from 'lucide-react';
import { type AdminSession } from '../lib/adminDataService';
import { type CouponRecord, listCoupons, saveCoupon } from '../lib/operationsService';

interface Props {
  session: AdminSession;
  lang: 'bn' | 'en';
}

export function AdminDiscountsPage({ session, lang }: Props) {
  const [coupons, setCoupons] = useState<CouponRecord[]>(listCoupons);
  const [form, setForm] = useState<CouponRecord>({
    id: '',
    code: '',
    type: 'percent',
    value: 10,
    minSpend: 1000,
    startDate: '',
    endDate: '',
    usageLimit: 100,
    usedCount: 0,
    applicableCategory: 'all',
    firstOrderOnly: false,
    isActive: true
  });
  const [msg, setMsg] = useState('');

  const refresh = () => setCoupons(listCoupons());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = saveCoupon(session, form);
    if (!res.ok) {
      setMsg(res.error || 'Could not save coupon.');
      return;
    }
    setForm({ ...form, id: '', code: '' });
    refresh();
    setMsg('Coupon saved.');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-primary">
          {lang === 'bn' ? 'ডিসকাউন্ট ও কুপন কোড' : 'Discounts & Coupons'}
        </h1>
        <p className="text-xs text-muted">Percentage, fixed-amount, and free-delivery coupons with usage reporting.</p>
      </div>

      {msg && (
        <div className="p-3 rounded-xl bg-secondary/15 border border-secondary text-secondary text-xs font-semibold">
          {msg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="p-5 rounded-card bg-bg border border-line shadow-warm space-y-3 text-xs sm:text-sm">
        <h2 className="font-display text-base font-semibold text-primary flex items-center gap-1.5">
          <Plus className="w-4 h-4 text-accent" /> Create Coupon
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <input
            type="text"
            required
            placeholder="CODE (e.g. EID20)"
            value={form.code}
            onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
            className="min-h-[40px] px-3 rounded-xl bg-bg-alt border border-line font-mono uppercase"
          />
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value as CouponRecord['type'] })}
            className="min-h-[40px] px-3 rounded-xl bg-bg-alt border border-line"
          >
            <option value="percent">% Percentage</option>
            <option value="fixed">৳ Fixed Amount</option>
            <option value="free_delivery">Free Delivery</option>
          </select>
          <input
            type="number"
            min={0}
            value={form.value}
            onChange={(e) => setForm({ ...form, value: Number(e.target.value) })}
            placeholder="Value"
            className="min-h-[40px] px-3 rounded-xl bg-bg-alt border border-line"
          />
          <input
            type="number"
            min={0}
            value={form.minSpend}
            onChange={(e) => setForm({ ...form, minSpend: Number(e.target.value) })}
            placeholder="Min Spend (৳)"
            className="min-h-[40px] px-3 rounded-xl bg-bg-alt border border-line"
          />
          <button type="submit" className="btn-primary text-xs py-2 px-4 min-h-[40px]">
            Save Coupon
          </button>
        </div>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {coupons.map((cp) => (
          <div key={cp.id} className="p-4 rounded-card bg-bg border border-line shadow-warm flex items-center justify-between gap-3 text-xs">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Tag className="w-3.5 h-3.5 text-accent" />
                <span className="font-mono font-bold text-primary text-sm">{cp.code}</span>
                {cp.firstOrderOnly && (
                  <span className="px-2 py-0.5 rounded-pill bg-highlight/25 text-primary text-[10px] font-semibold">First Order</span>
                )}
              </div>
              <p className="text-muted">
                {cp.type === 'percent' ? `${cp.value}% off` : cp.type === 'fixed' ? `৳${cp.value} off` : 'Free delivery'} · Min ৳{cp.minSpend} · Used {cp.usedCount}{cp.usageLimit ? `/${cp.usageLimit}` : ''}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                saveCoupon(session, { ...cp, isActive: !cp.isActive });
                refresh();
              }}
              className={`px-3 py-1 rounded-pill font-semibold ${
                cp.isActive ? 'bg-secondary/15 text-secondary' : 'bg-bg-alt text-muted border border-line'
              }`}
            >
              {cp.isActive ? 'Active' : 'Paused'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
