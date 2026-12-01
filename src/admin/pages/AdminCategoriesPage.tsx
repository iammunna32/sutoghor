import React, { useState } from 'react';
import { ArrowUp, ArrowDown, Save } from 'lucide-react';
import {
  type AdminSession,
  type CategoryRecord,
  type RegionRecord,
  listCategories,
  saveCategories,
  listRegions,
  saveRegions
} from '../lib/adminDataService';
import { hasPermission } from '../lib/permissions';

interface Props {
  session: AdminSession;
  lang: 'bn' | 'en';
}

export function AdminCategoriesPage({ session, lang }: Props) {
  const [categories, setCategories] = useState<CategoryRecord[]>(listCategories);
  const [regions, setRegions] = useState<RegionRecord[]>(listRegions);
  const [toast, setToast] = useState('');

  const canWrite = hasPermission(session.role, 'categories.write');

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const moveCategory = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= categories.length) return;
    const next = [...categories];
    [next[idx], next[target]] = [next[target], next[idx]];
    const ordered = next.map((c, i) => ({ ...c, sortOrder: i }));
    setCategories(ordered);
    saveCategories(session, ordered);
    notify('Category order saved.');
  };

  const handleSaveCategories = () => {
    const res = saveCategories(session, categories);
    if (res.ok) notify(lang === 'bn' ? 'বিভাগ সংরক্ষিত হয়েছে।' : 'Categories saved.');
  };

  const handleSaveRegions = () => {
    const res = saveRegions(session, regions);
    if (res.ok) notify(lang === 'bn' ? 'অঞ্চল সংরক্ষিত হয়েছে।' : 'Craft regions saved.');
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-primary">
          {lang === 'bn' ? 'বিভাগ ও কারুশিল্প অঞ্চল' : 'Categories & Craft Regions'}
        </h1>
        <p className="text-xs text-muted">
          Reorder or rename categories and craft regions. Slug changes automatically create redirects.
        </p>
      </div>

      {toast && (
        <div className="p-3 rounded-xl bg-secondary/15 border border-secondary text-secondary text-xs font-semibold">
          {toast}
        </div>
      )}

      {/* Categories */}
      <section className="bg-bg border border-line rounded-card p-5 space-y-4 shadow-warm">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-primary">Categories ({categories.length})</h2>
          {canWrite && (
            <button type="button" onClick={handleSaveCategories} className="btn-primary text-xs py-2 px-4 min-h-[38px]">
              <Save className="w-3.5 h-3.5" />
              <span>Save Categories</span>
            </button>
          )}
        </div>

        <div className="space-y-3">
          {categories.map((cat, idx) => (
            <div key={cat.slug} className="p-3.5 rounded-xl bg-bg-alt/60 border border-line flex flex-wrap items-center gap-3">
              <div className="flex flex-col gap-1">
                <button
                  type="button"
                  disabled={!canWrite}
                  onClick={() => moveCategory(idx, -1)}
                  aria-label="Move up"
                  className="p-1 rounded bg-bg border border-line disabled:opacity-40"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={!canWrite}
                  onClick={() => moveCategory(idx, 1)}
                  aria-label="Move down"
                  className="p-1 rounded bg-bg border border-line disabled:opacity-40"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="flex-1 min-w-[200px] grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                <input
                  type="text"
                  disabled={!canWrite}
                  value={cat.nameEn}
                  onChange={(e) => {
                    const next = [...categories];
                    next[idx] = { ...cat, nameEn: e.target.value };
                    setCategories(next);
                  }}
                  className="px-3 py-2 rounded-lg bg-bg border border-line"
                  placeholder="English name"
                />
                <input
                  type="text"
                  disabled={!canWrite}
                  value={cat.nameBn}
                  onChange={(e) => {
                    const next = [...categories];
                    next[idx] = { ...cat, nameBn: e.target.value };
                    setCategories(next);
                  }}
                  className="px-3 py-2 rounded-lg bg-bg border border-line"
                  placeholder="বাংলা নাম"
                />
                <input
                  type="text"
                  disabled={!canWrite}
                  value={cat.slug}
                  onChange={(e) => {
                    const oldSlug = cat.slug;
                    const newSlug = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '');
                    const next = [...categories];
                    next[idx] = { ...cat, slug: newSlug };
                    setCategories(next);
                    if (oldSlug !== newSlug) saveCategories(session, next, oldSlug, newSlug);
                  }}
                  className="px-3 py-2 rounded-lg bg-bg border border-line font-mono"
                  placeholder="slug"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Craft Regions */}
      <section className="bg-bg border border-line rounded-card p-5 space-y-4 shadow-warm">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-primary">Craft Regions ({regions.length})</h2>
          {canWrite && (
            <button type="button" onClick={handleSaveRegions} className="btn-primary text-xs py-2 px-4 min-h-[38px]">
              <Save className="w-3.5 h-3.5" />
              <span>Save Regions</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {regions.map((reg, idx) => (
            <div key={reg.slug} className="p-3.5 rounded-xl bg-bg-alt/60 border border-line space-y-2 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  disabled={!canWrite}
                  value={reg.nameEn}
                  onChange={(e) => {
                    const next = [...regions];
                    next[idx] = { ...reg, nameEn: e.target.value };
                    setRegions(next);
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-bg border border-line font-semibold"
                />
                <input
                  type="text"
                  disabled={!canWrite}
                  value={reg.nameBn}
                  onChange={(e) => {
                    const next = [...regions];
                    next[idx] = { ...reg, nameBn: e.target.value };
                    setRegions(next);
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-bg border border-line font-semibold"
                />
              </div>
              <input
                type="text"
                disabled={!canWrite}
                value={reg.craftEn}
                onChange={(e) => {
                  const next = [...regions];
                  next[idx] = { ...reg, craftEn: e.target.value };
                  setRegions(next);
                }}
                className="w-full px-2.5 py-1.5 rounded-lg bg-bg border border-line text-muted"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
