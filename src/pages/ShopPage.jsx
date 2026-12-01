import React, { useState, useEffect, useMemo } from 'react';
import {
  Link,
  useParams,
  useSearchParams,
  useNavigate
} from 'react-router-dom';
import {
  SlidersHorizontal,
  X,
  ChevronRight,
  RotateCcw,
  ArrowUpDown,
  MapPin
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  CATEGORIES,
  SUBCATEGORIES,
  CRAFT_REGIONS
} from '../data/products';
import {
  CATEGORY_LABELS,
  BADGE_LABELS,
  formatNumber
} from '../data/translations';
import { ProductCard } from '../components/ProductCard';
import { EmptyStateIllustration } from '../components/Illustrations';
import { DeliveryRibbonMarquee } from '../components/Marquee';
import { PageMeta } from '../components/PageMeta';

const COLOR_FILTERS = [
  { id: 'indigo', label: { en: 'Indigo (Nil)', bn: 'প্রাকৃতিক নীল' }, hex: '#1F2A5C' },
  { id: 'terracotta', label: { en: 'Madder Terracotta', bn: 'ম্যাডার টেরাকোটা' }, hex: '#B5472E' },
  { id: 'turmeric', label: { en: 'Turmeric Gold', bn: 'কাঁচা হলুদ' }, hex: '#E0A526' },
  { id: 'green', label: { en: 'Leaf Green', bn: 'পাতা সবুজ' }, hex: '#3E6B4F' }
];

const BADGE_OPTIONS = [
  'Handwoven',
  'Hand-stitched',
  'Limited drop',
  'Community-made',
  'Handmade',
  'Gift-ready'
];

function resolveCategory(slugOrId) {
  if (!slugOrId || slugOrId === 'All') return null;
  const lower = slugOrId.toLowerCase();
  return (
    CATEGORIES.find(
      (c) => c.slug.toLowerCase() === lower || c.id.toLowerCase() === lower
    ) || null
  );
}

function resolveSubcategory(subSlug) {
  if (!subSlug || subSlug === 'All') return null;
  const lower = subSlug.toLowerCase();
  return SUBCATEGORIES.find((s) => s.slug.toLowerCase() === lower) || null;
}

function resolveRegion(regionSlug) {
  if (!regionSlug || regionSlug === 'All') return null;
  const lower = regionSlug.toLowerCase();
  return CRAFT_REGIONS.find((r) => r.slug.toLowerCase() === lower) || null;
}

export function ShopPage() {
  const { lang, t, formatPrice, products: PRODUCTS } = useStore();
  const { categorySlug: paramCatSlug, subcategorySlug: paramSubSlug } =
    useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const resolvedSub = useMemo(() => {
    const subParam = paramSubSlug || searchParams.get('sub') || '';
    return resolveSubcategory(subParam);
  }, [paramSubSlug, searchParams]);

  const resolvedCat = useMemo(() => {
    if (resolvedSub) {
      return resolveCategory(resolvedSub.categorySlug);
    }
    const catParam = paramCatSlug || searchParams.get('category') || '';
    return resolveCategory(catParam);
  }, [paramCatSlug, searchParams, resolvedSub]);

  // Craft region reflected in URL (?region=tangail) & Search query (?q=kantha)
  const resolvedRegion = useMemo(() => {
    const regParam = searchParams.get('region') || '';
    return resolveRegion(regParam);
  }, [searchParams]);

  const urlSearchQuery = (searchParams.get('q') || '').trim();

  const selectedCategorySlug = resolvedCat ? resolvedCat.slug : 'All';
  const selectedSubcategorySlug = resolvedSub ? resolvedSub.slug : 'All';
  const selectedRegionSlug = resolvedRegion ? resolvedRegion.slug : 'All';

  const [maxPrice, setMaxPrice] = useState(10000);
  const [selectedColor, setSelectedColor] = useState('All');
  const [selectedBadges, setSelectedBadges] = useState(() => {
    const bdg = searchParams.get('badge');
    return bdg ? [bdg] : [];
  });
  const [sortBy, setSortBy] = useState('featured');
  const [visibleCount, setVisibleCount] = useState(9);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  useEffect(() => {
    const bdg = searchParams.get('badge');
    if (bdg) {
      setSelectedBadges([bdg]);
    }
    setVisibleCount(9);
  }, [paramCatSlug, paramSubSlug, searchParams]);

  const buildUrlWithParams = (path, regionSlug) => {
    const params = new URLSearchParams();
    if (regionSlug && regionSlug !== 'All') {
      params.set('region', regionSlug);
    }
    const qs = params.toString();
    return qs ? `${path}?${qs}` : path;
  };

  const handleSelectCategory = (catSlug) => {
    setVisibleCount(9);
    const basePath = !catSlug || catSlug === 'All' ? '/shop' : `/shop/${catSlug}`;
    navigate(buildUrlWithParams(basePath, selectedRegionSlug));
  };

  const handleSelectSubcategory = (catSlug, subSlug) => {
    setVisibleCount(9);
    const basePath =
      !subSlug || subSlug === 'All'
        ? catSlug && catSlug !== 'All'
          ? `/shop/${catSlug}`
          : '/shop'
        : `/shop/${catSlug}/${subSlug}`;
    navigate(buildUrlWithParams(basePath, selectedRegionSlug));
  };

  const handleSelectRegion = (regionSlug) => {
    setVisibleCount(9);
    const nextParams = new URLSearchParams(searchParams);
    if (!regionSlug || regionSlug === 'All') {
      nextParams.delete('region');
    } else {
      nextParams.set('region', regionSlug);
    }
    setSearchParams(nextParams);
  };

  const toggleBadge = (badge) => {
    setSelectedBadges((prev) =>
      prev.includes(badge)
        ? prev.filter((b) => b !== badge)
        : [...prev, badge]
    );
    setVisibleCount(9);
  };

  const clearAllFilters = () => {
    setMaxPrice(10000);
    setSelectedColor('All');
    setSelectedBadges([]);
    setSortBy('featured');
    setVisibleCount(9);
    navigate('/shop');
  };

  const siblingSubcategories = useMemo(() => {
    if (!resolvedCat) return [];
    return SUBCATEGORIES.filter((s) => s.categorySlug === resolvedCat.slug);
  }, [resolvedCat]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (
        selectedCategorySlug !== 'All' &&
        p.categorySlug !== selectedCategorySlug
      ) {
        return false;
      }
      if (
        selectedSubcategorySlug !== 'All' &&
        p.subcategory !== selectedSubcategorySlug
      ) {
        return false;
      }
      if (
        selectedRegionSlug !== 'All' &&
        p.origin?.slug !== selectedRegionSlug
      ) {
        return false;
      }
      if (p.price > maxPrice) {
        return false;
      }
      if (selectedColor !== 'All') {
        const hasColor = p.colors?.some((c) =>
          c.id.toLowerCase().includes(selectedColor.toLowerCase())
        );
        if (!hasColor) return false;
      }
      if (selectedBadges.length > 0 && !selectedBadges.includes(p.badge)) {
        return false;
      }
      if (urlSearchQuery) {
        const q = urlSearchQuery.toLowerCase();
        const haystack = [
          p.name.en,
          p.name.bn,
          p.origin?.regionName?.en || '',
          p.origin?.regionName?.bn || '',
          p.origin?.craft?.en || '',
          p.origin?.craft?.bn || '',
          p.category,
          p.subcategoryName?.en || '',
          p.subcategoryName?.bn || '',
          p.badge,
          ...(p.tags || [])
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'newest') return b.id.localeCompare(a.id);
      return 0;
    });
  }, [
    selectedCategorySlug,
    selectedSubcategorySlug,
    selectedRegionSlug,
    maxPrice,
    selectedColor,
    selectedBadges,
    sortBy,
    urlSearchQuery,
    PRODUCTS
  ]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  const pageHeadingBn = resolvedSub
    ? resolvedSub.name.bn
    : resolvedCat
      ? resolvedCat.name.bn
      : resolvedRegion
        ? `${resolvedRegion.regionName.bn}-এর কারুশিল্প`
        : 'সব হাতে তৈরি সংগ্রহ';

  const pageHeadingEn = resolvedSub
    ? resolvedSub.name.en
    : resolvedCat
      ? resolvedCat.name.en
      : resolvedRegion
        ? `Crafts from ${resolvedRegion.regionName.en}`
        : 'All Handmade Collections';

  const pageDescription = resolvedSub
    ? resolvedSub.description[lang]
    : resolvedCat
      ? resolvedCat.description[lang]
      : resolvedRegion
        ? resolvedRegion.technique[lang]
        : lang === 'en'
          ? 'Explore sarees, kantha embroidery, community weaves, accessories, and gift sets crafted across Bangladesh.'
          : 'বাংলাদেশের ঐতিহ্যবাহী শাড়ি, নকশিকাঁথা, বুনন, অ্যাক্সেসরিজ ও উপহার সেটের সম্পূর্ণ সংগ্রহ।';

  const activeFilterCount =
    (selectedCategorySlug !== 'All' ? 1 : 0) +
    (selectedSubcategorySlug !== 'All' ? 1 : 0) +
    (selectedRegionSlug !== 'All' ? 1 : 0) +
    (maxPrice < 10000 ? 1 : 0) +
    (selectedColor !== 'All' ? 1 : 0) +
    selectedBadges.length;

  const renderFilterControls = () => (
    <div className="space-y-6">
      {/* 1. Category & Subcategory Filter */}
      <div>
        <h3 className="font-display text-base font-semibold text-primary mb-2.5">
          {lang === 'en' ? 'Category' : 'বিভাগ'}
        </h3>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => handleSelectCategory('All')}
            className={`w-full min-h-[42px] px-3 py-1.5 rounded-xl text-left text-sm flex items-center justify-between transition ${selectedCategorySlug === 'All'
              ? 'bg-primary text-bg font-semibold'
              : 'hover:bg-bg-alt text-ink'
              }`}
          >
            <span>{CATEGORY_LABELS.All[lang]}</span>
            <span
              className={`text-xs ${selectedCategorySlug === 'All' ? 'text-highlight' : 'text-muted'
                }`}
            >
              {formatNumber(PRODUCTS.length, lang)}
            </span>
          </button>

          {CATEGORIES.map((cat) => {
            const isCatSelected = selectedCategorySlug === cat.slug;
            const catCount = PRODUCTS.filter(
              (p) => p.categorySlug === cat.slug
            ).length;
            const catSubs = SUBCATEGORIES.filter(
              (s) => s.categorySlug === cat.slug
            );

            return (
              <div key={cat.slug} className="space-y-1">
                <button
                  type="button"
                  onClick={() => handleSelectCategory(cat.slug)}
                  className={`w-full min-h-[42px] px-3 py-1.5 rounded-xl text-left text-sm flex items-center justify-between transition ${isCatSelected && selectedSubcategorySlug === 'All'
                    ? 'bg-primary text-bg font-semibold'
                    : isCatSelected
                      ? 'bg-primary/15 text-primary font-semibold'
                      : 'hover:bg-bg-alt text-ink'
                    }`}
                >
                  <span>{cat.name[lang]}</span>
                  <span
                    className={`text-xs ${isCatSelected && selectedSubcategorySlug === 'All'
                      ? 'text-highlight'
                      : 'text-muted'
                      }`}
                  >
                    {formatNumber(catCount, lang)}
                  </span>
                </button>

                {isCatSelected && (
                  <div className="pl-3 border-l-2 border-line ml-3 space-y-1 py-1">
                    {catSubs.map((sub) => {
                      const isSubSelected =
                        selectedSubcategorySlug === sub.slug;
                      const subCount = PRODUCTS.filter(
                        (p) => p.subcategory === sub.slug
                      ).length;
                      return (
                        <button
                          key={sub.slug}
                          type="button"
                          onClick={() =>
                            handleSelectSubcategory(cat.slug, sub.slug)
                          }
                          className={`w-full min-h-[36px] px-2.5 py-1.5 rounded-lg text-left text-xs flex items-center justify-between transition ${isSubSelected
                            ? 'bg-accent text-white font-semibold'
                            : 'text-muted hover:text-primary hover:bg-bg-alt'
                            }`}
                        >
                          <span className="truncate pr-1">
                            {sub.name[lang]}
                          </span>
                          <span>{formatNumber(subCount, lang)}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Craft Region Filter (Replaces Artisan & Community filter, Change 4C) */}
      <div className="pt-4 border-t border-line">
        <h3 className="font-display text-base font-semibold text-primary mb-2.5">
          {t.common.craftRegion}
        </h3>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => handleSelectRegion('All')}
            className={`w-full min-h-[40px] px-3 py-1.5 rounded-xl text-left text-xs font-medium transition ${selectedRegionSlug === 'All'
              ? 'bg-primary text-bg font-semibold'
              : 'hover:bg-bg-alt text-ink'
              }`}
          >
            {t.common.allRegions}
          </button>
          {CRAFT_REGIONS.map((reg) => {
            const active = selectedRegionSlug === reg.slug;
            const regCount = PRODUCTS.filter(
              (p) => p.origin?.slug === reg.slug
            ).length;
            return (
              <button
                key={reg.slug}
                type="button"
                onClick={() =>
                  handleSelectRegion(active ? 'All' : reg.slug)
                }
                aria-pressed={active}
                className={`w-full min-h-[40px] px-3 py-1.5 rounded-xl text-left text-xs transition flex items-center justify-between gap-2 ${active
                  ? 'bg-primary text-bg font-semibold'
                  : 'hover:bg-bg-alt text-ink'
                  }`}
              >
                <span className="inline-flex items-center gap-1.5 truncate">
                  <MapPin
                    className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-highlight' : 'text-accent'
                      }`}
                  />
                  <span className="truncate">{reg.regionName[lang]}</span>
                </span>
                <span
                  className={`text-[11px] shrink-0 ${active ? 'text-highlight' : 'text-muted'
                    }`}
                >
                  {formatNumber(regCount, lang)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Price Range Slider */}
      <div className="pt-4 border-t border-line">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-display text-base font-semibold text-primary">
            {lang === 'en' ? 'Max Price' : 'সর্বোচ্চ মূল্য'}
          </h3>
          <span className="text-sm font-bold text-accent">
            {formatPrice(maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min="500"
          max="10000"
          step="250"
          value={maxPrice}
          onChange={(e) => {
            setMaxPrice(Number(e.target.value));
            setVisibleCount(9);
          }}
          aria-label="Maximum price in BDT"
          className="w-full accent-accent cursor-pointer"
        />
        <div className="flex justify-between text-xs text-muted mt-1">
          <span>{formatPrice(0)}</span>
          <span>{formatPrice(5000)}</span>
          <span>{formatPrice(10000)}</span>
        </div>
      </div>

      {/* 4. Natural Dye Color Filter */}
      <div className="pt-4 border-t border-line">
        <h3 className="font-display text-base font-semibold text-primary mb-2.5">
          {lang === 'en' ? 'Natural Dye Color' : 'প্রাকৃতিক রঙ'}
        </h3>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedColor('All')}
            className={`min-h-[36px] px-3 py-1 rounded-pill text-xs font-medium border transition ${selectedColor === 'All'
              ? 'bg-primary text-bg border-primary'
              : 'bg-bg border-line text-ink'
              }`}
          >
            {lang === 'en' ? 'All' : 'সব'}
          </button>
          {COLOR_FILTERS.map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() =>
                setSelectedColor((prev) => (prev === col.id ? 'All' : col.id))
              }
              className={`min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1 rounded-pill text-xs font-medium border transition ${selectedColor === col.id
                ? 'border-primary bg-bg-alt font-semibold ring-1 ring-primary'
                : 'border-line bg-bg hover:bg-bg-alt'
                }`}
            >
              <span
                className="w-3 h-3 rounded-full border border-ink/20"
                style={{ backgroundColor: col.hex }}
              />
              <span>{col.label[lang]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 5. Craft Badges Filter */}
      <div className="pt-4 border-t border-line">
        <h3 className="font-display text-base font-semibold text-primary mb-2.5">
          {lang === 'en' ? 'Craft Badges' : 'কারুশিল্প ট্যাগ'}
        </h3>
        <div className="flex flex-wrap gap-2">
          {BADGE_OPTIONS.map((badge) => {
            const active = selectedBadges.includes(badge);
            return (
              <button
                key={badge}
                type="button"
                onClick={() => toggleBadge(badge)}
                aria-pressed={active}
                className={`min-h-[36px] px-3 py-1 rounded-pill text-xs font-medium border transition ${active
                  ? 'bg-accent text-white border-accent'
                  : 'bg-bg border-line text-ink hover:bg-bg-alt'
                  }`}
              >
                {BADGE_LABELS[badge]?.[lang] || badge}
              </button>
            );
          })}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={clearAllFilters}
          className="w-full min-h-[44px] px-4 py-2 rounded-pill border border-accent text-accent hover:bg-accent hover:text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{t.common.clearFilters}</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="animate-page-fade pb-16">
      <PageMeta
        title={lang === 'bn' ? pageHeadingBn : pageHeadingEn}
        description={pageDescription}
      />

      <DeliveryRibbonMarquee />

      {/* Page Header & Breadcrumb */}
      <section className="bg-bg-alt border-b border-line py-7 md:py-10">
        <div className="max-w-content mx-auto px-4 md:px-6 space-y-3">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-muted"
          >
            <Link to="/" className="hover:text-primary">
              {t.common.home}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            <Link
              to="/shop"
              className={
                !resolvedCat && !resolvedRegion
                  ? 'text-primary font-semibold'
                  : 'hover:text-primary'
              }
            >
              {t.nav.shop}
            </Link>
            {resolvedCat && (
              <>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                <Link
                  to={`/shop/${resolvedCat.slug}`}
                  className={
                    !resolvedSub
                      ? 'text-primary font-semibold'
                      : 'hover:text-primary'
                  }
                >
                  {resolvedCat.name[lang]}
                </Link>
              </>
            )}
            {resolvedSub && (
              <>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                <span className="text-primary font-semibold">
                  {resolvedSub.name[lang]}
                </span>
              </>
            )}
            {resolvedRegion && !resolvedCat && (
              <>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                <span className="text-primary font-semibold">
                  {resolvedRegion.regionName[lang]}
                </span>
              </>
            )}
          </nav>

          <div className="space-y-1">
            <span
              lang="en"
              className="font-english-body text-xs font-semibold uppercase tracking-widest text-accent block"
            >
              {pageHeadingEn}
            </span>
            <h1 lang="bn" className="heading-2 font-bangla-display">
              {pageHeadingBn}
            </h1>
          </div>

          <p className="text-muted text-sm sm:text-base max-w-2xl">
            {pageDescription}
          </p>

          {/* Subcategory Switcher Chips (horizontally scrollable on narrow mobile) */}
          {resolvedCat && siblingSubcategories.length > 0 && (
            <div className="pt-2 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              <button
                type="button"
                onClick={() => handleSelectCategory(resolvedCat.slug)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-pill text-xs sm:text-sm font-semibold border whitespace-nowrap shrink-0 transition ${selectedSubcategorySlug === 'All'
                  ? 'bg-primary text-bg border-primary shadow-warm'
                  : 'bg-bg text-primary border-line hover:border-primary'
                  }`}
              >
                {lang === 'bn'
                  ? `সব ${resolvedCat.name.bn}`
                  : `All ${resolvedCat.name.en}`}{' '}
                (
                {formatNumber(
                  PRODUCTS.filter((p) => p.categorySlug === resolvedCat.slug)
                    .length,
                  lang
                )}
                )
              </button>

              {siblingSubcategories.map((sub) => {
                const isSubActive = selectedSubcategorySlug === sub.slug;
                const count = PRODUCTS.filter(
                  (p) => p.subcategory === sub.slug
                ).length;
                return (
                  <button
                    key={sub.slug}
                    type="button"
                    onClick={() =>
                      handleSelectSubcategory(resolvedCat.slug, sub.slug)
                    }
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-pill text-xs sm:text-sm font-semibold border whitespace-nowrap shrink-0 transition ${isSubActive
                      ? 'bg-accent text-white border-accent shadow-warm'
                      : 'bg-bg text-primary border-line hover:border-primary'
                      }`}
                  >
                    {sub.name[lang]} ({formatNumber(count, lang)})
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Main Content: Sidebar + Product Grid */}
      <div className="max-w-content mx-auto px-4 md:px-6 pt-6 md:pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Desktop Left Sidebar */}
          <aside
            aria-label="Product filters"
            className="hidden lg:block lg:col-span-3"
          >
            <div className="sticky top-24 p-5 rounded-card bg-bg-alt/55 border border-line">
              {renderFilterControls()}
            </div>
          </aside>

          {/* Right Product Grid Area */}
          <div className="lg:col-span-9 space-y-5 min-w-0">
            {/* Sticky Mobile Filter & Compact Sort Bar (Change 6) */}
            <div className="sticky top-[60px] lg:static z-20 flex flex-wrap items-center justify-between gap-2.5 p-3 rounded-card bg-bg/95 backdrop-blur-md lg:bg-bg-alt/65 border border-line shadow-warm lg:shadow-none">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(true)}
                  className="lg:hidden min-h-[42px] px-3.5 py-2 rounded-pill bg-primary text-bg text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <SlidersHorizontal className="w-4 h-4" strokeWidth={1.5} />
                  <span>
                    {lang === 'en' ? 'Filters' : 'ফিল্টার'}
                    {activeFilterCount > 0
                      ? ` (${formatNumber(activeFilterCount, lang)})`
                      : ''}
                  </span>
                </button>

                <p className="text-xs sm:text-sm font-medium text-ink">
                  {t.common.showing}{' '}
                  <span className="font-bold text-primary">
                    {formatNumber(displayedProducts.length, lang)}
                  </span>{' '}
                  {t.common.of}{' '}
                  <span className="font-bold text-primary">
                    {formatNumber(filteredProducts.length, lang)}
                  </span>{' '}
                  {t.common.pieces}
                </p>
              </div>

              {/* Compact Sort Dropdown */}
              <div className="flex items-center gap-1.5">
                <ArrowUpDown className="w-3.5 h-3.5 text-muted hidden sm:block" />
                <label htmlFor="sort-select" className="sr-only sm:not-sr-only text-xs text-muted">
                  {lang === 'en' ? 'Sort:' : 'সাজান:'}
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="min-h-[40px] px-3 py-1 rounded-pill bg-bg border border-line text-xs sm:text-sm font-medium text-primary focus:outline-none focus:border-primary"
                >
                  <option value="featured">
                    {lang === 'en' ? 'Featured' : 'নির্বাচিত'}
                  </option>
                  <option value="price-asc">
                    {lang === 'en' ? 'Price: low–high' : 'মূল্য: কম–বেশি'}
                  </option>
                  <option value="price-desc">
                    {lang === 'en' ? 'Price: high–low' : 'মূল্য: বেশি–কম'}
                  </option>
                  <option value="newest">
                    {lang === 'en' ? 'Newest' : 'নতুন'}
                  </option>
                </select>
              </div>
            </div>

            {/* Active Filter Chips (horizontally scrollable on mobile, Change 6) */}
            {activeFilterCount > 0 && (
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {resolvedCat && (
                  <button
                    type="button"
                    onClick={() => handleSelectCategory('All')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-pill bg-primary/10 text-primary text-xs font-medium whitespace-nowrap shrink-0"
                  >
                    <span>{resolvedCat.name[lang]}</span>
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                {resolvedSub && (
                  <button
                    type="button"
                    onClick={() =>
                      handleSelectCategory(resolvedCat?.slug || 'All')
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-pill bg-accent/15 text-accent text-xs font-semibold whitespace-nowrap shrink-0"
                  >
                    <span>{resolvedSub.name[lang]}</span>
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                {resolvedRegion && (
                  <button
                    type="button"
                    onClick={() => handleSelectRegion('All')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-pill bg-secondary/15 text-secondary text-xs font-semibold whitespace-nowrap shrink-0"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{resolvedRegion.regionName[lang]}</span>
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                {maxPrice < 10000 && (
                  <button
                    type="button"
                    onClick={() => setMaxPrice(10000)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-pill bg-primary/10 text-primary text-xs font-medium whitespace-nowrap shrink-0"
                  >
                    <span>≤ {formatPrice(maxPrice)}</span>
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                {selectedBadges.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => toggleBadge(b)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-pill bg-accent/15 text-accent text-xs font-medium whitespace-nowrap shrink-0"
                  >
                    <span>{BADGE_LABELS[b]?.[lang] || b}</span>
                    <X className="w-3.5 h-3.5" />
                  </button>
                ))}
              </div>
            )}

            {/* Product Grid (2 cols 12px gap on mobile, 3 cols md+) or Empty State */}
            {filteredProducts.length === 0 ? (
              <div className="p-10 rounded-card bg-bg-alt/50 border border-line text-center space-y-4">
                <EmptyStateIllustration className="w-28 h-28 mx-auto" />
                <h2 className="heading-3">
                  {lang === 'en'
                    ? 'No handmade pieces match these filters'
                    : 'এই ফিল্টারে কোনো পণ্য পাওয়া যায়নি'}
                </h2>
                <p className="text-sm text-muted max-w-md mx-auto">
                  {lang === 'en'
                    ? 'Try widening your price range or browse the full category collection.'
                    : 'মূল্যের সীমা বাড়িয়ে দেখুন অথবা এই বিভাগের সব পণ্য দেখুন।'}
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  {resolvedCat && (
                    <button
                      type="button"
                      onClick={() => {
                        setMaxPrice(10000);
                        setSelectedColor('All');
                        setSelectedBadges([]);
                        navigate(`/shop/${resolvedCat.slug}`);
                      }}
                      className="btn-primary text-sm"
                    >
                      {lang === 'bn'
                        ? `সব ${resolvedCat.name.bn} দেখুন`
                        : `Browse all ${resolvedCat.name.en.toLowerCase()}`}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="btn-secondary text-sm"
                  >
                    {t.common.clearFilters}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
                  {displayedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {visibleCount < filteredProducts.length && (
                  <div className="pt-5 text-center">
                    <button
                      type="button"
                      onClick={() =>
                        setVisibleCount((prev) =>
                          Math.min(prev + 9, filteredProducts.length)
                        )
                      }
                      className="btn-secondary w-full sm:w-auto"
                    >
                      <span>
                        {t.common.loadMore} (
                        {formatNumber(
                          filteredProducts.length - visibleCount,
                          lang
                        )}
                        )
                      </span>
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Slide-Up Bottom-Sheet Filter Drawer */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end">
          <div
            className="fixed inset-0 bg-ink/55 backdrop-blur-xs"
            onClick={() => setIsMobileFilterOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Filter products"
            className="relative w-full max-h-[85vh] bg-bg rounded-t-2xl border-t border-line shadow-2xl z-10 flex flex-col justify-between overflow-hidden"
          >
            <div className="p-4 border-b border-line flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-primary">
                {lang === 'en' ? 'Filter Collection' : 'সংগ্রহ ফিল্টার করুন'}
              </h2>
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                aria-label={t.common.close}
                className="w-10 h-10 rounded-full flex items-center justify-center text-primary hover:bg-bg-alt"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto flex-1">
              {renderFilterControls()}
            </div>

            <div className="p-4 bg-bg-alt border-t border-line flex items-center gap-3">
              <button
                type="button"
                onClick={clearAllFilters}
                className="btn-secondary flex-1 text-xs py-2.5"
              >
                {t.common.clearFilters}
              </button>
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                className="btn-primary flex-1 text-xs py-2.5"
              >
                {lang === 'en'
                  ? `Show ${filteredProducts.length} Pieces`
                  : `${formatNumber(filteredProducts.length, 'bn')}টি পণ্য দেখুন`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
