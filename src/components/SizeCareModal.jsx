import React, { useState, useEffect } from 'react';
import { X, Ruler, Droplets, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function SizeCareModal({ isOpen, onClose, initialTab = 'size' }) {
  const { t } = useStore();
  const [tab, setTab] = useState(initialTab);

  useEffect(() => {
    if (!isOpen) return;
    setTab(initialTab);
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, initialTab, onClose]);

  if (!isOpen) return null;

  const sc = t.home.sizeCare;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={sc.linkLabel}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
    >
      <div
        className="fixed inset-0 bg-ink/55 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Bottom sheet on mobile, centered modal on sm+ */}
      <div className="relative z-10 w-full sm:max-w-xl bg-bg border-t sm:border border-line rounded-t-[26px] sm:rounded-card shadow-warm-lg max-h-[85vh] flex flex-col overflow-hidden animate-modal-in">
        {/* Header */}
        <div className="px-5 py-4 border-b border-line flex items-center justify-between gap-3 bg-bg-alt/60">
          <h2 className="font-display text-lg font-bold text-primary">
            {sc.linkLabel}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="w-10 h-10 rounded-full flex items-center justify-center text-primary hover:bg-bg-alt"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div role="tablist" className="px-5 pt-3 flex gap-2 border-b border-line">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'size'}
            onClick={() => setTab('size')}
            className={`min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold border-b-2 inline-flex items-center gap-1.5 transition-colors ${
              tab === 'size'
                ? 'border-accent text-primary'
                : 'border-transparent text-muted hover:text-primary'
            }`}
          >
            <Ruler className="w-4 h-4" />
            <span>{sc.sizeTab}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'care'}
            onClick={() => setTab('care')}
            className={`min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold border-b-2 inline-flex items-center gap-1.5 transition-colors ${
              tab === 'care'
                ? 'border-accent text-primary'
                : 'border-transparent text-muted hover:text-primary'
            }`}
          >
            <Droplets className="w-4 h-4" />
            <span>{sc.careTab}</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-4">
          {tab === 'size' ? (
            <>
              <div className="overflow-x-auto rounded-xl border border-line">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <tbody className="divide-y divide-line">
                    {sc.sizeRows.map((row) => (
                      <tr key={row.type} className="bg-bg even:bg-bg-alt/40">
                        <th
                          scope="row"
                          className="p-3 font-semibold text-primary align-top w-[42%]"
                        >
                          {row.type}
                        </th>
                        <td className="p-3 text-muted leading-relaxed">
                          {row.dims}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-muted flex items-start gap-2 bg-bg-alt/60 p-3 rounded-xl border border-line">
                <Sparkles className="w-4 h-4 text-highlight shrink-0 mt-0.5" />
                <span>{sc.approxNote}</span>
              </p>
            </>
          ) : (
            <ul className="space-y-3">
              {sc.careItems.map((item) => (
                <li
                  key={item.material}
                  className="p-3.5 rounded-xl bg-bg-alt/50 border border-line space-y-1"
                >
                  <h3 className="text-sm font-semibold text-primary">
                    {item.material}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {item.tip}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
