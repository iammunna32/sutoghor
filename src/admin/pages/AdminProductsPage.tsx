import React, { useEffect, useMemo, useState } from 'react';
import {
  Plus,
  Edit3,
  Copy,
  Trash2,
  Upload,
  X,
  ArrowUp,
  ArrowDown,
  Star,
  Image as ImageIcon,
  Sparkles
} from 'lucide-react';
import {
  type AdminSession,
  type AdminProduct,
  type MediaAsset,
  listAdminProducts,
  syncProductsFromSupabase,
  saveAdminProduct,
  deleteAdminProducts,
  bulkUpdateAdminProducts,
  validateAndImportProductsCsv,
  listMediaAssets,
  addMediaAsset
} from '../lib/adminDataService';
import { validateAndProcessMedia } from '../lib/mediaProcessor';
import { hasPermission, getAvailableStock } from '../lib/permissions';
import { AdminDataTable, type ColumnDef } from '../components/AdminDataTable';
import { CATEGORIES, SUBCATEGORIES, CRAFT_REGIONS } from '../../data/products';

interface Props {
  session: AdminSession;
  lang: 'bn' | 'en';
  globalSearch: string;
}

const EMPTY_PRODUCT: AdminProduct = {
  id: '',
  slug: '',
  nameEn: '',
  nameBn: '',
  shortDescEn: '',
  shortDescBn: '',
  longDescEn: '',
  longDescBn: '',
  categorySlug: 'sarees',
  subcategorySlug: 'tangail-cotton-sarees',
  craftRegionSlug: 'tangail',
  craftEn: 'Tangail cotton handloom',
  craftBn: 'টাঙ্গাইল সুতি তাঁত',
  techniqueEn: '',
  techniqueBn: '',
  hoursToMake: 18,
  badges: ['Handwoven'],
  tags: [],
  fabricCareEn: '',
  fabricCareBn: '',
  sizeInfoEn: '',
  sizeInfoBn: '',
  price: 2800,
  compareAtPrice: null,
  costPrice: 1450,
  sku: '',
  stockQuantity: 10,
  stockReserved: 0,
  lowStockThreshold: 3,
  weightGrams: 380,
  isFeatured: false,
  isTopPick: false,
  limitedDropTotal: null,
  seoTitleEn: '',
  seoTitleBn: '',
  seoDescEn: '',
  seoDescBn: '',
  status: 'draft',
  scheduledAt: null,
  images: [
    {
      id: 'img-new-0',
      url: '/images/products/p01-1.svg',
      altEn: '',
      altBn: '',
      focalX: 50,
      focalY: 50,
      isMain: true,
      isHover: false
    }
  ],
  variants: []
};

export function AdminProductsPage({ session, lang, globalSearch }: Props) {
  const [products, setProducts] = useState<AdminProduct[]>(listAdminProducts);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [regionFilter, setRegionFilter] = useState('all');
  const [editing, setEditing] = useState<AdminProduct | null>(null);
  const [editorError, setEditorError] = useState('');
  const [mediaPickerOpen, setMediaPickerOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [csvOpen, setCsvOpen] = useState(false);
  const [csvInput, setCsvInput] = useState(
    'sku,name_en,name_bn,category_slug,subcategory_slug,craft_region_slug,price,stock_quantity,status\nTB-901,Indigo Tangail Saree,নীল টাঙ্গাইল শাড়ি,sarees,tangail-cotton-sarees,tangail,3400,8,published'
  );
  const [csvReport, setCsvReport] = useState<{
    ok: boolean;
    importedCount: number;
    errors: Array<{ row: number; message: string }>;
  } | null>(null);

  const canWrite = hasPermission(session.role, 'products.write');
  const canDelete = hasPermission(session.role, 'products.delete');

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  const refresh = () => setProducts(listAdminProducts());

  useEffect(() => {
    let active = true;
    syncProductsFromSupabase().then((synced) => {
      if (active) setProducts(synced);
    });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    return products.filter((p) => {
      const avail = getAvailableStock({
        stockQuantity: p.stockQuantity,
        stockReserved: p.stockReserved
      });
      if (statusFilter === 'low_stock' && avail > p.lowStockThreshold) return false;
      if (statusFilter === 'out_of_stock' && avail > 0) return false;
      if (statusFilter === 'draft' && p.status !== 'draft') return false;
      if (statusFilter === 'published' && p.status !== 'published') return false;
      if (regionFilter !== 'all' && p.craftRegionSlug !== regionFilter) return false;
      if (q) {
        const hay = `${p.nameEn} ${p.nameBn} ${p.sku} ${p.categorySlug} ${p.craftRegionSlug}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [products, statusFilter, regionFilter, globalSearch]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setEditorError('');
    const slug =
      editing.slug.trim() ||
      editing.nameEn
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
    const res = saveAdminProduct(session, { ...editing, slug });
    if (!res.ok) {
      setEditorError(res.error || 'Validation failed.');
      return;
    }
    setEditing(null);
    refresh();
    notify(lang === 'bn' ? 'পণ্য সংরক্ষিত হয়েছে।' : 'Product saved.');
  };

  const handleDuplicate = (p: AdminProduct) => {
    const copy: AdminProduct = {
      ...p,
      id: '',
      slug: `${p.slug}-copy-${Date.now().toString(36).slice(-3)}`,
      nameEn: `${p.nameEn} (Copy)`,
      nameBn: `${p.nameBn} (কপি)`,
      sku: `${p.sku}-C`,
      status: 'draft'
    };
    const res = saveAdminProduct(session, copy);
    if (res.ok) {
      refresh();
      notify('Product duplicated as draft.');
    }
  };

  const handleBulk = (action: Parameters<typeof bulkUpdateAdminProducts>[2]) => {
    if (!selectedIds.length) return;
    const res = bulkUpdateAdminProducts(session, selectedIds, action);
    if (res.ok) {
      refresh();
      setSelectedIds([]);
      notify(`Updated ${selectedIds.length} product(s).`);
    }
  };

  const handleBulkDelete = () => {
    if (!selectedIds.length) return;
    if (!window.confirm(`Delete ${selectedIds.length} selected product(s)?`)) return;
    const res = deleteAdminProducts(session, selectedIds);
    if (res.ok) {
      refresh();
      setSelectedIds([]);
      notify('Selected products deleted.');
    }
  };

  const handleCsvImport = () => {
    const report = validateAndImportProductsCsv(session, csvInput);
    setCsvReport(report);
    if (report.ok) {
      refresh();
      notify(`Imported ${report.importedCount} product(s).`);
    }
  };

  const moveImage = (idx: number, dir: -1 | 1) => {
    if (!editing) return;
    const target = idx + dir;
    if (target < 0 || target >= editing.images.length) return;
    const next = [...editing.images];
    [next[idx], next[target]] = [next[target], next[idx]];
    setEditing({ ...editing, images: next });
  };

  const handleProductPhotoUpload = async (fileList: FileList | null) => {
    if (!fileList || !editing) return;
    setEditorError('');
    const addedImages = [...editing.images];
    for (const file of Array.from(fileList)) {
      const processed = await validateAndProcessMedia(file);
      if (!processed.ok || processed.isVideo) {
        setEditorError(processed.error || 'Please upload image files only (max 8 MB).');
        continue;
      }
      // Also save into central Media Library automatically
      const asset: MediaAsset = {
        id: `med_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        filename: file.name,
        folder: editing.categorySlug || 'general',
        url: processed.previewUrl,
        mimeType: processed.mimeType,
        sizeBytes: processed.sizeBytes,
        width: processed.width,
        height: processed.height,
        altEn: editing.nameEn || file.name.replace(/\.[^.]+$/, ''),
        altBn: editing.nameBn || '',
        responsiveWidths: processed.responsiveWidths,
        usageCount: 1,
        createdAt: new Date().toISOString()
      };
      addMediaAsset(session, asset);

      addedImages.push({
        id: `pimg_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        url: processed.previewUrl,
        altEn: asset.altEn,
        altBn: asset.altBn,
        focalX: 50,
        focalY: 50,
        isMain: addedImages.length === 0,
        isHover: addedImages.length === 1
      });
    }
    setEditing({ ...editing, images: addedImages });
  };

  const handleAttachFromMedia = (asset: MediaAsset) => {
    if (!editing) return;
    const nextImages = [
      ...editing.images,
      {
        id: `pimg_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        url: asset.url,
        altEn: asset.altEn || editing.nameEn,
        altBn: asset.altBn || editing.nameBn,
        focalX: 50,
        focalY: 50,
        isMain: editing.images.length === 0,
        isHover: editing.images.length === 1
      }
    ];
    setEditing({ ...editing, images: nextImages });
    setMediaPickerOpen(false);
  };

  const columns: ColumnDef<AdminProduct>[] = [
    {
      key: 'name',
      label: lang === 'bn' ? 'পণ্য' : 'Product',
      sortable: true,
      sortValue: (r) => r.nameEn,
      render: (r) => (
        <div className="flex items-center gap-2.5 min-w-[180px]">
          <img
            src={r.images[0]?.url || '/images/products/p01-1.svg'}
            alt=""
            className="w-10 h-12 rounded-lg object-cover border border-line bg-bg-alt shrink-0"
          />
          <div className="min-w-0">
            <p className="font-semibold text-primary truncate">{lang === 'bn' ? r.nameBn : r.nameEn}</p>
            <p className="text-[11px] text-muted truncate">{r.sku} · {r.craftRegionSlug}</p>
          </div>
        </div>
      )
    },
    {
      key: 'category',
      label: lang === 'bn' ? 'বিভাগ' : 'Category',
      sortable: true,
      sortValue: (r) => r.categorySlug,
      render: (r) => <span className="capitalize text-xs">{r.categorySlug}</span>
    },
    {
      key: 'price',
      label: lang === 'bn' ? 'মূল্য' : 'Price',
      sortable: true,
      sortValue: (r) => r.price,
      render: (r) => <span className="font-semibold">৳{r.price.toLocaleString()}</span>
    },
    {
      key: 'stock',
      label: lang === 'bn' ? 'স্টক' : 'Stock',
      sortable: true,
      sortValue: (r) => getAvailableStock({ stockQuantity: r.stockQuantity, stockReserved: r.stockReserved }),
      render: (r) => {
        const avail = getAvailableStock({ stockQuantity: r.stockQuantity, stockReserved: r.stockReserved });
        return (
          <span
            className={`px-2 py-0.5 rounded-pill text-[11px] font-semibold ${
              avail <= 0
                ? 'bg-accent/15 text-accent'
                : avail <= r.lowStockThreshold
                ? 'bg-highlight/25 text-primary'
                : 'bg-secondary/15 text-secondary'
            }`}
          >
            {avail} avail ({r.stockReserved} res)
          </span>
        );
      }
    },
    {
      key: 'status',
      label: lang === 'bn' ? 'স্ট্যাটাস' : 'Status',
      sortable: true,
      sortValue: (r) => r.status,
      render: (r) => (
        <span className="px-2 py-0.5 rounded-pill text-[11px] font-semibold bg-bg-alt border border-line capitalize">
          {r.status}
        </span>
      )
    },
    {
      key: 'actions',
      label: lang === 'bn' ? 'অ্যাকশন' : 'Actions',
      render: (r) => (
        <div className="flex items-center gap-1">
          {canWrite && (
            <>
              <button
                type="button"
                onClick={() => setEditing(r)}
                aria-label={`Edit ${r.nameEn}`}
                className="p-2 rounded-lg hover:bg-bg-alt text-primary"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDuplicate(r)}
                aria-label={`Duplicate ${r.nameEn}`}
                className="p-2 rounded-lg hover:bg-bg-alt text-muted hover:text-primary"
              >
                <Copy className="w-4 h-4" />
              </button>
            </>
          )}
          {canDelete && (
            <button
              type="button"
              onClick={() => {
                if (window.confirm(`Delete "${r.nameEn}"?`)) {
                  deleteAdminProducts(session, [r.id]);
                  refresh();
                  notify('Product deleted.');
                }
              }}
              aria-label={`Delete ${r.nameEn}`}
              className="p-2 rounded-lg hover:bg-accent/10 text-accent"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-primary">
            {lang === 'bn' ? 'পণ্য ব্যবস্থাপনা' : 'Products'}
          </h1>
          <p className="text-xs text-muted">
            {filtered.length} {lang === 'bn' ? 'টি পণ্য' : 'products'}
          </p>
        </div>

        {canWrite && (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setCsvReport(null);
                setCsvOpen(true);
              }}
              className="btn-secondary text-xs py-2 px-4 min-h-[40px]"
            >
              <Upload className="w-4 h-4" />
              <span>CSV Import</span>
            </button>
            <button
              type="button"
              onClick={() => setEditing({ ...EMPTY_PRODUCT })}
              className="btn-primary text-xs py-2 px-4 min-h-[40px]"
            >
              <Plus className="w-4 h-4" />
              <span>{lang === 'bn' ? 'নতুন পণ্য' : 'Add Product'}</span>
            </button>
          </div>
        )}
      </div>

      {toast && (
        <div className="p-3 rounded-xl bg-secondary/15 border border-secondary text-secondary text-xs font-semibold">
          {toast}
        </div>
      )}

      {/* Filter & Bulk Action Bar */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: 'all', label: 'All' },
          { id: 'published', label: 'Published' },
          { id: 'draft', label: 'Drafts' },
          { id: 'low_stock', label: 'Low Stock' },
          { id: 'out_of_stock', label: 'Out of Stock' }
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setStatusFilter(f.id)}
            className={`min-h-[36px] px-3 py-1 rounded-pill text-xs font-semibold border ${
              statusFilter === f.id
                ? 'bg-primary text-bg border-primary'
                : 'bg-bg border-line text-ink'
            }`}
          >
            {f.label}
          </button>
        ))}

        <select
          aria-label="Filter by region"
          value={regionFilter}
          onChange={(e) => setRegionFilter(e.target.value)}
          className="min-h-[36px] px-3 rounded-pill bg-bg border border-line text-xs"
        >
          <option value="all">All regions</option>
          {CRAFT_REGIONS.map((r) => (
            <option key={r.slug} value={r.slug}>
              {r.regionName.en}
            </option>
          ))}
        </select>

        {selectedIds.length > 0 && canWrite && (
          <div className="flex flex-wrap items-center gap-1.5 ml-auto bg-bg-alt px-3 py-1.5 rounded-xl border border-line text-xs">
            <span className="font-semibold text-primary">{selectedIds.length} selected:</span>
            <button type="button" onClick={() => handleBulk({ status: 'published' })} className="underline text-secondary">
              Publish
            </button>
            <button type="button" onClick={() => handleBulk({ status: 'draft' })} className="underline text-muted">
              Unpublish
            </button>
            <button type="button" onClick={() => handleBulk({ pricePercentDelta: 10 })} className="underline text-primary">
              +10% Price
            </button>
            {canDelete && (
              <button type="button" onClick={handleBulkDelete} className="underline text-accent">
                Delete
              </button>
            )}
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
        exportFilename="sutoghor-products.csv"
        exportHeaders={['sku', 'name_en', 'name_bn', 'category_slug', 'craft_region_slug', 'price', 'stock_quantity', 'status']}
        exportRow={(r) => [r.sku, r.nameEn, r.nameBn, r.categorySlug, r.craftRegionSlug, r.price, r.stockQuantity, r.status]}
      />

      {/* Bilingual Side-by-Side Product Editor Modal */}
      {editing && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
          <div className="fixed inset-0 bg-ink/55" onClick={() => setEditing(null)} />
          <form
            onSubmit={handleSave}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] bg-bg border border-line rounded-card shadow-warm-lg flex flex-col overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-line bg-bg-alt flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-primary">
                {editing.id ? `Edit: ${editing.nameEn}` : 'Create New Product'}
              </h2>
              <button type="button" onClick={() => setEditing(null)} aria-label="Close" className="p-2">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-5 text-xs sm:text-sm">
              {editorError && (
                <div className="p-3 rounded-xl bg-accent/15 text-accent font-semibold">{editorError}</div>
              )}

              {/* Bilingual Name & Slug */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-primary mb-1">Name (English) *</label>
                  <input
                    type="text"
                    required
                    value={editing.nameEn}
                    onChange={(e) => setEditing({ ...editing, nameEn: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-primary mb-1">নাম (বাংলা) *</label>
                  <input
                    type="text"
                    required
                    value={editing.nameBn}
                    onChange={(e) => setEditing({ ...editing, nameBn: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-primary mb-1">Slug</label>
                  <input
                    type="text"
                    value={editing.slug}
                    onChange={(e) => setEditing({ ...editing, slug: e.target.value.toLowerCase() })}
                    placeholder="auto-generated-from-english-name"
                    className="w-full min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-primary mb-1">SKU</label>
                  <input
                    type="text"
                    value={editing.sku}
                    onChange={(e) => setEditing({ ...editing, sku: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
                  />
                </div>
              </div>

              {/* Category, Subcategory, Region, Status */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                <div>
                  <label className="block font-semibold text-primary mb-1">Category</label>
                  <select
                    value={editing.categorySlug}
                    onChange={(e) => setEditing({ ...editing, categorySlug: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.slug} value={c.slug}>{c.name.en}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-primary mb-1">Subcategory</label>
                  <select
                    value={editing.subcategorySlug}
                    onChange={(e) => setEditing({ ...editing, subcategorySlug: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
                  >
                    {SUBCATEGORIES.map((s) => (
                      <option key={s.slug} value={s.slug}>{s.name.en}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-primary mb-1">Craft Region</label>
                  <select
                    value={editing.craftRegionSlug}
                    onChange={(e) => setEditing({ ...editing, craftRegionSlug: e.target.value })}
                    className="w-full min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
                  >
                    {CRAFT_REGIONS.map((r) => (
                      <option key={r.slug} value={r.slug}>{r.regionName.en}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-primary mb-1">Status</label>
                  <select
                    value={editing.status}
                    onChange={(e) => setEditing({ ...editing, status: e.target.value as AdminProduct['status'] })}
                    className="w-full min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="scheduled">Scheduled</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </div>

              {/* Pricing & Stock */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block font-semibold text-primary mb-1">Price (৳)</label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={editing.price}
                    onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) })}
                    className="w-full min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-primary mb-1">Cost Price (৳)</label>
                  <input
                    type="number"
                    min={0}
                    value={editing.costPrice ?? ''}
                    onChange={(e) => setEditing({ ...editing, costPrice: e.target.value ? Number(e.target.value) : null })}
                    className="w-full min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-primary mb-1">Stock Qty</label>
                  <input
                    type="number"
                    min={0}
                    value={editing.stockQuantity}
                    onChange={(e) => setEditing({ ...editing, stockQuantity: Number(e.target.value) })}
                    className="w-full min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-primary mb-1">Hours to Make</label>
                  <input
                    type="number"
                    min={1}
                    value={editing.hoursToMake}
                    onChange={(e) => setEditing({ ...editing, hoursToMake: Number(e.target.value) })}
                    className="w-full min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
                  />
                </div>
              </div>

              {/* Bilingual Descriptions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-primary mb-1">Description (English)</label>
                  <textarea
                    rows={3}
                    value={editing.longDescEn}
                    onChange={(e) => setEditing({ ...editing, longDescEn: e.target.value })}
                    className="w-full p-3 rounded-xl bg-bg-alt border border-line"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-primary mb-1">বিবরণ (বাংলা)</label>
                  <textarea
                    rows={3}
                    value={editing.longDescBn}
                    onChange={(e) => setEditing({ ...editing, longDescBn: e.target.value })}
                    className="w-full p-3 rounded-xl bg-bg-alt border border-line"
                  />
                </div>
              </div>

              {/* Product Photos: Direct Upload + Choose from Media Library + Main/Hover + Bilingual Alt Text */}
              <div className="space-y-3 border-t border-line pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-semibold text-primary block">Product Photos</span>
                    <span className="text-[11px] text-muted">Upload directly from your device or pick from Media Library. Choose Main & Hover (2nd) image.</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="min-h-[36px] px-3.5 py-1.5 rounded-pill bg-primary text-bg hover:bg-accent text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Photo</span>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={(e) => handleProductPhotoUpload(e.target.files)}
                        className="hidden"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => setMediaPickerOpen((v) => !v)}
                      className="min-h-[36px] px-3.5 py-1.5 rounded-pill bg-bg-alt border border-line hover:border-primary text-xs font-semibold text-primary inline-flex items-center gap-1.5"
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>{mediaPickerOpen ? 'Hide Media Library' : 'Choose from Media'}</span>
                    </button>
                  </div>
                </div>

                {/* Inline Media Library Picker */}
                {mediaPickerOpen && (
                  <div className="p-3 rounded-xl bg-bg-alt/80 border border-primary/30 space-y-2">
                    <p className="text-[11px] font-semibold text-primary">
                      Click any uploaded image to attach it to this product:
                    </p>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 max-h-44 overflow-y-auto">
                      {listMediaAssets()
                        .filter((m) => !m.mimeType.startsWith('video/'))
                        .map((asset) => (
                          <button
                            key={asset.id}
                            type="button"
                            onClick={() => handleAttachFromMedia(asset)}
                            className="p-1.5 rounded-lg bg-bg border border-line hover:border-accent text-left space-y-1 transition-colors"
                          >
                            <img
                              src={asset.url}
                              alt={asset.altEn}
                              className="w-full h-16 object-contain rounded bg-bg-alt"
                            />
                            <p className="text-[10px] truncate text-muted">{asset.filename}</p>
                          </button>
                        ))}
                    </div>
                  </div>
                )}

                {/* Attached Product Photos List */}
                {editing.images.length === 0 ? (
                  <p className="text-xs text-muted p-4 rounded-xl bg-bg-alt/50 border border-dashed border-line text-center">
                    No photos attached yet. Click “Upload Photo” or “Choose from Media” above.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {editing.images.map((img, idx) => (
                      <div key={img.id} className="p-3 rounded-xl bg-bg-alt border border-line flex flex-wrap items-center gap-3">
                        <img
                          src={img.url}
                          alt={img.altEn || ''}
                          className="w-14 h-16 rounded-lg object-cover border border-line bg-bg shrink-0"
                        />
                        <div className="flex-1 min-w-[170px] grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={img.altEn}
                            onChange={(e) => {
                              const next = [...editing.images];
                              next[idx] = { ...img, altEn: e.target.value };
                              setEditing({ ...editing, images: next });
                            }}
                            placeholder="Alt text (English)"
                            className="px-2.5 py-1.5 rounded-lg bg-bg border border-line text-xs"
                          />
                          <input
                            type="text"
                            value={img.altBn}
                            onChange={(e) => {
                              const next = [...editing.images];
                              next[idx] = { ...img, altBn: e.target.value };
                              setEditing({ ...editing, images: next });
                            }}
                            placeholder="Alt টেক্সট (বাংলা)"
                            className="px-2.5 py-1.5 rounded-lg bg-bg border border-line text-xs"
                          />
                        </div>
                        <div className="flex flex-wrap items-center gap-1">
                          <button
                            type="button"
                            onClick={() => moveImage(idx, -1)}
                            aria-label="Move up"
                            className="p-1.5 rounded bg-bg border border-line"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveImage(idx, 1)}
                            aria-label="Move down"
                            className="p-1.5 rounded bg-bg border border-line"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setEditing({
                                ...editing,
                                images: editing.images.map((im, i) => ({
                                  ...im,
                                  isMain: i === idx,
                                  isHover: i === idx ? false : im.isHover
                                }))
                              })
                            }
                            className={`px-2 py-1 rounded text-[11px] font-semibold inline-flex items-center gap-0.5 ${
                              img.isMain ? 'bg-primary text-highlight' : 'bg-bg border border-line'
                            }`}
                          >
                            <Star className="w-3 h-3" /> Main
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setEditing({
                                ...editing,
                                images: editing.images.map((im, i) => ({
                                  ...im,
                                  isHover: i === idx,
                                  isMain: i === idx ? false : im.isMain
                                }))
                              })
                            }
                            className={`px-2 py-1 rounded text-[11px] font-semibold inline-flex items-center gap-0.5 ${
                              img.isHover ? 'bg-secondary text-white' : 'bg-bg border border-line'
                            }`}
                          >
                            <Sparkles className="w-3 h-3" /> Hover
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setEditing({
                                ...editing,
                                images: editing.images.filter((_, i) => i !== idx)
                              })
                            }
                            aria-label="Remove photo"
                            className="p-1.5 rounded bg-bg border border-line text-accent hover:bg-accent/10"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-line bg-bg-alt flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} className="btn-secondary text-xs py-2 px-4 min-h-[40px]">
                Cancel
              </button>
              <button type="submit" className="btn-primary text-xs py-2 px-5 min-h-[40px]">
                Save Product
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Atomic CSV Import Modal */}
      {csvOpen && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-ink/55" onClick={() => setCsvOpen(false)} />
          <div className="relative z-10 w-full max-w-2xl bg-bg border border-line rounded-card p-5 space-y-4 shadow-warm-lg">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-primary">CSV Product Import (Atomic)</h2>
              <button type="button" onClick={() => setCsvOpen(false)} aria-label="Close"><X className="w-5 h-5" /></button>
            </div>
            <p className="text-xs text-muted">
              Every row is validated with Zod before importing. If any row has an error, nothing is imported.
            </p>
            <textarea
              rows={6}
              value={csvInput}
              onChange={(e) => setCsvInput(e.target.value)}
              className="w-full p-3 rounded-xl bg-bg-alt border border-line font-mono text-xs"
            />
            {csvReport && (
              <div
                className={`p-3 rounded-xl text-xs ${
                  csvReport.ok ? 'bg-secondary/15 text-secondary' : 'bg-accent/15 text-accent'
                }`}
              >
                {csvReport.ok ? (
                  <p className="font-semibold">✓ Imported {csvReport.importedCount} product(s) successfully.</p>
                ) : (
                  <ul className="list-disc pl-4 space-y-1">
                    {csvReport.errors.map((err, i) => (
                      <li key={i}>Row {err.row}: {err.message}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setCsvOpen(false)} className="btn-secondary text-xs py-2 px-4 min-h-[40px]">Close</button>
              <button type="button" onClick={handleCsvImport} className="btn-primary text-xs py-2 px-5 min-h-[40px]">Validate & Import</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
