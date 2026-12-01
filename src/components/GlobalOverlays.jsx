import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  X,
  ShoppingBag,
  Heart,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ArrowUp,
  MessageCircle,
  Truck,
  CheckCircle2,
  Clock,
  Tag,
  MapPin
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BADGE_LABELS, formatNumber } from '../data/translations';
import { EmptyStateIllustration } from './Illustrations';

const SearchOverlay = lazy(() =>
  import('./SearchOverlay').then((m) => ({ default: m.SearchOverlay }))
);

export function GlobalOverlays() {
  const {
    lang,
    t,
    formatPrice,
    cart,
    cartCount,
    subtotal,
    discountAmount,
    deliveryFee,
    grandTotal,
    isPromoApplied,
    applyPromoCode,
    updateCartQuantity,
    removeFromCart,
    addToCart,
    wishlist,
    toggleWishlist,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    isWishlistDrawerOpen,
    setIsWishlistDrawerOpen,
    isSearchOpen,
    setIsSearchOpen,
    isTrackOrderOpen,
    setIsTrackOrderOpen,
    quickViewProduct,
    setQuickViewProduct,
    toasts,
    removeToast,
    products: PRODUCTS
  } = useStore();

  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [qvImageIdx, setQvImageIdx] = useState(0);
  const [qvVariant, setQvVariant] = useState('');
  const [qvColor, setQvColor] = useState('');
  const [trackOrderId, setTrackOrderId] = useState('TB-2026-8492');
  const [trackSubmitted, setTrackSubmitted] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    if (quickViewProduct) {
      setQvImageIdx(0);
      setQvVariant(quickViewProduct.variants?.[0]?.id || 'default');
      setQvColor(quickViewProduct.colors?.[0]?.id || 'default');
    }
  }, [quickViewProduct]);

  useEffect(() => {
    let rafId = null;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        const next = window.scrollY > 520;
        setShowBackToTop((prev) => (prev === next ? prev : next));
        rafId = null;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const wishlistedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const handlePromoSubmit = (e) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    if (!res.ok) {
      setPromoError(res.error);
    } else {
      setPromoError('');
    }
  };

  return (
    <>
      {/* 1. LAZY-LOADED SEARCH OVERLAY (Part 4B & Part 6: index built only on first open) */}
      {isSearchOpen && (
        <Suspense fallback={null}>
          <SearchOverlay onClose={() => setIsSearchOpen(false)} />
        </Suspense>
      )}

      {/* 2. MINI CART DRAWER (Full-width on mobile, Change 6) */}
      {isCartDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-ink/50 backdrop-blur-xs"
            onClick={() => setIsCartDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.cart}
            className="relative w-full sm:max-w-md bg-bg h-full shadow-2xl z-10 flex flex-col justify-between animate-drawer-in"
          >
            <div className="p-4 sm:p-5 border-b border-line flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-primary" strokeWidth={1.5} />
                <h2 className="font-display text-xl font-semibold text-primary">
                  {t.nav.cart} ({formatNumber(cartCount, lang)})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartDrawerOpen(false)}
                aria-label={t.common.close}
                className="w-11 h-11 rounded-full flex items-center justify-center text-primary hover:bg-bg-alt"
              >
                <X className="w-6 h-6" strokeWidth={1.5} />
              </button>
            </div>

            <div className="px-4 sm:px-5 py-2.5 bg-bg-alt border-b border-line text-xs text-ink flex items-center gap-2">
              <Truck className="w-4 h-4 text-secondary shrink-0" strokeWidth={1.5} />
              {subtotal >= 3000 ? (
                <span className="font-medium text-secondary">
                  {lang === 'en'
                    ? 'You qualify for free nationwide delivery!'
                    : 'আপনি বিনামূল্যে ডেলিভারি সুবিধা পাচ্ছেন!'}
                </span>
              ) : (
                <span>
                  {lang === 'en'
                    ? `Add ${formatPrice(3000 - subtotal)} more for free delivery over ৳3,000.`
                    : `বিনামূল্যে ডেলিভারির জন্য আরও ${formatPrice(3000 - subtotal)} যোগ করুন।`}
                </span>
              )}
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-12 space-y-4">
                  <EmptyStateIllustration className="w-28 h-28 mx-auto" />
                  <p className="text-muted text-sm">
                    {lang === 'en'
                      ? 'Your shopping bag is empty. Explore handmade sarees, kantha, and gifts.'
                      : 'আপনার শপিং ব্যাগ খালি। হাতে বোনা শাড়ি, কাঁথা ও উপহার দেখুন।'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartDrawerOpen(false);
                      navigate('/shop');
                    }}
                    className="btn-primary text-sm"
                  >
                    {t.common.shopTheCollection}
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.cartKey}
                    className="flex gap-3 p-3 rounded-card bg-bg-alt/70 border border-line"
                  >
                    <Link
                      to={`/product/${item.product.id}`}
                      onClick={() => setIsCartDrawerOpen(false)}
                      className="w-20 h-24 rounded-lg overflow-hidden border border-line bg-bg-alt shrink-0"
                    >
                      <img
                        src={item.product.images[0]}
                        alt=""
                        aria-hidden="true"
                        className="w-full h-full object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-sm font-semibold text-primary leading-snug">
                          {item.customTitle
                            ? item.customTitle[lang]
                            : item.product.name[lang]}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.cartKey)}
                          aria-label="Remove item"
                          className="text-muted hover:text-accent p-1"
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                      </div>

                      <p className="text-xs text-muted mt-0.5 inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-accent shrink-0" />
                        <span>{item.product.origin.regionName[lang]}</span>
                      </p>

                      {item.customGift && (
                        <div className="mt-1.5 p-2 rounded-lg bg-bg border border-line text-[11px] text-ink space-y-0.5">
                          <p className="font-semibold text-primary">
                            {lang === 'en' ? 'Selected Box Items:' : 'বক্সের পণ্যসমূহ:'}{' '}
                            {item.customGift.items.map((i) => i.name[lang]).join(', ')}
                          </p>
                          {item.customGift.messageCard && (
                            <p className="italic text-muted">
                              “{item.customGift.messageCard}”
                            </p>
                          )}
                        </div>
                      )}

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-pill border border-line bg-bg">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.cartKey, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="w-9 h-9 flex items-center justify-center text-primary hover:text-accent"
                          >
                            <Minus className="w-3.5 h-3.5" strokeWidth={1.5} />
                          </button>
                          <span className="px-2.5 text-xs font-semibold">
                            {formatNumber(item.quantity, lang)}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.cartKey, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="w-9 h-9 flex items-center justify-center text-primary hover:text-accent"
                          >
                            <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-ink">
                          {formatPrice(item.lineTotal)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-4 sm:p-5 bg-bg-alt border-t border-line space-y-4">
                <form onSubmit={handlePromoSubmit} className="flex gap-2">
                  <div className="relative flex-1 min-w-0">
                    <Tag className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder={
                        lang === 'en'
                          ? 'Promo code (SUTOGHOR10)'
                          : 'প্রোমো কোড (SUTOGHOR10)'
                      }
                      className="w-full min-h-[44px] pl-9 pr-3 py-1.5 rounded-pill bg-bg border border-line text-base sm:text-xs text-ink uppercase"
                    />
                  </div>
                  <button
                    type="submit"
                    className="min-h-[44px] px-4 rounded-pill bg-primary text-bg text-xs font-semibold hover:bg-accent transition shrink-0"
                  >
                    {lang === 'en' ? 'Apply' : 'প্রয়োগ'}
                  </button>
                </form>
                {promoError && (
                  <p className="text-xs text-accent font-medium">{promoError}</p>
                )}

                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-muted">
                    <span>{lang === 'en' ? 'Subtotal' : 'উপমোট'}</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  {isPromoApplied && (
                    <div className="flex justify-between text-secondary font-medium">
                      <span>SUTOGHOR10 (10%)</span>
                      <span>-{formatPrice(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-muted">
                    <span>{lang === 'en' ? 'Delivery estimate' : 'ডেলিভারি চার্জ'}</span>
                    <span>
                      {deliveryFee === 0
                        ? lang === 'en'
                          ? 'Free'
                          : 'বিনামূল্যে'
                        : formatPrice(deliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-primary pt-2 border-t border-line">
                    <span>{lang === 'en' ? 'Total' : 'সর্বমোট'}</span>
                    <span>{formatPrice(grandTotal)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    to="/cart"
                    onClick={() => setIsCartDrawerOpen(false)}
                    className="btn-secondary text-sm py-2.5 text-center"
                  >
                    {lang === 'en' ? 'View Bag' : 'ব্যাগ দেখুন'}
                  </Link>
                  <Link
                    to="/cart?checkout=1"
                    onClick={() => setIsCartDrawerOpen(false)}
                    className="btn-primary text-sm py-2.5 text-center"
                  >
                    {lang === 'en' ? 'Checkout' : 'চেকআউট'}
                  </Link>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* 3. WISHLIST DRAWER */}
      {isWishlistDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-ink/50 backdrop-blur-xs"
            onClick={() => setIsWishlistDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.wishlist}
            className="relative w-full sm:max-w-md bg-bg h-full shadow-2xl z-10 flex flex-col justify-between"
          >
            <div className="p-4 sm:p-5 border-b border-line flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-accent" strokeWidth={1.5} />
                <h2 className="font-display text-xl font-semibold text-primary">
                  {t.nav.wishlist} ({formatNumber(wishlistedProducts.length, lang)})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsWishlistDrawerOpen(false)}
                aria-label={t.common.close}
                className="w-11 h-11 rounded-full flex items-center justify-center text-primary hover:bg-bg-alt"
              >
                <X className="w-6 h-6" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5">
              {wishlistedProducts.length === 0 ? (
                <div className="text-center py-12 space-y-4">
                  <EmptyStateIllustration className="w-28 h-28 mx-auto" />
                  <p className="text-sm text-muted">
                    {lang === 'en'
                      ? 'Tap the heart on any piece to save it here for later.'
                      : 'যেকোনো পণ্যের হার্ট আইকনে ট্যাপ করে এখানে সংরক্ষণ করে রাখুন।'}
                  </p>
                </div>
              ) : (
                wishlistedProducts.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center gap-3.5 p-3 rounded-card bg-bg-alt/70 border border-line"
                  >
                    <Link
                      to={`/product/${p.id}`}
                      onClick={() => setIsWishlistDrawerOpen(false)}
                      className="w-20 h-24 rounded-lg overflow-hidden border border-line bg-bg-alt shrink-0"
                    >
                      <img
                        src={p.images[0]}
                        alt=""
                        aria-hidden="true"
                        className="w-full h-full object-cover"
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-accent shrink-0" />
                        <span>{p.origin.regionName[lang]}</span>
                      </p>
                      <Link
                        to={`/product/${p.id}`}
                        onClick={() => setIsWishlistDrawerOpen(false)}
                        className="font-display text-sm font-semibold text-primary hover:text-accent block truncate"
                      >
                        {p.name[lang]}
                      </Link>
                      <p className="text-sm font-semibold text-ink mt-1">
                        {formatPrice(p.price)}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            addToCart(p, 1);
                            setIsWishlistDrawerOpen(false);
                          }}
                          className="min-h-[36px] px-3 py-1.5 rounded-pill bg-primary text-bg hover:bg-accent text-xs font-medium transition"
                        >
                          {t.common.addToCart}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(p.id)}
                          className="text-xs text-muted hover:text-accent underline"
                        >
                          {lang === 'en' ? 'Remove' : 'মুছুন'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </aside>
        </div>
      )}

      {/* 4. QUICK VIEW MODAL */}
      {quickViewProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={quickViewProduct.name[lang]}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            className="fixed inset-0 bg-ink/60 backdrop-blur-xs"
            onClick={() => setQuickViewProduct(null)}
            aria-hidden="true"
          />
          <div className="relative w-full max-w-3xl bg-bg border border-line rounded-card shadow-warm-lg overflow-hidden z-10 grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto animate-modal-in">
            <button
              type="button"
              onClick={() => setQuickViewProduct(null)}
              aria-label={t.common.close}
              className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-bg/90 text-primary flex items-center justify-center hover:bg-bg-alt"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>

            <div className="md:col-span-6 bg-bg-alt p-4 flex flex-col gap-3">
              <div className="aspect-[4/5] rounded-xl overflow-hidden border border-line bg-bg">
                <img
                  src={quickViewProduct.images[qvImageIdx] || quickViewProduct.images[0]}
                  alt=""
                  aria-hidden="true"
                  className="w-full h-full object-cover"
                />
              </div>
              {quickViewProduct.images.length > 1 && (
                <div className="flex gap-2 justify-center">
                  {quickViewProduct.images.map((img, i) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setQvImageIdx(i)}
                      className={`w-14 h-16 rounded-lg overflow-hidden border-2 transition ${qvImageIdx === i ? 'border-accent' : 'border-transparent opacity-70'
                        }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="md:col-span-6 p-5 sm:p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <span className="inline-block px-3 py-1 rounded-pill bg-primary text-bg text-xs font-medium">
                  {BADGE_LABELS[quickViewProduct.badge]?.[lang] || quickViewProduct.badge}
                </span>

                <h3 className="font-display text-2xl font-semibold text-primary">
                  {quickViewProduct.name[lang]}
                </h3>

                <p className="text-xl font-bold text-ink">
                  {formatPrice(quickViewProduct.price)}
                </p>

                <div className="p-3 rounded-xl bg-bg-alt border border-line text-xs space-y-1">
                  <p className="font-semibold text-primary inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                    <span>
                      {quickViewProduct.origin.regionName[lang]} ·{' '}
                      {quickViewProduct.origin.craft[lang]}
                    </span>
                  </p>
                  <p className="text-muted">
                    {quickViewProduct.origin.technique[lang]}
                  </p>
                  <p className="text-secondary font-medium flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {formatNumber(quickViewProduct.hoursToMake, lang)} {t.common.hoursToMake}
                  </p>
                </div>

                <p className="text-sm text-ink/90 leading-relaxed">
                  {quickViewProduct.description[lang]}
                </p>

                {quickViewProduct.variants?.length > 0 && (
                  <div>
                    <label className="block text-xs font-semibold text-muted mb-1.5">
                      {lang === 'en' ? 'Size / Edition' : 'সাইজ / সংস্করণ'}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {quickViewProduct.variants.map((v) => (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => setQvVariant(v.id)}
                          className={`min-h-[38px] px-3 py-1.5 rounded-pill text-xs font-medium border transition ${qvVariant === v.id
                            ? 'bg-primary text-bg border-primary'
                            : 'bg-bg-alt text-ink border-line'
                            }`}
                        >
                          {v.label[lang]}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {quickViewProduct.colors?.length > 0 && (
                  <div>
                    <label className="block text-xs font-semibold text-muted mb-1.5">
                      {lang === 'en' ? 'Natural Dye Tone' : 'প্রাকৃতিক রঙ'}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {quickViewProduct.colors.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setQvColor(c.id)}
                          className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-pill text-xs font-medium border transition ${qvColor === c.id
                            ? 'border-primary bg-bg-alt font-semibold'
                            : 'border-line bg-bg'
                            }`}
                        >
                          <span
                            className="w-3 h-3 rounded-full border border-ink/20"
                            style={{ backgroundColor: c.hex }}
                          />
                          <span>{c.name[lang]}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-line space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(quickViewProduct, 1, {
                      variant: qvVariant,
                      color: qvColor
                    });
                    setQuickViewProduct(null);
                  }}
                  className="btn-primary w-full"
                >
                  <ShoppingBag className="w-4 h-4" strokeWidth={1.5} />
                  <span>{t.common.addToCart}</span>
                </button>
                <Link
                  to={`/product/${quickViewProduct.id}`}
                  onClick={() => setQuickViewProduct(null)}
                  className="block text-center text-xs font-semibold text-primary hover:text-accent underline"
                >
                  {lang === 'en'
                    ? 'View full story & craft origin →'
                    : 'সম্পূর্ণ বিবরণ ও কারুশিল্পের উৎস দেখুন →'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. TRACK MY ORDER MODAL (No "(demo)" wording, Change 2) */}
      {isTrackOrderOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.footer.trackOrder}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            className="fixed inset-0 bg-ink/55 backdrop-blur-xs"
            onClick={() => setIsTrackOrderOpen(false)}
            aria-hidden="true"
          />
          <div className="relative w-full max-w-md bg-bg border border-line rounded-card shadow-warm-lg p-6 z-10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-semibold text-primary">
                {t.footer.trackOrder}
              </h3>
              <button
                type="button"
                onClick={() => setIsTrackOrderOpen(false)}
                aria-label={t.common.close}
                className="w-10 h-10 rounded-full flex items-center justify-center text-primary hover:bg-bg-alt"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setTrackSubmitted(true);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={trackOrderId}
                onChange={(e) => setTrackOrderId(e.target.value)}
                placeholder="TB-2026-8492"
                className="flex-1 min-h-[44px] px-3.5 rounded-pill bg-bg-alt border border-line text-base sm:text-sm text-ink"
              />
              <button type="submit" className="btn-primary py-2 px-4 text-xs">
                {lang === 'en' ? 'Check' : 'দেখুন'}
              </button>
            </form>

            {trackSubmitted && (
              <div className="p-4 rounded-xl bg-bg-alt border border-line space-y-3">
                <p className="text-xs font-semibold text-primary">
                  {lang === 'en'
                    ? `Order #${trackOrderId || 'TB-2026-8492'}`
                    : `অর্ডার #${trackOrderId || 'TB-2026-8492'}`}
                </p>
                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center gap-2.5 text-secondary font-medium">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      {lang === 'en'
                        ? '1. Packed in unbleached cotton with signed craft card'
                        : '১. স্বাক্ষরিত কারুশিল্প কার্ডসহ সুতি মোড়কে প্যাককৃত'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 text-primary font-medium">
                    <Truck className="w-4 h-4 shrink-0" />
                    <span>
                      {lang === 'en'
                        ? '2. In transit from Dhaka hub (Estimated: 2 days)'
                        : '২. ঢাকা হাব থেকে ডেলিভারির পথে (আনুমানিক ২ দিন)'}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 6. FLOATING CHAT BUTTON & BACK TO TOP (No "(Demo)" labels) */}
      <div className="fixed bottom-20 lg:bottom-5 right-4 sm:right-6 z-30 flex flex-col items-end gap-2.5">
        {showBackToTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label={t.common.backToTop}
            className="w-11 h-11 rounded-full bg-bg-alt border border-line shadow-warm text-primary hover:bg-primary hover:text-bg flex items-center justify-center transition"
          >
            <ArrowUp className="w-5 h-5" strokeWidth={1.5} />
          </button>
        )}

        {isChatOpen && (
          <div className="w-72 sm:w-80 bg-bg border border-line rounded-card shadow-warm-lg p-4 mb-1 space-y-3 animate-page-fade">
            <div className="flex items-center justify-between border-b border-line pb-2.5">
              <div>
                <h4 className="font-display text-sm font-semibold text-primary">
                  {lang === 'en'
                    ? 'Suto Ghor Craft Desk'
                    : 'সুতো ঘর সহায়তা ডেস্ক'}
                </h4>
                <p className="text-[11px] text-secondary font-medium">
                  {lang === 'en' ? '● Online to help' : '● সহায়তার জন্য প্রস্তুত'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsChatOpen(false)}
                aria-label={t.common.close}
                className="w-8 h-8 rounded-full flex items-center justify-center text-muted hover:bg-bg-alt"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-ink leading-relaxed bg-bg-alt p-3 rounded-xl">
              {lang === 'en'
                ? 'Hello! Looking for drape advice on a Tangail saree or building a custom gift box for family?'
                : 'স্বাগতম! টাঙ্গাইল শাড়ির যত্ন কিংবা প্রিয়জনের জন্য গিফট বক্স সাজাতে সাহায্য লাগবে?'}
            </p>
            <div className="flex flex-col gap-1.5 text-xs">
              <Link
                to="/contact-gifting"
                onClick={() => setIsChatOpen(false)}
                className="px-3 py-2 rounded-lg bg-primary/10 text-primary font-medium hover:bg-primary hover:text-bg transition flex items-center justify-between"
              >
                <span>{t.common.buildAGiftBox}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/delivery-faq"
                onClick={() => setIsChatOpen(false)}
                className="px-3 py-2 rounded-lg bg-primary/10 text-primary font-medium hover:bg-primary hover:text-bg transition flex items-center justify-between"
              >
                <span>{t.footer.deliveryReturns}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsChatOpen((prev) => !prev)}
          aria-label={lang === 'en' ? 'Open chat' : 'চ্যাট খুলুন'}
          aria-expanded={isChatOpen}
          className="min-h-[46px] px-4 py-2.5 rounded-pill bg-secondary text-white shadow-warm-lg hover:bg-primary flex items-center gap-2 text-xs sm:text-sm font-medium transition"
        >
          <MessageCircle className="w-5 h-5" strokeWidth={1.5} />
          <span className="hidden sm:inline">
            {lang === 'en' ? 'Chat with us' : 'চ্যাট করুন'}
          </span>
        </button>
      </div>

      {/* 7. TOAST NOTIFICATIONS */}
      <div
        aria-live="polite"
        className="fixed bottom-24 lg:bottom-20 left-4 right-4 sm:left-auto sm:right-6 sm:w-80 z-50 space-y-2 pointer-events-none"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-center justify-between gap-2.5 p-3.5 rounded-card bg-primary text-bg shadow-warm-lg border border-highlight/40 text-xs sm:text-sm animate-page-fade"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-highlight shrink-0" />
              <span>{toast.message}</span>
            </div>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              aria-label={t.common.close}
              className="text-bg/70 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
