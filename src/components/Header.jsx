import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  ArrowRight
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ShuttleLogoMark, CategoryIllustration } from './Illustrations';
import { CATEGORIES, SUBCATEGORIES } from '../data/products';
import { formatNumber } from '../data/translations';

export function Header() {
  const {
    lang,
    toggleLang,
    t,
    cartCount,
    cartBounce,
    wishlist,
    setIsCartDrawerOpen,
    setIsWishlistDrawerOpen,
    setIsSearchOpen,
    products: PRODUCTS
  } = useStore();

  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [announcementDismissed, setAnnouncementDismissed] = useState(false);
  const [isAnnouncementPaused, setIsAnnouncementPaused] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [mobileSearchQuery, setMobileSearchQuery] = useState('');

  const location = useLocation();
  const megaMenuRef = useRef(null);

  useEffect(() => {
    setIsMegaMenuOpen(false);
    setIsMobileDrawerOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (announcementDismissed || isAnnouncementPaused) return;
    const timer = setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % t.announcements.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [announcementDismissed, isAnnouncementPaused, t.announcements.length]);

  useEffect(() => {
    let rafId = null;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        const next = window.scrollY > 36;
        setIsScrolled((prev) => (prev === next ? prev : next));
        rafId = null;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMegaMenuOpen(false);
        setIsMobileDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const featuredProduct = PRODUCTS.find((p) => p.id === 'p04') || PRODUCTS[0];

  const megaCategorySlugs = ['sarees', 'kantha', 'community-weaves', 'accessories'];
  const megaColumns = megaCategorySlugs.map((catSlug) => {
    const cat = CATEGORIES.find((c) => c.slug === catSlug);
    const subs = SUBCATEGORIES.filter((s) => s.categorySlug === catSlug);
    const totalInCat = PRODUCTS.filter((p) => p.categorySlug === catSlug).length;

    return {
      title: cat ? cat.name[lang] : catSlug,
      categorySlug: catSlug,
      illustration: cat ? cat.illustrationType : 'saree',
      links: [
        ...subs.map((sub) => ({
          label: sub.name[lang],
          to: `/shop/${catSlug}/${sub.slug}`
        })),
        {
          label:
            lang === 'bn'
              ? `সব ${cat?.name.bn} (${formatNumber(totalInCat, 'bn')})`
              : `All ${cat?.name.en} (${totalInCat})`,
          to: `/shop/${catSlug}`,
          isAllLink: true
        }
      ]
    };
  });

  const handleMobileSearchSubmit = (e) => {
    e.preventDefault();
    setIsMobileDrawerOpen(false);
    setIsSearchOpen(true);
  };

  return (
    <>
      {/* 1. Rotating Announcement Bar (Only delivery & handmade messages, Change 2) */}
      {!announcementDismissed && (
        <div
          className="bg-primary text-bg text-xs md:text-sm py-2 px-3 sm:px-4 relative z-50 border-b border-white/10"
          onMouseEnter={() => setIsAnnouncementPaused(true)}
          onMouseLeave={() => setIsAnnouncementPaused(false)}
          onFocus={() => setIsAnnouncementPaused(true)}
          onBlur={() => setIsAnnouncementPaused(false)}
        >
          <div className="max-w-content mx-auto flex items-center justify-between gap-2">
            <div className="w-6 hidden sm:block" aria-hidden="true" />
            <p
              key={announcementIdx}
              className="text-center font-medium mx-auto animate-page-fade leading-snug"
              aria-live="polite"
            >
              {t.announcements[announcementIdx % t.announcements.length]}
            </p>
            <button
              type="button"
              onClick={() => setAnnouncementDismissed(true)}
              aria-label={
                lang === 'en'
                  ? 'Dismiss announcement bar'
                  : 'ঘোষণা বারটি বন্ধ করুন'
              }
              className="w-7 h-7 rounded-full flex items-center justify-center text-bg/80 hover:text-white hover:bg-white/10 transition shrink-0"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      )}

      {/* 2. Sticky Header: fits cleanly on one line down to 320px (Change 6) */}
      <header
        className={`sticky top-0 z-40 w-full py-2.5 transition-[box-shadow,background-color] duration-200 backdrop-blur-md border-b border-line ${isScrolled ? 'bg-bg/98 shadow-warm' : 'bg-bg/92'
          }`}
      >
        <div className="max-w-content mx-auto px-3 sm:px-4 md:px-6 flex items-center justify-between gap-1.5 sm:gap-3">
          {/* Mobile Hamburger + Wordmark */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setIsMobileDrawerOpen(true)}
              aria-label={lang === 'en' ? 'Open navigation menu' : 'মেনু খুলুন'}
              aria-expanded={isMobileDrawerOpen}
              className="lg:hidden w-10 h-10 sm:w-11 sm:h-11 -ml-1.5 rounded-full flex items-center justify-center text-primary hover:bg-bg-alt transition shrink-0"
            >
              <Menu className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.5} />
            </button>

            <Link
              to="/"
              className="inline-flex items-center gap-2 group focus:outline-none min-w-0"
            >
              <ShuttleLogoMark className="w-8 h-8 sm:w-9 sm:h-9 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] shrink-0" />
              <div className="flex flex-col min-w-0">
                <span
                  lang="bn"
                  className="font-bangla-display text-xl sm:text-2xl text-primary leading-[1.3] truncate"
                >
                  সুতো ঘর
                </span>
                <span
                  lang="en"
                  className="font-english-body text-[10px] sm:text-[11px] text-muted font-medium tracking-wider uppercase leading-tight truncate"
                >
                  Suto Ghor
                </span>
              </div>
            </Link>
          </div>

          {/* Center Desktop Navigation + Mega Menu */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6 text-[15px] font-medium text-ink"
          >
            {/* Shop with Mega Menu */}
            <div
              ref={megaMenuRef}
              className="relative"
              onMouseEnter={() => setIsMegaMenuOpen(true)}
              onMouseLeave={() => setIsMegaMenuOpen(false)}
            >
              <button
                type="button"
                onClick={() => setIsMegaMenuOpen((prev) => !prev)}
                aria-expanded={isMegaMenuOpen}
                className="min-h-[44px] inline-flex items-center gap-1 text-primary font-semibold hover:text-accent transition"
              >
                <span>{t.nav.shop}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${isMegaMenuOpen ? 'rotate-180 text-accent' : ''
                    }`}
                  strokeWidth={1.5}
                />
              </button>

              {isMegaMenuOpen && (
                <div className="absolute left-0 top-full pt-2 w-[900px] -translate-x-16 z-50">
                  <div className="bg-bg border border-line rounded-card shadow-warm-lg p-6 grid grid-cols-12 gap-5">
                    <div className="col-span-9 grid grid-cols-4 gap-4">
                      {megaColumns.map((col) => (
                        <div key={col.categorySlug} className="flex flex-col gap-2.5">
                          <Link
                            to={`/shop/${col.categorySlug}`}
                            className="flex items-center gap-2 group"
                          >
                            <CategoryIllustration
                              type={col.illustration}
                              className="w-10 h-10 shrink-0"
                            />
                            <span className="font-display font-semibold text-primary group-hover:text-accent transition">
                              {col.title}
                            </span>
                          </Link>
                          <ul className="space-y-1.5 text-sm text-muted border-t border-line pt-2">
                            {col.links.map((item) => (
                              <li key={item.to}>
                                <Link
                                  to={item.to}
                                  className={`block py-1 hover:text-primary hover:translate-x-0.5 transition ${item.isAllLink
                                    ? 'font-semibold text-primary pt-1.5'
                                    : ''
                                    }`}
                                >
                                  {item.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    <div className="col-span-3 bg-bg-alt rounded-card p-3.5 border border-line flex flex-col justify-between">
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-pill bg-accent text-white text-[11px] font-medium mb-2">
                          {t.nav.featuredPiece}
                        </span>
                        <Link
                          to="/shop/sarees/kantha-stitched-sarees"
                          className="block aspect-[4/5] rounded-lg overflow-hidden mb-2.5 border border-line bg-bg"
                        >
                          <img
                            src={featuredProduct.images[0]}
                            alt=""
                            aria-hidden="true"
                            className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                          />
                        </Link>
                        <h4 className="font-display text-sm font-semibold text-primary leading-snug">
                          <Link
                            to="/shop/sarees/kantha-stitched-sarees"
                            className="hover:text-accent"
                          >
                            {lang === 'bn'
                              ? 'কাঁথা স্টিচ শাড়ি সংগ্রহ'
                              : 'Kantha-Stitched Sarees'}
                          </Link>
                        </h4>
                        <p className="text-xs text-muted mt-0.5">
                          {lang === 'bn'
                            ? 'যশোরের নকশিকাঁথা শিল্পীদের হাতে তোলা ফোঁড়'
                            : 'Heirloom running-stitch sarees from Jessore'}
                        </p>
                      </div>

                      <div className="mt-3 pt-2 border-t border-line space-y-1.5">
                        <Link
                          to="/shop/gifts"
                          className="block text-xs font-semibold text-accent hover:underline"
                        >
                          {lang === 'bn'
                            ? 'উপহার সেট দেখুন →'
                            : 'Browse Gift Sets →'}
                        </Link>
                        <Link
                          to="/shop"
                          className="text-xs font-semibold text-primary hover:text-accent inline-flex items-center gap-1"
                        >
                          <span>{t.nav.exploreAll}</span>
                          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link to="/shop/sarees" className="nav-link-center py-2 hover:text-accent transition-colors">
              {t.nav.sarees}
            </Link>
            <Link to="/shop/kantha" className="nav-link-center py-2 hover:text-accent transition-colors">
              {t.nav.kantha}
            </Link>
            <Link to="/shop/accessories" className="nav-link-center py-2 hover:text-accent transition-colors">
              {t.nav.accessories}
            </Link>
            <Link to="/shop/gifts" className="nav-link-center py-2 hover:text-accent transition-colors">
              {t.nav.gifts}
            </Link>
            <NavLink
              to="/crafts"
              className={({ isActive }) =>
                `nav-link-center py-2 transition-colors ${isActive ? 'text-accent font-semibold' : 'hover:text-accent'
                }`
              }
            >
              {t.nav.crafts}
            </NavLink>
            <NavLink
              to="/story"
              className={({ isActive }) =>
                `nav-link-center py-2 transition-colors ${isActive ? 'text-accent font-semibold' : 'hover:text-accent'
                }`
              }
            >
              {t.nav.story}
            </NavLink>
          </nav>

          {/* Right Action Controls: compact & fits cleanly at 320px */}
          <div className="flex items-center gap-0.5 sm:gap-1.5 shrink-0">
            {/* Desktop Search Button (on mobile, Search is inside the drawer to keep 320px header uncluttered) */}
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label={lang === 'en' ? 'Open search' : 'অনুসন্ধান খুলুন'}
              className="hidden sm:flex w-11 h-11 rounded-full items-center justify-center text-primary hover:bg-bg-alt transition"
            >
              <Search className="w-5 h-5" strokeWidth={1.5} />
            </button>

            {/* EN | বাং Language Toggle */}
            <button
              type="button"
              onClick={toggleLang}
              aria-label={
                lang === 'en'
                  ? 'Switch language to Bangla'
                  : 'ভাষা ইংরেজিতে পরিবর্তন করুন'
              }
              className="min-h-[38px] sm:min-h-[40px] px-2 sm:px-3 py-1 rounded-pill border border-primary/30 bg-bg-alt/70 hover:bg-primary hover:text-bg text-[11px] sm:text-sm font-semibold text-primary transition flex items-center gap-1"
            >
              <span
                lang="en"
                className={
                  lang === 'en'
                    ? 'underline decoration-highlight decoration-2 font-english-body'
                    : 'opacity-70 font-english-body'
                }
              >
                EN
              </span>
              <span className="opacity-40">|</span>
              <span
                lang="bn"
                className={
                  lang === 'bn'
                    ? 'underline decoration-highlight decoration-2'
                    : 'opacity-70'
                }
              >
                বাং
              </span>
            </button>

            {/* Wishlist Heart with Count */}
            <button
              type="button"
              onClick={() => setIsWishlistDrawerOpen(true)}
              aria-label={`${t.nav.wishlist} (${wishlist.length})`}
              className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-primary hover:bg-bg-alt transition"
            >
              <Heart className="w-5 h-5" strokeWidth={1.5} />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-highlight text-ink text-[10px] font-bold flex items-center justify-center">
                  {formatNumber(wishlist.length, lang)}
                </span>
              )}
            </button>

            {/* Cart Bag with Count & Bounce Target */}
            <button
              id="header-cart-btn"
              type="button"
              onClick={() => setIsCartDrawerOpen(true)}
              aria-label={`${t.nav.cart} (${cartCount})`}
              className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-primary hover:bg-bg-alt transition"
            >
              <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
              <span
                className={`absolute top-1 right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-accent text-white text-[10px] font-bold flex items-center justify-center ${cartBounce ? 'animate-cart-bounce' : ''
                  }`}
              >
                {formatNumber(cartCount, lang)}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* 3. Mobile Full-Height Slide-In Navigation Drawer */}
      {isMobileDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-ink/50 backdrop-blur-xs"
            onClick={() => setIsMobileDrawerOpen(false)}
            aria-hidden="true"
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            className="relative w-[88%] max-w-sm bg-bg h-full shadow-2xl flex flex-col justify-between overflow-y-auto z-10 p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-line">
                <Link
                  to="/"
                  onClick={() => setIsMobileDrawerOpen(false)}
                  className="inline-flex items-center gap-2"
                >
                  <ShuttleLogoMark className="w-8 h-8" />
                  <div className="flex flex-col">
                    <span
                      lang="bn"
                      className="font-bangla-display text-xl text-primary leading-[1.3]"
                    >
                      সুতো ঘর
                    </span>
                    <span
                      lang="en"
                      className="font-english-body text-[10px] text-muted uppercase tracking-wider"
                    >
                      Suto Ghor
                    </span>
                  </div>
                </Link>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleLang}
                    className="min-h-[40px] px-3 py-1 rounded-pill border border-primary text-xs font-semibold text-primary bg-bg-alt"
                  >
                    {lang === 'en' ? 'EN | বাং' : 'বাং | EN'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsMobileDrawerOpen(false)}
                    aria-label={t.common.close}
                    className="w-11 h-11 rounded-full flex items-center justify-center text-primary hover:bg-bg-alt"
                  >
                    <X className="w-6 h-6" strokeWidth={1.5} />
                  </button>
                </div>
              </div>

              {/* Search Field Inside Mobile Drawer */}
              <form onSubmit={handleMobileSearchSubmit} className="mt-4">
                <div className="relative">
                  <input
                    type="search"
                    value={mobileSearchQuery}
                    onChange={(e) => setMobileSearchQuery(e.target.value)}
                    placeholder={t.nav.searchPlaceholder}
                    onFocus={() => {
                      setIsMobileDrawerOpen(false);
                      setIsSearchOpen(true);
                    }}
                    className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-pill bg-bg-alt border border-line text-base text-ink placeholder:text-muted focus:outline-none focus:border-primary"
                  />
                  <Search
                    className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2"
                    strokeWidth={1.5}
                  />
                </div>
              </form>

              <nav aria-label="Mobile menu links" className="mt-5 space-y-4">
                <Link
                  to="/shop"
                  onClick={() => setIsMobileDrawerOpen(false)}
                  className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-bg-alt flex items-center justify-between text-base font-semibold text-primary"
                >
                  <span>{t.common.viewAllProducts}</span>
                  <ArrowRight className="w-4 h-4 text-accent" strokeWidth={1.5} />
                </Link>

                {CATEGORIES.map((cat) => {
                  const catSubs = SUBCATEGORIES.filter(
                    (s) => s.categorySlug === cat.slug
                  );
                  return (
                    <div
                      key={cat.slug}
                      className="p-3 rounded-xl bg-bg-alt/55 border border-line space-y-1.5"
                    >
                      <Link
                        to={`/shop/${cat.slug}`}
                        onClick={() => setIsMobileDrawerOpen(false)}
                        className="flex items-center justify-between font-display text-base font-semibold text-primary hover:text-accent pb-1 border-b border-line"
                      >
                        <span>{cat.name[lang]}</span>
                        <ArrowRight className="w-4 h-4 text-muted" />
                      </Link>
                      <div className="pl-2 space-y-1 pt-1">
                        {catSubs.map((sub) => (
                          <Link
                            key={sub.slug}
                            to={`/shop/${cat.slug}/${sub.slug}`}
                            onClick={() => setIsMobileDrawerOpen(false)}
                            className="block py-1.5 text-sm text-muted hover:text-primary"
                          >
                            • {sub.name[lang]}
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                })}

                <div className="pt-2 border-t border-line space-y-1">
                  {[
                    { label: t.nav.crafts, to: '/crafts' },
                    { label: t.nav.story, to: '/story' },
                    { label: t.nav.deliveryFaq, to: '/delivery-faq' },
                    { label: t.nav.contactGifting, to: '/contact-gifting' }
                  ].map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setIsMobileDrawerOpen(false)}
                      className="min-h-[44px] px-3 py-2 rounded-xl flex items-center justify-between text-sm font-medium text-primary hover:bg-bg-alt transition"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-4 h-4 text-muted" strokeWidth={1.5} />
                    </Link>
                  ))}
                </div>
              </nav>
            </div>

            <div className="pt-4 mt-6 border-t border-line text-xs text-muted space-y-1">
              <p lang="bn" className="font-bangla-display text-sm text-primary">
                “হাতে বোনা, গল্পে গাঁথা”
              </p>
              <p lang="en" className="text-[11px] text-muted">
                Woven by hand. Worn with a story.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
