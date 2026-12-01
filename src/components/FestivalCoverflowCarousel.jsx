import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  ShoppingBag,
  Sparkles
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SECTION_HEADINGS, formatNumber } from '../data/translations';
import { ScrollReveal, MagneticWrapper } from './MotionPrimitives';
import {
  GradientLastWord,
  TransparentProductArtwork,
  useInteractiveCarousel
} from './ShowcasePrimitives';

const ARCH_BACKGROUNDS = [
  { bg: '#F0E6D2', pattern: '#1F2A5C' },
  { bg: '#E9DFCA', pattern: '#B5472E' },
  { bg: '#F4E8CE', pattern: '#3E6B4F' },
  { bg: '#EDE2CE', pattern: '#1F2A5C' }
];

export function FestivalCoverflowCarousel() {
  const {
    lang,
    t,
    formatPrice,
    addToCart,
    toggleWishlist,
    isInWishlist,
    products: PRODUCTS
  } = useStore();

  const containerRef = useRef(null);
  const centerImgRef = useRef(null);

  // Countdown timer preserved from original Festival Edit
  const [countdown, setCountdown] = useState({
    days: 11,
    hours: 3,
    mins: 2
  });

  useEffect(() => {
    const targetTime = new Date('2026-12-01T18:00:00+06:00').getTime();
    const updateTimer = () => {
      const diff = Math.max(0, targetTime - Date.now());
      if (diff === 0) {
        setCountdown({ days: 7, hours: 12, mins: 30 });
        return;
      }
      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        mins: Math.floor((diff / (1000 * 60)) % 60)
      });
    };
    updateTimer();
    const interval = setInterval(updateTimer, 30000);
    return () => clearInterval(interval);
  }, []);

  // Limited-drop products and gift sets first; guarantee at least 7 slides
  const slides = useMemo(() => {
    const limited = PRODUCTS.filter((p) => p.badge === 'Limited drop');
    const gifts = PRODUCTS.filter(
      (p) =>
        p.categorySlug === 'gifts' && !limited.some((l) => l.id === p.id)
    );
    const combined = [...limited, ...gifts];
    const base = combined.length > 0 ? combined : PRODUCTS.slice(0, 7);
    const result = [...base];
    while (result.length < 7) {
      result.push(base[result.length % base.length]);
    }
    return result.slice(0, 9).map((product, i) => ({
      product,
      slideKey: `${product.id}-${i}`,
      editionNumber: String(((i * 5 + 7) % 36) + 1).padStart(2, '0'),
      editionTotal: '40',
      theme: ARCH_BACKGROUNDS[i % ARCH_BACKGROUNDS.length]
    }));
  }, [PRODUCTS]);

  const {
    activeIndex,
    goTo,
    next,
    prev,
    reducedMotion,
    dragOffset,
    wasDragged,
    getRelativeOffset,
    handlers
  } = useInteractiveCarousel({
    count: slides.length,
    autoPlayMs: 5000,
    containerRef
  });

  const activeSlide = slides[activeIndex] || slides[0];
  const activeProduct = activeSlide.product;
  const isSaved = isInWishlist(activeProduct.id);

  const countdownText =
    lang === 'bn'
      ? `${t.home.festivalCountdownPrefix} ${formatNumber(
          countdown.days,
          'bn'
        )} দিন ${formatNumber(
          String(countdown.hours).padStart(2, '0'),
          'bn'
        )} ঘঃ ${formatNumber(
          String(countdown.mins).padStart(2, '0'),
          'bn'
        )} মিঃ`
      : `${t.home.festivalCountdownPrefix} ${countdown.days}d ${String(
          countdown.hours
        ).padStart(2, '0')}h ${String(countdown.mins).padStart(2, '0')}m`;

  return (
    <section
      ref={containerRef}
      className="relative py-12 lg:py-[76px] bg-bg border-y border-line overflow-x-clip"
    >
      {/* Very faint Jamdani diamond background pattern */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.06]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="fest-jamdani-bg"
            width="52"
            height="52"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M26 4 L48 26 L26 48 L4 26 Z"
              fill="none"
              stroke="#1F2A5C"
              strokeWidth="1.2"
            />
            <circle cx="26" cy="26" r="2.2" fill="#E0A526" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#fest-jamdani-bg)" />
      </svg>

      {/* Soft turmeric/indigo radial glow behind center arch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] sm:w-[520px] sm:h-[520px] rounded-full blur-3xl opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(224,165,38,0.42) 0%, rgba(31,42,92,0.16) 55%, transparent 75%)'
        }}
      />

      <div className="relative z-10 max-w-content mx-auto px-4 md:px-6">
        {/* Centered Header */}
        <ScrollReveal className="text-center max-w-2xl mx-auto space-y-2.5 mb-8 lg:mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-primary/10 text-primary text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-accent" />
            <span>{t.home.festivalEyebrow}</span>
          </span>

          <h2 lang="bn" className="heading-2 font-bangla-display">
            <GradientLastWord text={SECTION_HEADINGS.festivalEdit.bn} />
          </h2>

          <div className="pt-1">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-pill bg-bg-alt border border-line text-xs sm:text-sm font-semibold text-primary shadow-sm">
              <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
              <span>{countdownText}</span>
            </span>
          </div>
        </ScrollReveal>

        {/* Coverflow Stage (Desktop: 7 visible arches; Mobile: 3 visible arches) */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={SECTION_HEADINGS.festivalEdit[lang]}
          tabIndex={0}
          {...handlers}
          className="relative h-[320px] sm:h-[360px] lg:h-[400px] flex items-center justify-center select-none cursor-grab active:cursor-grabbing focus:outline-none"
        >
          {slides.map((slide, idx) => {
            const offset = getRelativeOffset(idx);
            const abs = Math.abs(offset);

            // Lazy render only visible slides + 2 buffer
            if (abs > 5) return null;

            const isCenter = offset === 0;
            const visibleDesktop = abs <= 3;
            const visibleMobile = abs <= 1;

            // Coverflow curve: center scale 1.15, sides step down ~0.9^|d|, rotate 6deg/step, drop along curve
            const desktopSpacing = 172;
            const scale = reducedMotion
              ? isCenter
                ? 1.04
                : 0.94
              : isCenter
              ? 1.15
              : Number(Math.pow(0.89, abs).toFixed(3));
            const rotate = reducedMotion ? 0 : offset * 6;
            const arcY = reducedMotion ? 0 : offset * offset * 10;
            const opacity = !visibleDesktop
              ? 0
              : isCenter
              ? 1
              : Math.max(0.5, 1 - abs * 0.16);
            const zIndex = 40 - abs * 5;

            return (
              <div
                key={slide.slideKey}
                onClick={() => {
                  if (wasDragged()) return;
                  if (!isCenter) goTo(idx);
                }}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  marginLeft: '-104px',
                  marginTop: '-148px',
                  width: '208px',
                  height: '296px',
                  zIndex,
                  opacity,
                  transform: `translate3d(${
                    offset * desktopSpacing + dragOffset * 0.5
                  }px, ${arcY}px, 0) rotate(${rotate}deg) scale(${scale})`,
                  backfaceVisibility: 'hidden',
                  transition: dragOffset
                    ? 'opacity 280ms ease'
                    : 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 280ms ease',
                  pointerEvents: visibleDesktop ? 'auto' : 'none'
                }}
                className={`${!visibleMobile ? 'hidden md:block' : 'block'} ${
                  isCenter ? '' : 'cursor-pointer'
                }`}
              >
                <div
                  ref={isCenter ? centerImgRef : null}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${idx + 1} ${t.common.of} ${slides.length}: ${
                    slide.product.name[lang]
                  }`}
                  style={{ backgroundColor: slide.theme.bg }}
                  className={`relative w-full h-full arch-frame overflow-hidden flex items-center justify-center p-4 transition-[box-shadow,border-color] duration-300 ${
                    isCenter
                      ? 'ring-2 ring-highlight shadow-[0_20px_48px_-14px_rgba(31,42,92,0.34)]'
                      : 'border border-line shadow-warm'
                  }`}
                >
                  {/* Subtle arch pattern */}
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.12]"
                  >
                    <defs>
                      <pattern
                        id={`covPat_${slide.slideKey}`}
                        width="22"
                        height="22"
                        patternUnits="userSpaceOnUse"
                      >
                        <circle
                          cx="11"
                          cy="11"
                          r="1.5"
                          fill={slide.theme.pattern}
                        />
                      </pattern>
                    </defs>
                    <rect
                      width="100%"
                      height="100%"
                      fill={`url(#covPat_${slide.slideKey})`}
                    />
                  </svg>

                  {/* Tilted Limited Edition Numbering Tag */}
                  <span className="absolute top-6 right-3 z-20 -rotate-6 px-2.5 py-0.5 rounded-pill bg-primary text-highlight text-[10px] font-bold shadow-sm border border-highlight/40 whitespace-nowrap">
                    {t.home.festivalNumberLabel}{' '}
                    {formatNumber(slide.editionNumber, lang)}{' '}
                    {t.home.festivalOfLabel}{' '}
                    {formatNumber(slide.editionTotal, lang)}
                  </span>

                  {/* Transparent Product Illustration */}
                  <Link
                    to={`/product/${slide.product.id}`}
                    tabIndex={isCenter ? 0 : -1}
                    onClick={(e) => {
                      if (!isCenter || wasDragged()) e.preventDefault();
                    }}
                    className="relative z-10 w-full h-full flex items-center justify-center focus:outline-none"
                    aria-label={slide.product.name[lang]}
                  >
                    <TransparentProductArtwork
                      product={slide.product}
                      lang={lang}
                      eager={abs <= 2}
                      className="w-[168px] h-[228px] drop-shadow-[0_12px_16px_rgba(31,42,92,0.2)]"
                    />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Crossfading Active Slide Details & Action Row */}
        <div className="mt-6 max-w-lg mx-auto text-center space-y-4">
          <div key={activeSlide.slideKey} className="animate-page-fade space-y-1">
            <p className="text-xs font-semibold text-secondary">
              {activeProduct.origin.craft[lang]} ·{' '}
              {activeProduct.origin.regionName[lang]}
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-primary">
              <Link
                to={`/product/${activeProduct.id}`}
                className="hover:text-accent transition-colors duration-200"
              >
                {activeProduct.name[lang]}
              </Link>
            </h3>
            <p className="text-lg sm:text-xl font-bold text-ink">
              {formatPrice(activeProduct.price)}
            </p>
          </div>

          {/* Action Row: Prev · Add to cart · Wishlist · Next */}
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={prev}
              aria-label={t.home.carouselPrev}
              className="w-11 h-11 rounded-full border border-line bg-bg hover:bg-primary hover:text-bg hover:border-primary flex items-center justify-center transition-[background-color,color,border-color] duration-200 shrink-0"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={1.6} />
            </button>

            <MagneticWrapper className="flex-1 sm:flex-none min-w-[180px]">
              <button
                type="button"
                onClick={() =>
                  addToCart(activeProduct, 1, {
                    sourceElement: centerImgRef.current
                  })
                }
                className="btn-primary w-full sm:w-auto px-7"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" strokeWidth={1.6} />
                <span>{t.common.addToCart}</span>
              </button>
            </MagneticWrapper>

            <button
              type="button"
              onClick={() => toggleWishlist(activeProduct.id)}
              aria-label={
                isSaved ? t.common.saved : t.common.saveToWishlist
              }
              aria-pressed={isSaved}
              className={`w-11 h-11 rounded-full border flex items-center justify-center transition-[background-color,color,border-color] duration-200 shrink-0 ${
                isSaved
                  ? 'bg-accent text-white border-transparent'
                  : 'bg-bg text-primary border-line hover:bg-bg-alt'
              }`}
            >
              <Heart
                className="w-5 h-5"
                strokeWidth={1.6}
                fill={isSaved ? 'currentColor' : 'none'}
              />
            </button>

            <button
              type="button"
              onClick={next}
              aria-label={t.home.carouselNext}
              className="w-11 h-11 rounded-full border border-line bg-bg hover:bg-primary hover:text-bg hover:border-primary flex items-center justify-center transition-[background-color,color,border-color] duration-200 shrink-0"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={1.6} />
            </button>
          </div>

          {/* Slide count + Inspect numbered pieces link */}
          <div className="pt-1 flex flex-col items-center gap-1.5">
            <span className="text-[11px] font-medium text-muted">
              {formatNumber(activeIndex + 1, lang)} /{' '}
              {formatNumber(slides.length, lang)}
            </span>
            <Link
              to="/shop?badge=Limited+drop"
              className="text-sm font-semibold text-accent hover:text-primary transition-colors duration-200 underline underline-offset-4"
            >
              {lang === 'en'
                ? 'Inspect numbered pieces →'
                : 'সংখ্যায়িত শাড়িগুলো দেখুন →'}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
