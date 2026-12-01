import React, { useMemo, useState } from 'react';
import {
  Download,
  Trash2,
  AlertCircle,
  TrendingUp,
  Activity
} from 'lucide-react';
import {
  type AdminSession,
  listOrders,
  listAdminProducts,
  listAuditLogs
} from '../lib/adminDataService';
import {
  listReviews,
  listInboxMessages,
  exportFullStoreDataJson,
  deleteSampleOrders
} from '../lib/operationsService';
import { hasPermission } from '../lib/permissions';
import { isSupabaseConfigured } from '../lib/supabaseClient';
import { exportCsv } from '../components/AdminDataTable';

interface Props {
  session: AdminSession;
  lang: 'bn' | 'en';
}

export function AdminDashboardPage({ session, lang }: Props) {
  const [range, setRange] = useState<'today' | '7d' | '30d' | 'all'>('30d');
  const [auditSearch, setAuditSearch] = useState('');
  const [toast, setToast] = useState('');
  const [tick, setTick] = useState(0);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  const products = useMemo(() => listAdminProducts(), [tick]);
  const allOrders = useMemo(() => listOrders(session), [session, tick]);
  const reviews = useMemo(() => listReviews(), [tick]);
  const messages = useMemo(() => listInboxMessages(), [tick]);
  const audits = useMemo(() => listAuditLogs(session), [session, tick]);

  const filteredOrders = useMemo(() => {
    if (range === 'all') return allOrders;
    const days = range === 'today' ? 1 : range === '7d' ? 7 : 30;
    const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
    return allOrders.filter((o) => new Date(o.createdAt).getTime() >= cutoff);
  }, [allOrders, range]);

  const stats = useMemo(() => {
    const valid = filteredOrders.filter((o) => o.status !== 'cancelled');
    const revenue = valid.reduce((s, o) => s + o.total, 0);
    const units = valid.reduce(
      (s, o) => s + o.items.reduce((acc, i) => acc + i.quantity, 0),
      0
    );
    const aov = valid.length ? Math.round(revenue / valid.length) : 0;
    const returned = filteredOrders.filter((o) =>
      ['return_requested', 'returned', 'refunded'].includes(o.status)
    ).length;
    const returnRate = filteredOrders.length
      ? Math.round((returned / filteredOrders.length) * 100)
      : 0;

    // Groupings for charts
    const byStatus: Record<string, number> = {};
    const byDistrict: Record<string, number> = {};
    const byProduct: Record<string, number> = {};

    for (const o of filteredOrders) {
      byStatus[o.status] = (byStatus[o.status] || 0) + 1;
      byDistrict[o.district] = (byDistrict[o.district] || 0) + 1;
      for (const it of o.items) {
        byProduct[it.productNameEn] = (byProduct[it.productNameEn] || 0) + it.quantity;
      }
    }

    return {
      revenue,
      ordersCount: filteredOrders.length,
      aov,
      units,
      returnRate,
      byStatus: Object.entries(byStatus),
      byDistrict: Object.entries(byDistrict).sort((a, b) => b[1] - a[1]).slice(0, 6),
      topProducts: Object.entries(byProduct).sort((a, b) => b[1] - a[1]).slice(0, 5)
    };
  }, [filteredOrders]);

  const attention = {
    toConfirm: allOrders.filter((o) => o.status === 'pending').length,
    toPack: allOrders.filter((o) => o.status === 'confirmed').length,
    lowStock: products.filter((p) => p.stockQuantity - p.stockReserved <= p.lowStockThreshold).length,
    pendingReviews: reviews.filter((r) => r.status === 'pending').length,
    newMessages: messages.filter((m) => m.status === 'new').length
  };

  const filteredAudits = audits.filter((a) => {
    if (!auditSearch.trim()) return true;
    const q = auditSearch.toLowerCase();
    return `${a.actorUsername} ${a.action} ${a.entityType} ${a.entityId || ''}`.toLowerCase().includes(q);
  });

  const handleFullExport = () => {
    const json = exportFullStoreDataJson(session);
    if (!json) return;
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sutoghor-full-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Full store JSON backup downloaded.');
  };

  return (
    <div className="space-y-6">
      {/* Header & Range Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-primary">
            {lang === 'bn' ? 'ড্যাশবোর্ড ও বিশ্লেষণ' : 'Dashboard & Store Health'}
          </h1>
          <p className="text-xs text-muted">
            Backend: {isSupabaseConfigured() ? 'Supabase Live Connected' : 'Local Preview Mode'} · {session.fullName}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(['today', '7d', '30d', 'all'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`min-h-[36px] px-3 py-1 rounded-pill text-xs font-semibold border uppercase ${
                range === r ? 'bg-primary text-bg border-primary' : 'bg-bg border-line text-ink'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {toast && (
        <div className="p-3 rounded-xl bg-secondary/15 border border-secondary text-secondary text-xs font-semibold">
          {toast}
        </div>
      )}

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        {[
          { label: 'Revenue', val: `৳${stats.revenue.toLocaleString()}`, color: 'text-primary' },
          { label: 'Orders', val: String(stats.ordersCount), color: 'text-primary' },
          { label: 'Avg Order Value', val: `৳${stats.aov.toLocaleString()}`, color: 'text-secondary' },
          { label: 'Units Sold', val: String(stats.units), color: 'text-primary' },
          { label: 'Return Rate', val: `${stats.returnRate}%`, color: 'text-accent' }
        ].map((kpi) => (
          <div key={kpi.label} className="p-4 rounded-card bg-bg border border-line shadow-warm">
            <p className="text-[11px] font-semibold text-muted">{kpi.label}</p>
            <p className={`font-display text-2xl font-bold mt-1 ${kpi.color}`}>{kpi.val}</p>
          </div>
        ))}
      </div>

      {/* Needs Attention Strip */}
      <section className="p-4 rounded-card bg-bg border border-line shadow-warm space-y-2.5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-accent flex items-center gap-1.5">
          <AlertCircle className="w-4 h-4" />
          <span>Needs Attention</span>
        </h2>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="px-3 py-1 rounded-pill bg-bg-alt border border-line font-semibold">
            To Confirm: <strong className="text-accent">{attention.toConfirm}</strong>
          </span>
          <span className="px-3 py-1 rounded-pill bg-bg-alt border border-line font-semibold">
            To Pack: <strong className="text-primary">{attention.toPack}</strong>
          </span>
          <span className="px-3 py-1 rounded-pill bg-bg-alt border border-line font-semibold">
            Low Stock: <strong className="text-accent">{attention.lowStock}</strong>
          </span>
          <span className="px-3 py-1 rounded-pill bg-bg-alt border border-line font-semibold">
            Reviews to Moderate: <strong className="text-primary">{attention.pendingReviews}</strong>
          </span>
          <span className="px-3 py-1 rounded-pill bg-bg-alt border border-line font-semibold">
            New Messages: <strong className="text-secondary">{attention.newMessages}</strong>
          </span>
        </div>
      </section>

      {/* Lightweight Bar Charts (Top Products + Orders by District) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="p-5 rounded-card bg-bg border border-line shadow-warm space-y-3">
          <h2 className="font-display text-base font-semibold text-primary flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-accent" />
            <span>Top Products (Units Sold)</span>
          </h2>
          {stats.topProducts.length === 0 ? (
            <p className="text-xs text-muted py-4">Place or generate a sample order to populate charts.</p>
          ) : (
            <div className="space-y-2.5 text-xs">
              {stats.topProducts.map(([name, qty]) => {
                const max = stats.topProducts[0]?.[1] || 1;
                return (
                  <div key={name} className="space-y-1">
                    <div className="flex justify-between">
                      <span className="font-medium text-ink truncate">{name}</span>
                      <span className="font-bold text-primary">{qty}</span>
                    </div>
                    <div className="h-2 rounded-full bg-bg-alt overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full"
                        style={{ width: `${Math.round((qty / max) * 100)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="p-5 rounded-card bg-bg border border-line shadow-warm space-y-3">
          <h2 className="font-display text-base font-semibold text-primary flex items-center gap-2">
            <Activity className="w-4 h-4 text-secondary" />
            <span>Orders by District</span>
          </h2>
          {stats.byDistrict.length === 0 ? (
            <p className="text-xs text-muted py-4">No regional order data in selected range yet.</p>
          ) : (
            <div className="space-y-2.5 text-xs">
              {stats.byDistrict.map(([dist, cnt]) => {
                const max = stats.byDistrict[0]?.[1] || 1;
                return (
                  <div key={dist} className="space-y-1">
                    <div className="flex justify-between">
                      <span className="font-medium text-ink">{dist}</span>
                      <span className="font-bold text-secondary">{cnt}</span>
                    </div>
                    <div className="h-2 rounded-full bg-bg-alt overflow-hidden">
                      <div
                        className="h-full bg-secondary rounded-full"
                        style={{ width: `${Math.round((cnt / max) * 100)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Audit Log & Data Tools */}
      <section className="p-5 rounded-card bg-bg border border-line shadow-warm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-base font-semibold text-primary">Audit Log & Data Export</h2>
          <div className="flex flex-wrap gap-2">
            {hasPermission(session.role, 'settings.basic') && (
              <button
                type="button"
                onClick={handleFullExport}
                className="min-h-[36px] px-3 py-1 rounded-pill border border-line bg-bg-alt text-xs font-semibold text-primary inline-flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" /> Full JSON Backup
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                exportCsv(
                  'sutoghor-audit-log.csv',
                  ['actor', 'action', 'entity_type', 'entity_id', 'created_at'],
                  filteredAudits.map((a) => [a.actorUsername, a.action, a.entityType, a.entityId || '', a.createdAt])
                )
              }
              className="min-h-[36px] px-3 py-1 rounded-pill border border-line bg-bg-alt text-xs font-semibold text-primary inline-flex items-center gap-1"
            >
              <Download className="w-3.5 h-3.5" /> Audit CSV
            </button>
            {hasPermission(session.role, 'orders.write') && (
              <button
                type="button"
                onClick={() => {
                  const res = deleteSampleOrders(session);
                  setTick((t) => t + 1);
                  notify(`Removed ${res.removed} sample test order(s).`);
                }}
                className="min-h-[36px] px-3 py-1 rounded-pill border border-accent/40 bg-accent/10 text-xs font-semibold text-accent inline-flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete Sample Orders
              </button>
            )}
          </div>
        </div>

        <input
          type="search"
          value={auditSearch}
          onChange={(e) => setAuditSearch(e.target.value)}
          placeholder="Search audit log by actor, action, or entity..."
          className="w-full max-w-md min-h-[38px] px-3.5 rounded-pill bg-bg-alt border border-line text-xs"
        />

        <div className="max-h-60 overflow-y-auto divide-y divide-line text-xs">
          {filteredAudits.slice(0, 25).map((a) => (
            <div key={a.id} className="py-2 flex items-center justify-between gap-2">
              <span>
                <strong className="text-primary">@{a.actorUsername}</strong> · {a.action} ({a.entityType}
                {a.entityId ? ` #${a.entityId}` : ''})
              </span>
              <span className="text-muted shrink-0">{new Date(a.createdAt).toLocaleString()}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
