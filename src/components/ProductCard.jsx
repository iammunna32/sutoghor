import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye, Clock, Layers, MapPin } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BADGE_LABELS, formatNumber } from '../data/translations';
import { PatternBlockFallback } from './Illustrations';

export function ProductCard({ product }) {
  const {
    lang,
    t,
    formatPrice,
    addToCart,
    toggleWishlist,
    isInWishlist,
    setQuickViewProduct
  } = useStore();

  const wrapperRef = useRef(null);
  const surfaceRef = useRef(null);
  const glareRef = useRef(null);
  const imgFrameRef = useRef(null);

  // rAF + lerp state for smooth, jitter-free 3D tilt (max 2 deg, max -4px lift)
  const motionRef = useRef({
    targetRx: 0,
    targetRy: 0,
    targetY: 0,
    curRx: 0,
    curRy: 0,
    curY: 0,
    rafId: null
  });

  const [isImageHovered, setIsImageHovered] = useState(false);
  const [firstImgLoaded, setFirstImgLoaded] = useState(false);
  const [firstImgError, setFirstImgError] = useState(false);
  const [secondImgLoaded, setSecondImgLoaded] = useState(false);
  const [secondImgError, setSecondImgError] = useState(false);

  // Wishlist heart pop + turmeric sparkles
  const [heartSparkle, setHeartSparkle] = useState(false);

  const primaryImg = product.images?.[0] || '';
  const secondaryImg = product.images?.[1] || '';

  useEffect(() => {
    setFirstImgLoaded(false);
    setFirstImgError(false);
    setSecondImgLoaded(false);
    setSecondImgError(false);

    // Preload secondary image so hover crossfade never flashes
    if (secondaryImg) {
      const preloader = new Image();
      preloader.onload = () => setSecondImgLoaded(true);
      preloader.onerror = () => setSecondImgError(true);
      preloader.src = secondaryImg;
    }
  }, [primaryImg, secondaryImg]);

  useEffect(() => {
    const m = motionRef.current;
    return () => {
      if (m.rafId) cancelAnimationFrame(m.rafId);
    };
  }, []);

  const canUseFineHover = () => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  };

  const startTiltLoop = () => {
    const m = motionRef.current;
    if (m.rafId) return;

    const tick = () => {
      m.curRx += (m.targetRx - m.curRx) * 0.12;
      m.curRy += (m.targetRy - m.curRy) * 0.12;
      m.curY += (m.targetY - m.curY) * 0.12;

      const settled =
        Math.abs(m.targetRx - m.curRx) < 0.02 &&
        Math.abs(m.targetRy - m.curRy) < 0.02 &&
        Math.abs(m.targetY - m.curY) < 0.04;

      if (settled) {
        m.curRx = m.targetRx;
        m.curRy = m.targetRy;
        m.curY = m.targetY;
      }

      if (surfaceRef.current) {
        if (settled && m.targetRx === 0 && m.targetRy === 0 && m.targetY === 0) {
          surfaceRef.current.style.transform = 'translate3d(0, 0, 0)';
          surfaceRef.current.style.willChange = 'auto';
        } else {
          surfaceRef.current.style.willChange = 'transform';
          surfaceRef.current.style.transform = `perspective(900px) translate3d(0, ${m.curY.toFixed(
            2
          )}px, 0) rotateX(${m.curRx.toFixed(2)}deg) rotateY(${m.curRy.toFixed(
            2
          )}deg)`;
        }
      }

      if (settled) {
        m.rafId = null;
      } else {
        m.rafId = requestAnimationFrame(tick);
      }
    };

    m.rafId = requestAnimationFrame(tick);
  };

  const handleWrapperMouseMove = (e) => {
    if (!canUseFineHover()) return;
    const rect = wrapperRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    // 10% edge dead zone prevents boundary flicker
    const inDeadZone = x < 0.1 || x > 0.9 || y < 0.1 || y > 0.9;
    const ry = inDeadZone ? 0 : (x - 0.5) * 4; // max ±2 deg
    const rx = inDeadZone ? 0 : (0.5 - y) * 4; // max ±2 deg

    motionRef.current.targetRx = Math.max(-2, Math.min(2, rx));
    motionRef.current.targetRy = Math.max(-2, Math.min(2, ry));
    motionRef.current.targetY = -4;
    startTiltLoop();

    if (glareRef.current) {
      glareRef.current.style.opacity = inDeadZone ? '0' : '1';
      glareRef.current.style.background = `radial-gradient(circle at ${Math.round(
        x * 100
      )}% ${Math.round(y * 100)}%, rgba(250, 245, 234, 0.24), transparent 58%)`;
    }
  };

  const handleWrapperMouseLeave = () => {
    setIsImageHovered(false);
    motionRef.current.targetRx = 0;
    motionRef.current.targetRy = 0;
    motionRef.current.targetY = 0;
    startTiltLoop();
    if (glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  };

  const handleImageMouseEnter = () => {
    if (canUseFineHover()) {
      setIsImageHovered(true);
    }
  };

  const saved = isInWishlist(product.id);
  const badgeText = BADGE_LABELS[product.badge]?.[lang] || product.badge;

  const badgeStyle =
    product.badge === 'Limited drop'
      ? 'bg-accent text-white'
      : product.badge === 'Community-made'
      ? 'bg-secondary text-white'
      : product.badge === 'Gift-ready'
      ? 'bg-highlight text-ink font-semibold'
      : 'bg-primary text-bg';

  const canShowSecondImage =
    isImageHovered && Boolean(secondaryImg) && secondImgLoaded && !secondImgError;

  const handleWishlistClick = () => {
    if (!saved) {
      setHeartSparkle(true);
      setTimeout(() => setHeartSparkle(false), 500);
    }
    toggleWishlist(product.id);
  };

  const handleAddToCart = () => {
    addToCart(product, 1, {
      sourceElement: imgFrameRef.current
    });
  };

  const originSlug = product.origin?.slug;
  const originHref =
    originSlug && originSlug !== 'curated'
      ? `/shop?region=${originSlug}`
      : '/crafts';

  return (
    /* Static outer hit-area wrapper: never moves so hover state never flickers */
    <div
      ref={wrapperRef}
      onMouseMove={handleWrapperMouseMove}
      onMouseLeave={handleWrapperMouseLeave}
      className="group relative h-full min-w-0"
    >
      {/* Inner animated card surface: rAF-driven transform, pre-rendered hover shadow */}
      <article
        ref={surfaceRef}
        style={{
          transform: 'translate3d(0, 0, 0)',
          backfaceVisibility: 'hidden',
          WebkitFontSmoothing: 'antialiased'
        }}
        className="relative min-w-0 w-full bg-bg border border-line rounded-card overflow-hidden flex flex-col h-full transition-[border-color] duration-200 group-hover:border-primary/35"
      >
        {/* Pre-rendered shadow layer (opacity fade only, no box-shadow blur animation) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-card shadow-warm-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        />

        {/* Subtle moving cursor highlight on desktop */}
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 hidden md:block opacity-0 transition-opacity duration-200"
        />

        {/* Fixed 4:5 Image Frame with skeleton shimmer until loaded */}
        <div
          ref={imgFrameRef}
          className={`relative aspect-[4/5] w-full bg-bg-alt overflow-hidden shrink-0 ${
            !firstImgLoaded && !firstImgError ? 'img-shimmer' : ''
          }`}
          onMouseEnter={handleImageMouseEnter}
          onMouseLeave={() => setIsImageHovered(false)}
        >
          <Link
            to={`/product/${product.id}`}
            className="block w-full h-full relative focus:outline-none overflow-hidden"
            aria-label={product.name[lang]}
          >
            {/* Inner gentle zoom wrapper (max scale 1.03, no layout reflow) */}
            <div
              className="w-full h-full relative transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              style={{ backfaceVisibility: 'hidden' }}
            >
              {firstImgError || !primaryImg ? (
                <div className="absolute inset-0 w-full h-full">
                  <PatternBlockFallback color="#F0E6D2" accent="#1F2A5C" />
                </div>
              ) : (
                <img
                  src={primaryImg}
                  alt={product.alt[lang]}
                  loading="lazy"
                  width="400"
                  height="500"
                  onLoad={() => setFirstImgLoaded(true)}
                  onError={() => setFirstImgError(true)}
                  className={`absolute inset-0 w-full h-full object-cover text-transparent select-none transition-opacity duration-300 ${
                    firstImgLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              )}

              {secondaryImg && !secondImgError && (
                <img
                  src={secondaryImg}
                  alt=""
                  aria-hidden="true"
                  loading="eager"
                  width="400"
                  height="500"
                  onLoad={() => setSecondImgLoaded(true)}
                  onError={() => {
                    setSecondImgError(true);
                    setSecondImgLoaded(false);
                  }}
                  className={`absolute inset-0 w-full h-full object-cover bg-bg-alt text-transparent select-none transition-opacity duration-300 pointer-events-none ${
                    canShowSecondImage ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              )}
            </div>
          </Link>

          {/* Top-left Pill Badge */}
          <span
            className={`absolute top-2.5 left-2.5 z-10 max-w-[calc(100%-54px)] px-2.5 py-1 rounded-pill text-[11px] sm:text-xs font-medium shadow-sm pointer-events-none whitespace-nowrap truncate ${badgeStyle}`}
          >
            {badgeText}
          </span>

          {/* Top-right Wishlist Heart with reserved border so toggling never shifts */}
          <button
            type="button"
            onClick={handleWishlistClick}
            aria-label={
              saved
                ? `${t.common.saved}: ${product.name[lang]}`
                : `${t.common.saveToWishlist}: ${product.name[lang]}`
            }
            aria-pressed={saved}
            className={`absolute top-2 right-2 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center transition-[background-color,color,border-color] duration-200 shadow-sm ${
              saved
                ? 'bg-accent text-white border-transparent'
                : 'bg-bg text-primary hover:bg-bg-alt border-line'
            } ${heartSparkle ? 'animate-heart-pop' : ''}`}
          >
            <Heart
              className="w-4 h-4 sm:w-5 sm:h-5"
              strokeWidth={1.5}
              fill={saved ? 'currentColor' : 'none'}
            />
            {heartSparkle && (
              <svg
                viewBox="0 0 40 40"
                className="absolute -inset-2 w-13 h-13 pointer-events-none animate-sparkle"
                aria-hidden="true"
              >
                <circle cx="20" cy="3" r="2.2" fill="#E0A526" />
                <circle cx="35" cy="12" r="2" fill="#E0A526" />
                <circle cx="35" cy="29" r="2.2" fill="#E0A526" />
                <circle cx="20" cy="37" r="2" fill="#E0A526" />
                <circle cx="5" cy="29" r="2.2" fill="#E0A526" />
                <circle cx="5" cy="12" r="2" fill="#E0A526" />
              </svg>
            )}
          </button>

          {/* Bottom controls */}
          <div className="absolute bottom-2.5 left-2.5 right-2.5 z-10 flex items-center justify-between gap-2 pointer-events-none">
            <span
              className="hidden sm:inline-flex pointer-events-auto min-h-[34px] px-2.5 py-1 rounded-pill bg-bg text-xs font-semibold text-primary border border-line shadow-sm items-center gap-1.5"
              aria-label={canShowSecondImage ? 'Image 2 of 2' : 'Image 1 of 2'}
            >
              <Layers className="w-3.5 h-3.5 text-accent shrink-0" strokeWidth={1.5} />
              <span lang="en" className="font-english-body">
                {canShowSecondImage ? '2/2' : '1/2'}
              </span>
            </span>

            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                setQuickViewProduct(product);
              }}
              aria-label={`${t.common.quickView}: ${product.name[lang]}`}
              className="pointer-events-auto ml-auto w-9 h-9 sm:w-auto sm:min-h-[34px] sm:px-3 sm:py-1 rounded-full bg-bg text-xs font-semibold text-primary border border-line shadow-sm inline-flex items-center justify-center gap-1.5 hover:bg-primary hover:text-bg hover:border-primary transition-[background-color,color,border-color] duration-200"
            >
              <Eye className="w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0" strokeWidth={1.5} />
              <span className="hidden sm:inline">{t.common.quickView}</span>
            </button>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between gap-2.5 min-w-0 bg-bg">
          <div className="min-w-0 space-y-1">
            <div className="flex items-center justify-between gap-1.5 text-[11px] sm:text-xs text-muted min-w-0">
              <Link
                to={originHref}
                className="inline-flex items-center gap-1 font-semibold text-muted hover:text-primary transition-colors duration-200 min-w-0 truncate"
              >
                <MapPin className="w-3 h-3 text-accent shrink-0" strokeWidth={1.75} />
                <span className="truncate">{product.origin.regionName[lang]}</span>
              </Link>
              <span className="inline-flex items-center gap-0.5 text-secondary font-medium shrink-0">
                <Clock className="w-3 h-3 shrink-0" strokeWidth={1.5} />
                <span>
                  {formatNumber(product.hoursToMake, lang)} {t.common.hoursShort}
                </span>
              </span>
            </div>

            <h3 className="font-display text-sm sm:text-base font-semibold text-primary leading-snug line-clamp-2 min-w-0">
              <Link
                to={`/product/${product.id}`}
                className="hover:text-accent transition-colors duration-200"
              >
                {product.name[lang]}
              </Link>
            </h3>
          </div>

          <div className="pt-2 border-t border-line/80 flex flex-col gap-2 mt-auto min-w-0">
            <span className="text-base sm:text-lg font-bold text-ink block leading-tight">
              {formatPrice(product.price)}
            </span>

            <button
              type="button"
              onClick={handleAddToCart}
              className="w-full min-h-[44px] px-3 py-2 rounded-pill bg-primary text-bg hover:bg-accent active:scale-[0.97] text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-[background-color,transform] duration-200"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" strokeWidth={1.5} />
              <span className="sm:hidden">{t.common.addShort}</span>
              <span className="hidden sm:inline">{t.common.addToCart}</span>
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
