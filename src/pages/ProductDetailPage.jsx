import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Heart,
  ShoppingBag,
  Star,
  Clock,
  ShieldCheck,
  RotateCcw,
  Lock,
  Plus,
  Minus,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ArrowRight,
  MapPin,
  Ruler
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  CATEGORIES,
  SUBCATEGORIES,
  SAMPLE_REVIEWS
} from '../data/products';
import {
  BADGE_LABELS,
  CATEGORY_LABELS,
  formatNumber
} from '../data/translations';
import { PatternBlockFallback } from '../components/Illustrations';
import { ProductCard } from '../components/ProductCard';
import { PatternDivider } from '../components/PatternDivider';
import { DeliveryRibbonMarquee } from '../components/Marquee';
import { DeliveryEstimateBox } from '../components/DeliveryEstimateBox';
import { RecentlyViewedRow } from '../components/RecentlyViewedRow';
import { PageMeta } from '../components/PageMeta';

const SizeCareModal = lazy(() =>
  import('../components/SizeCareModal').then((m) => ({
    default: m.SizeCareModal
  }))
);

export function ProductDetailPage() {
  const { id } = useParams();
  const {
    lang,
    t,
    formatPrice,
    addToCart,
    toggleWishlist,
    isInWishlist,
    recentlyViewed,
    recordRecentlyViewed,
    products: PRODUCTS
  } = useStore();

  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  const categoryMeta = CATEGORIES.find((c) => c.id === product.category);
  const subcategoryMeta = SUBCATEGORIES.find(
    (s) => s.slug === product.subcategory
  );

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [imgError, setImgError] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants?.[0]?.id || 'std'
  );
  const [selectedColor, setSelectedColor] = useState(
    product.colors?.[0]?.id || 'default'
  );
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState('details');
  const [isSizeCareOpen, setIsSizeCareOpen] = useState(false);

  const showSizeCareGuide = [
    'sarees',
    'kantha',
    'community-weaves',
    'accessories'
  ].includes(product.categorySlug);

  // Touch swipe tracking for gallery (Change 6)
  const touchStartX = useRef(0);

  useEffect(() => {
    setActiveImageIdx(0);
    setImgError(false);
    setSelectedVariant(product.variants?.[0]?.id || 'std');
    setSelectedColor(product.colors?.[0]?.id || 'default');
    setQuantity(1);
    setOpenAccordion('details');
    recordRecentlyViewed(product.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product.id]);

  const saved = isInWishlist(product.id);

  // Fair-pay breakdown accordion retained on product pages (Change 1)
  const fairPayBreakdown = [
    {
      label:
        lang === 'en'
          ? 'Artisan group earnings'
          : 'কারিগর গোষ্ঠীর পারিশ্রমিক',
      percent: 45,
      amount: Math.round(product.price * 0.45),
      color: '#3E6B4F'
    },
    {
      label:
        lang === 'en'
          ? 'Natural yarns, clay & materials'
          : 'প্রাকৃতিক সুতা, মাটি ও কাঁচামাল',
      percent: 25,
      amount: Math.round(product.price * 0.25),
      color: '#1F2A5C'
    },
    {
      label:
        lang === 'en'
          ? 'Reusable cotton packaging & delivery'
          : 'সুতি মোড়ক ও ডেলিভারি',
      percent: 15,
      amount: Math.round(product.price * 0.15),
      color: '#E0A526'
    },
    {
      label:
        lang === 'en'
          ? 'Studio & quality verification'
          : 'স্টুডিও ও মান যাচাই',
      percent: 10,
      amount: Math.round(product.price * 0.1),
      color: '#B5472E'
    },
    {
      label:
        lang === 'en'
          ? 'Community loom reinvestment'
          : 'কারিগর কল্যাণ তহবিল',
      percent: 5,
      amount: Math.round(product.price * 0.05),
      color: '#6B6159'
    }
  ];

  const relatedProducts = PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      (p.subcategory === product.subcategory || p.category === product.category)
  )
    .concat(PRODUCTS.filter((p) => p.id !== product.id))
    .filter((v, i, a) => a.findIndex((tItem) => tItem.id === v.id) === i)
    .slice(0, 4);

  const recentProducts = recentlyViewed
    .map((rid) => PRODUCTS.find((p) => p.id === rid))
    .filter(Boolean)
    .slice(0, 4);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (product.images.length <= 1) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      setImgError(false);
      if (diff > 0) {
        setActiveImageIdx((prev) => (prev + 1) % product.images.length);
      } else {
        setActiveImageIdx((prev) =>
          prev === 0 ? product.images.length - 1 : prev - 1
        );
      }
    }
  };

  const catSlug = categoryMeta ? categoryMeta.slug : product.categorySlug;
  const originRegionSlug = product.origin?.slug;
  const moreFromRegionUrl =
    originRegionSlug && originRegionSlug !== 'curated'
      ? `/shop?region=${originRegionSlug}`
      : '/shop/gifts';

  const accordionItems = [
    {
      id: 'details',
      title: lang === 'en' ? 'Details & Fabric' : 'কাপড় ও বিবরণ',
      content: (
        <div className="space-y-2">
          <p className="font-semibold text-primary">
            {product.fabricAndSize[lang]}
          </p>
          <p className="text-xs sm:text-sm text-muted leading-relaxed">
            {lang === 'en'
              ? `Crafted using ${product.origin.technique.en.toLowerCase()}. Slight variations in weave tension or stitch spacing are natural signatures of handmade craft.`
              : `${product.origin.technique.bn} পদ্ধতিতে তৈরি। প্রতিটি সুতা ও নকশা হাতে তৈরি বলে বুনন বা ফোঁড়ের সূক্ষ্ম পার্থক্যই এর আসল হস্তশিল্পের পরিচয়।`}
          </p>
        </div>
      )
    },
    {
      id: 'care',
      title: lang === 'en' ? 'Care Guide' : 'যত্ন নির্দেশিকা',
      content: (
        <div className="space-y-2">
          <p className="text-sm text-ink">{product.careNote[lang]}</p>
          <Link
            to="/delivery-faq#care"
            className="inline-block text-xs font-semibold text-primary hover:text-accent underline"
          >
            {lang === 'en'
              ? 'View full textile & craft care guide →'
              : 'সম্পূর্ণ কাপড় ও কারুশিল্প যত্ন নির্দেশিকা দেখুন →'}
          </Link>
        </div>
      )
    },
    {
      id: 'delivery',
      title: lang === 'en' ? 'Delivery & Returns' : 'ডেলিভারি ও রিটার্ন',
      content: (
        <ul className="space-y-2 text-xs sm:text-sm text-ink">
          <li>
            •{' '}
            {lang === 'en'
              ? 'Dhaka Metro: 2 to 3 working days (৳80, or free over ৳3,000).'
              : 'ঢাকা মহানগর: ২ থেকে ৩ কার্যদিবস (৳৮০, অথবা ৳৩,০০০-এর উপরে বিনামূল্যে)।'}
          </li>
          <li>
            •{' '}
            {lang === 'en'
              ? 'All other districts in Bangladesh: 3 to 5 working days (৳120, or free over ৳3,000).'
              : 'ঢাকার বাইরে সারা দেশে: ৩ থেকে ৫ কার্যদিবস (৳১২০, অথবা ৳৩,০০০-এর উপরে বিনামূল্যে)।'}
          </li>
          <li>
            •{' '}
            {lang === 'en'
              ? '7-day easy returns & exchanges on unworn pieces with original craft card.'
              : 'অব্যবহৃত পণ্য মূল কারুশিল্প কার্ডসহ ৭ দিনের মধ্যে সহজ রিটার্ন বা এক্সচেঞ্জযোগ্য।'}
          </li>
        </ul>
      )
    },
    {
      id: 'fairpay',
      title: lang === 'en' ? 'Fair-Pay Breakdown' : 'ন্যায্য মজুরি হিসাব',
      content: (
        <div className="space-y-3">
          <p className="text-xs text-muted">
            {lang === 'en'
              ? `Where your ${formatPrice(product.price)} purchase goes:`
              : `আপনার ${formatPrice(product.price)} মূল্যের পণ্যের স্বচ্ছ হিসাব:`}
          </p>
          <div className="space-y-2.5">
            {fairPayBreakdown.map((seg) => (
              <div key={seg.label} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-ink">
                    {seg.label} ({formatNumber(seg.percent, lang)}%)
                  </span>
                  <span className="font-bold text-primary">
                    {formatPrice(seg.amount)}
                  </span>
                </div>
                <div className="w-full h-2 rounded-pill bg-bg-alt overflow-hidden">
                  <div
                    className="h-full rounded-pill"
                    style={{
                      width: `${seg.percent}%`,
                      backgroundColor: seg.color
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="animate-page-fade pb-24 lg:pb-16">
      <PageMeta
        title={product.name[lang]}
        description={product.description[lang]}
      />

      <DeliveryRibbonMarquee />

      {/* Breadcrumb Bar */}
      <div className="bg-bg-alt/60 border-b border-line py-3">
        <div className="max-w-content mx-auto px-4 md:px-6">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-muted"
          >
            <Link to="/" className="hover:text-primary">
              {t.common.home}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            <Link to="/shop" className="hover:text-primary">
              {t.nav.shop}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            <Link to={`/shop/${catSlug}`} className="hover:text-primary">
              {CATEGORY_LABELS[product.category]?.[lang] || product.category}
            </Link>
            {subcategoryMeta && (
              <>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                <Link
                  to={`/shop/${catSlug}/${subcategoryMeta.slug}`}
                  className="hover:text-primary"
                >
                  {subcategoryMeta.name[lang]}
                </Link>
              </>
            )}
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            <span className="text-primary font-semibold truncate">
              {product.name[lang]}
            </span>
          </nav>
        </div>
      </div>

      {/* Main Product Section: Swipeable Gallery + Info Panel */}
      <section className="max-w-content mx-auto px-4 md:px-6 pt-6 md:pt-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12">
          {/* Left: Swipeable Gallery */}
          <div className="lg:col-span-6 space-y-3.5">
            <div
              className="relative aspect-[4/5] w-full rounded-card overflow-hidden bg-bg-alt border border-line cursor-zoom-in select-none"
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleMouseMove}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {imgError ? (
                <PatternBlockFallback color="#F0E6D2" accent="#1F2A5C" />
              ) : (
                <img
                  src={product.images[activeImageIdx] || product.images[0]}
                  alt=""
                  aria-hidden="true"
                  onError={() => setImgError(true)}
                  style={
                    isZoomed
                      ? {
                        transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                        transform: 'scale(1.5)'
                      }
                      : undefined
                  }
                  className="w-full h-full object-cover text-transparent transition-transform duration-200"
                />
              )}

              <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-pill bg-primary text-bg text-xs font-semibold shadow-sm">
                {BADGE_LABELS[product.badge]?.[lang] || product.badge}
              </span>

              {product.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setImgError(false);
                      setActiveImageIdx((prev) =>
                        prev === 0 ? product.images.length - 1 : prev - 1
                      );
                    }}
                    aria-label="Previous product image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-bg/90 text-primary border border-line flex items-center justify-center shadow-sm hover:bg-primary hover:text-bg transition"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setImgError(false);
                      setActiveImageIdx(
                        (prev) => (prev + 1) % product.images.length
                      );
                    }}
                    aria-label="Next product image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-bg/90 text-primary border border-line flex items-center justify-center shadow-sm hover:bg-primary hover:text-bg transition"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails */}
            <div className="flex items-center gap-3">
              {product.images.map((imgUrl, idx) => (
                <button
                  key={imgUrl}
                  type="button"
                  onClick={() => {
                    setImgError(false);
                    setActiveImageIdx(idx);
                  }}
                  aria-label={`View image ${idx + 1}`}
                  className={`relative w-18 h-22 sm:w-20 sm:h-24 rounded-xl overflow-hidden border-2 bg-bg-alt transition ${activeImageIdx === idx
                    ? 'border-accent shadow-warm'
                    : 'border-line opacity-70 hover:opacity-100'
                    }`}
                >
                  <img
                    src={imgUrl}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info Panel + Craft Origin Box + Accordions */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              {/* Region pin + Hours + Star rating */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <Link
                    to={moreFromRegionUrl}
                    className="inline-flex items-center gap-1 text-accent hover:underline"
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{product.origin.regionName[lang]}</span>
                  </Link>
                  <span className="inline-flex items-center gap-1 text-secondary">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {formatNumber(product.hoursToMake, lang)}{' '}
                      {t.common.hoursShort}
                    </span>
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-xs">
                  <div className="flex text-highlight">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-current"
                        strokeWidth={1.5}
                      />
                    ))}
                  </div>
                  <span className="font-semibold text-ink">
                    {formatNumber(product.rating, lang)}
                  </span>
                </div>
              </div>

              <h1 className="heading-2">{product.name[lang]}</h1>

              {subcategoryMeta && (
                <p className="text-xs text-muted mt-1">
                  <Link
                    to={`/shop/${catSlug}/${subcategoryMeta.slug}`}
                    className="hover:text-primary underline"
                  >
                    {subcategoryMeta.name[lang]}
                  </Link>
                </p>
              )}

              <div className="mt-3 flex flex-wrap items-baseline gap-3">
                <span className="text-2xl sm:text-3xl font-bold text-ink">
                  {formatPrice(product.price)}
                </span>
                <span className="text-xs text-secondary font-semibold bg-secondary/10 px-2.5 py-1 rounded-pill">
                  {lang === 'en'
                    ? `45% (${formatPrice(Math.round(product.price * 0.45))}) goes directly to artisan groups`
                    : `৪৫% (${formatPrice(Math.round(product.price * 0.45))}) সরাসরি কারিগর গোষ্ঠীর হাতে পৌঁছায়`}
                </span>
              </div>
            </div>

            <p className="text-ink/90 leading-relaxed text-base">
              {product.description[lang]}
            </p>

            {/* Color Selector */}
            {product.colors?.length > 0 && (
              <div>
                <label className="block text-xs font-semibold text-muted mb-2">
                  {lang === 'en' ? 'Natural Dye Tone' : 'প্রাকৃতিক রঙ'}
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((col) => (
                    <button
                      key={col.id}
                      type="button"
                      onClick={() => setSelectedColor(col.id)}
                      className={`min-h-[44px] px-3.5 py-1.5 rounded-pill border text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition ${selectedColor === col.id
                        ? 'border-primary bg-bg-alt font-semibold ring-1 ring-primary'
                        : 'border-line bg-bg hover:bg-bg-alt'
                        }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-ink/20"
                        style={{ backgroundColor: col.hex }}
                      />
                      <span>{col.name[lang]}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Variant / Size Selector */}
            {product.variants?.length > 0 && (
              <div>
                <label className="block text-xs font-semibold text-muted mb-2">
                  {lang === 'en' ? 'Size / Format' : 'সাইজ / সংস্করণ'}
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariant(v.id)}
                      className={`min-h-[44px] px-4 py-1.5 rounded-pill border text-xs sm:text-sm font-medium transition ${selectedVariant === v.id
                        ? 'bg-primary text-bg border-primary'
                        : 'bg-bg border-line text-ink hover:bg-bg-alt'
                        }`}
                    >
                      {v.label[lang]}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Stepper + Primary Add to Cart + Save Button */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center min-h-[48px] rounded-pill border border-line bg-bg-alt px-2">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-10 flex items-center justify-center text-primary hover:text-accent"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-3 text-sm font-bold text-ink">
                  {formatNumber(quantity, lang)}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-10 h-10 flex items-center justify-center text-primary hover:text-accent"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  addToCart(product, quantity, {
                    variant: selectedVariant,
                    color: selectedColor
                  })
                }
                className="btn-primary flex-1 min-w-[180px]"
              >
                <ShoppingBag className="w-5 h-5 shrink-0" strokeWidth={1.5} />
                <span>
                  {t.common.addToCart} · {formatPrice(product.price * quantity)}
                </span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-pressed={saved}
                className={`min-h-[48px] px-4 rounded-pill border font-medium text-sm inline-flex items-center gap-2 transition ${saved
                  ? 'bg-accent text-white border-accent'
                  : 'bg-bg border-primary text-primary hover:bg-bg-alt'
                  }`}
              >
                <Heart
                  className="w-4 h-4"
                  strokeWidth={1.5}
                  fill={saved ? 'currentColor' : 'none'}
                />
                <span>{saved ? t.common.saved : t.common.saveToWishlist}</span>
              </button>
            </div>

            {/* Part 4E: Size and care guide modal trigger (sarees, stoles, bags/sleeves/pouches) */}
            {showSizeCareGuide && (
              <div>
                <button
                  type="button"
                  onClick={() => setIsSizeCareOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary hover:text-accent underline underline-offset-4 transition-colors"
                >
                  <Ruler className="w-4 h-4 text-accent" />
                  <span>{t.home.sizeCare.linkLabel}</span>
                </button>
              </div>
            )}

            {/* Part 4A: Delivery Estimate Checker (64 districts grouped by division) */}
            <DeliveryEstimateBox orderAmount={product.price * quantity} />

            {/* Trust Badges (No "(demo)" wording, Change 2) */}
            <div className="grid grid-cols-3 gap-2 pt-1">
              {[
                {
                  icon: ShieldCheck,
                  label:
                    lang === 'en' ? 'Handmade & verified' : 'হাতে তৈরি ও যাচাইকৃত'
                },
                {
                  icon: RotateCcw,
                  label: lang === 'en' ? '7-day returns' : '৭ দিনে সহজ রিটার্ন'
                },
                {
                  icon: Lock,
                  label:
                    lang === 'en' ? 'Secure checkout' : 'নিরাপদ চেকআউট'
                }
              ].map((badge) => {
                const IconComp = badge.icon;
                return (
                  <div
                    key={badge.label}
                    className="p-2.5 rounded-xl bg-bg-alt/70 border border-line flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-primary"
                  >
                    <IconComp
                      className="w-4 h-4 text-secondary shrink-0"
                      strokeWidth={1.5}
                    />
                    <span className="leading-tight">{badge.label}</span>
                  </div>
                );
              })}
            </div>

            {/* Craft Origin Box (Replaces Maker Box, Change 4B) */}
            <div className="p-5 rounded-card bg-bg-alt border border-line space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-secondary">
                  <MapPin className="w-4 h-4 text-accent shrink-0" />
                  <span>{t.common.craftOrigin}</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-pill bg-bg text-xs font-semibold text-primary border border-line">
                  <Clock className="w-3.5 h-3.5 text-accent" />
                  {formatNumber(product.hoursToMake, lang)} {t.common.hoursToMake}
                </span>
              </div>

              <div className="space-y-1.5">
                <h2 className="font-display text-lg font-semibold text-primary">
                  {product.origin.regionName[lang]} — {product.origin.craft[lang]}
                </h2>
                <p className="text-xs sm:text-sm text-ink/90 leading-relaxed">
                  {product.origin.technique[lang]}
                </p>
              </div>

              <div className="pt-2.5 border-t border-line flex justify-end">
                <Link
                  to={moreFromRegionUrl}
                  className="text-xs font-semibold text-primary hover:text-accent inline-flex items-center gap-1"
                >
                  <span>
                    {originRegionSlug && originRegionSlug !== 'curated'
                      ? lang === 'en'
                        ? `More from ${product.origin.regionName.en}`
                        : `${product.origin.regionName.bn}-এর আরও পণ্য দেখুন`
                      : lang === 'en'
                        ? 'Explore all gift sets'
                        : 'সব উপহার সেট দেখুন'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Accordions for Details, Care, Delivery, and Fair-Pay Breakdown (Change 1 & 6) */}
            <div className="space-y-2.5">
              {accordionItems.map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div
                    key={acc.id}
                    className="rounded-card border border-line bg-bg overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenAccordion((prev) =>
                          prev === acc.id ? '' : acc.id
                        )
                      }
                      aria-expanded={isOpen}
                      className="w-full min-h-[48px] px-4 py-3 text-left flex items-center justify-between gap-3 font-display text-sm sm:text-base font-semibold text-primary bg-bg-alt/50 hover:bg-bg-alt transition"
                    >
                      <span>{acc.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-accent shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''
                          }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="p-4 border-t border-line bg-bg">
                        {acc.content}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <PatternDivider variant="running-stitch" />

      {/* Customer Reviews Section */}
      <section className="py-10 bg-bg-alt/45">
        <div className="max-w-content mx-auto px-4 md:px-6">
          <div className="mb-6">
            <h2 className="heading-3">
              {lang === 'en' ? 'Customer voices' : 'ক্রেতাদের কথা'}
            </h2>
            <p className="text-xs text-muted mt-0.5">
              {t.common.sampleReviewsQuiet}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {SAMPLE_REVIEWS.map((rev) => (
              <div
                key={rev.id}
                className="p-5 rounded-card bg-bg border border-line space-y-2.5"
              >
                <div className="flex text-highlight">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm font-tagline text-ink">
                  “{rev.quote[lang]}”
                </p>
                <p className="text-xs font-semibold text-primary">
                  {rev.reviewer[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* You May Also Like: 2-column grid on mobile (Change 6) */}
      <section className="py-10 max-w-content mx-auto px-4 md:px-6">
        <h2 className="heading-3 mb-6">
          {lang === 'en' ? 'You may also like' : 'আপনার আরও পছন্দ হতে পারে'}
        </h2>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
          {relatedProducts.map((rp) => (
            <ProductCard key={rp.id} product={rp} />
          ))}
        </div>
      </section>

      {/* Recently Viewed (Part 4C: 4-col desktop, horizontal snap mobile, hides when empty) */}
      <RecentlyViewedRow excludeId={product.id} />

      {/* Lazy-loaded Size & Care Guide Modal (Part 4E) */}
      {isSizeCareOpen && (
        <Suspense fallback={null}>
          <SizeCareModal
            isOpen={isSizeCareOpen}
            onClose={() => setIsSizeCareOpen(false)}
          />
        </Suspense>
      )}

      {/* Sticky Mobile Add-to-Cart Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-bg/95 backdrop-blur-md border-t border-line px-4 py-3 flex items-center justify-between gap-3 shadow-2xl">
        <div className="min-w-0">
          <p className="font-display text-sm font-semibold text-primary truncate">
            {product.name[lang]}
          </p>
          <p className="text-base font-bold text-ink">
            {formatPrice(product.price * quantity)}
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            addToCart(product, quantity, {
              variant: selectedVariant,
              color: selectedColor
            })
          }
          className="btn-primary py-2.5 px-5 text-sm shrink-0"
        >
          <ShoppingBag className="w-4 h-4 shrink-0" />
          <span>{t.common.addToCart}</span>
        </button>
      </div>
    </div>
  );
}
