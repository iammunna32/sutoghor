import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Truck, ChevronDown, CheckCircle2, Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  DISTRICT_GROUPS,
  getSavedDistrictId,
  saveDistrictId,
  getDeliveryEstimate
} from '../data/deliveryDistricts';
import { formatNumber } from '../data/translations';

export function DeliveryEstimateBox({ orderAmount = 0, compact = false }) {
  const { lang, t, formatPrice } = useStore();
  const [districtId, setDistrictId] = useState(getSavedDistrictId);
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');

  const rootRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const onOutside = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  const estimate = useMemo(
    () => getDeliveryEstimate(districtId, orderAmount, lang),
    [districtId, orderAmount, lang]
  );

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DISTRICT_GROUPS;
    return DISTRICT_GROUPS.map((group) => ({
      ...group,
      districts: group.districts.filter(
        (d) =>
          d.en.toLowerCase().includes(q) ||
          d.bn.includes(q) ||
          group.division.en.toLowerCase().includes(q) ||
          group.division.bn.includes(q)
      )
    })).filter((g) => g.districts.length > 0);
  }, [query]);

  const handleSelect = (id) => {
    setDistrictId(id);
    saveDistrictId(id);
    setIsOpen(false);
    setQuery('');
  };

  const dc = t.home.deliveryChecker;

  return (
    <div
      ref={rootRef}
      className={`rounded-card border border-line bg-bg-alt/60 ${
        compact ? 'p-3.5 space-y-2.5' : 'p-4 space-y-3'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor="delivery-district-trigger"
          className="text-xs sm:text-sm font-semibold text-primary flex items-center gap-1.5"
        >
          <Truck className="w-4 h-4 text-accent shrink-0" strokeWidth={1.6} />
          <span>{dc.label}</span>
        </label>

        {/* Searchable Dropdown Trigger */}
        <div className="relative">
          <button
            id="delivery-district-trigger"
            type="button"
            aria-haspopup="listbox"
            aria-expanded={isOpen}
            onClick={() => {
              setIsOpen((prev) => !prev);
              setTimeout(() => inputRef.current?.focus(), 40);
            }}
            className="min-h-[40px] px-3.5 py-1.5 rounded-pill bg-bg border border-line hover:border-primary text-xs sm:text-sm font-semibold text-primary inline-flex items-center gap-2 transition-colors duration-200"
          >
            <span>{estimate.district[lang]}</span>
            <ChevronDown
              className={`w-4 h-4 text-muted transition-transform duration-200 ${
                isOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-1.5 w-64 sm:w-72 rounded-2xl bg-bg border border-line shadow-warm-lg z-30 p-2.5 space-y-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={dc.searchPlaceholder}
                  aria-label={dc.searchPlaceholder}
                  className="w-full min-h-[38px] pl-8 pr-3 py-1 rounded-pill bg-bg-alt border border-line text-xs text-ink placeholder:text-muted focus:outline-none focus:border-primary"
                />
              </div>

              <div
                role="listbox"
                aria-label={dc.label}
                className="max-h-56 overflow-y-auto space-y-2 pr-1"
              >
                {filteredGroups.map((group) => (
                  <div key={group.division.en}>
                    <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-muted sticky top-0 bg-bg">
                      {group.division[lang]}
                    </div>
                    <div className="space-y-0.5">
                      {group.districts.map((dist) => {
                        const selected = dist.id === districtId;
                        return (
                          <button
                            key={dist.id}
                            type="button"
                            role="option"
                            aria-selected={selected}
                            onClick={() => handleSelect(dist.id)}
                            className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between transition-colors ${
                              selected
                                ? 'bg-primary text-bg font-semibold'
                                : 'text-ink hover:bg-bg-alt'
                            }`}
                          >
                            <span>{dist[lang]}</span>
                            <span
                              className={`text-[10px] ${
                                selected ? 'text-highlight' : 'text-muted'
                              }`}
                            >
                              {lang === 'bn' ? dist.en : dist.bn}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Live Result Line */}
      <div
        aria-live="polite"
        className="text-xs sm:text-[13px] text-ink/90 flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-line/70"
      >
        <div>
          <span className="font-semibold text-primary">
            {dc.arrivesAround} {estimate.dateRange}
          </span>
          <span className="text-muted">
            {' '}
            ({formatNumber(estimate.minDays, lang)}–
            {formatNumber(estimate.maxDays, lang)} {dc.daysLabel})
          </span>
        </div>

        <div className="flex items-center gap-1.5 font-semibold">
          {estimate.isFree ? (
            <span className="inline-flex items-center gap-1 text-secondary">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{dc.freeLabel}</span>
            </span>
          ) : (
            <span className="text-primary">
              {dc.chargeLabel}: {formatPrice(estimate.charge)}
            </span>
          )}
        </div>
      </div>

      {!estimate.isFree && (
        <p className="text-[11px] text-muted">{dc.freeHint}</p>
      )}
    </div>
  );
}
