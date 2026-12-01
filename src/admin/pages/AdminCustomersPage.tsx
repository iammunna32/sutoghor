import React, { useMemo, useState } from 'react';
import { Download, ShieldAlert, Eye, X } from 'lucide-react';
import { type AdminSession } from '../lib/adminDataService';
import {
  type CustomerProfile,
  listCustomers,
  updateCustomerMeta,
  anonymizeCustomerData
} from '../lib/operationsService';
import { AdminDataTable, type ColumnDef } from '../components/AdminDataTable';

interface Props {
  session: AdminSession;
  lang: 'bn' | 'en';
  globalSearch: string;
}

export function AdminCustomersPage({ session, lang, globalSearch }: Props) {
  const [customers, setCustomers] = useState<CustomerProfile[]>(() => listCustomers(session));
  const [selected, setSelected] = useState<CustomerProfile | null>(null);
  const [notes, setNotes] = useState('');
  const [toast, setToast] = useState('');

  const refresh = () => setCustomers(listCustomers(session));

  const filtered = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    if (!q) return customers;
    return customers.filter((c) =>
      `${c.fullName} ${c.phone} ${c.district} ${c.tags.join(' ')}`.toLowerCase().includes(q)
    );
  }, [customers, globalSearch]);

  const handleExportProfile = (c: CustomerProfile) => {
    const blob = new Blob([JSON.stringify(c, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `customer-${c.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const columns: ColumnDef<CustomerProfile>[] = [
    {
      key: 'name',
      label: lang === 'bn' ? 'ক্রেতা' : 'Customer',
      sortable: true,
      sortValue: (c) => c.fullName,
      render: (c) => (
        <div>
          <p className="font-semibold text-primary">{c.fullName}</p>
          <p className="text-[11px] text-muted">{c.phone} · {c.district}</p>
        </div>
      )
    },
    {
      key: 'orders',
      label: 'Orders',
      sortable: true,
      sortValue: (c) => c.ordersCount,
      render: (c) => <span className="font-semibold">{c.ordersCount}</span>
    },
    {
      key: 'spent',
      label: 'Total Spent',
      sortable: true,
      sortValue: (c) => c.totalSpent,
      render: (c) => <span className="font-bold text-primary">৳{c.totalSpent.toLocaleString()}</span>
    },
    {
      key: 'actions',
      label: 'Profile & Privacy',
      render: (c) => (
        <button
          type="button"
          onClick={() => {
            setSelected(c);
            setNotes(c.notes);
          }}
          className="px-3 py-1 rounded-pill bg-bg-alt border border-line text-xs font-semibold inline-flex items-center gap-1"
        >
          <Eye className="w-3.5 h-3.5" /> Open
        </button>
      )
    }
  ];

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-primary">
          {lang === 'bn' ? 'ক্রেতা তালিকা ও প্রাইভেসি' : 'Customers & Privacy Tools'}
        </h1>
        <p className="text-xs text-muted">
          View customer history, add notes/tags, export data, or anonymize personal details on privacy request while keeping order totals.
        </p>
      </div>

      {toast && (
        <div className="p-3 rounded-xl bg-secondary/15 border border-secondary text-secondary text-xs font-semibold">
          {toast}
        </div>
      )}

      <AdminDataTable
        rows={filtered}
        columns={columns}
        emptyText="No customers yet. Customers appear automatically when orders are placed."
        exportFilename="sutoghor-customers.csv"
        exportHeaders={['name', 'phone', 'district', 'orders', 'total_spent']}
        exportRow={(c) => [c.fullName, c.phone, c.district, c.ordersCount, c.totalSpent]}
      />

      {selected && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-ink/55" onClick={() => setSelected(null)} />
          <div className="relative z-10 w-full max-w-lg bg-bg border border-line rounded-card p-5 shadow-warm-lg space-y-4 text-xs sm:text-sm">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <h2 className="font-display text-lg font-bold text-primary">{selected.fullName}</h2>
              <button type="button" onClick={() => setSelected(null)} aria-label="Close"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-1 text-xs">
              <p><strong>Phone:</strong> {selected.phone}</p>
              <p><strong>Address:</strong> {selected.address}, {selected.district}</p>
              <p><strong>Orders:</strong> {selected.ordersCount} · <strong>Total Spent:</strong> ৳{selected.totalSpent.toLocaleString()}</p>
            </div>
            <div>
              <label className="block font-semibold text-primary mb-1 text-xs">Internal Notes</label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-bg-alt border border-line text-xs"
              />
              <button
                type="button"
                onClick={() => {
                  updateCustomerMeta(session, selected.id, { notes });
                  refresh();
                  setToast('Customer notes saved.');
                }}
                className="mt-2 btn-secondary text-xs py-1.5 px-4 min-h-[36px]"
              >
                Save Notes
              </button>
            </div>

            <div className="pt-3 border-t border-line flex flex-wrap gap-2 justify-between">
              <button
                type="button"
                onClick={() => handleExportProfile(selected)}
                className="px-3 py-1.5 rounded-pill border border-line bg-bg-alt text-xs font-semibold inline-flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" /> Export Data (JSON)
              </button>

              {!selected.isAnonymized && (
                <button
                  type="button"
                  onClick={() => {
                    if (!window.confirm('Anonymize this customer PII? Order totals will remain for accounting.')) return;
                    anonymizeCustomerData(session, selected.id);
                    refresh();
                    setSelected(null);
                    setToast('Customer PII anonymized while preserving order totals.');
                  }}
                  className="px-3 py-1.5 rounded-pill bg-accent text-white text-xs font-semibold inline-flex items-center gap-1"
                >
                  <ShieldAlert className="w-3.5 h-3.5" /> Anonymize PII
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
