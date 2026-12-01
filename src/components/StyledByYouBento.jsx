import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Plus, X, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { LIFESTYLE_GALLERY } from '../data/products';
import { SECTION_HEADINGS } from '../data/translations';
import { LookbookSceneIllustration } from './Illustrations';
import { ScrollReveal } from './MotionPrimitives';
import { GradientLastWord } from './ShowcasePrimitives';

// 6 distinct brand-palette tile themes + asymmetric 4x3 bento placement (0 empty holes)
const TILE_CONFIG = [
  {
    // Tile 1: Large 2x2 (cols 1-2, rows 1-2) with 3 Shop-the-look hotspots
    gridClass: 'lg:col-span-2 lg:row-span-2 lg:min-h-[476px]',
    bg: '#1F2A5C', // Indigo
    stitchColor: 'rgba(224, 165, 38, 0.5)', // Turmeric 50%
    patternStroke: '#FAF5EA',
    tagBg: '#FAF5EA',
    tagText: '#1F2A5C',
    tagAccent: '#B5472E',
    tagRot: '-1.8deg',
    sceneSize: 'w-[220px] h-[220px] sm:w-[270px] sm:h-[270px] lg:w-[310px] lg:h-[310px]',
    hasHotspots: true
  },
  {
    // Tile 2: Normal 1x1 (col 3, row 1)
    gridClass: 'lg:col-span-1 lg:row-span-1 lg:min-h-[230px]',
    bg: '#B5472E', // Madder terracotta
    stitchColor: 'rgba(250, 245, 234, 0.5)', // Cream 50%
    patternStroke: '#FAF5EA',
    tagBg: '#FAF5EA',
    tagText: '#1F2A5C',
    tagAccent: '#B5472E',
    tagRot: '1.5deg',
    sceneSize: 'w-[148px] h-[148px] sm:w-[162px] sm:h-[162px]'
  },
  {
    // Tile 4 placed in col 4, rows 1-2 (Tall 1x2)
    gridClass: 'lg:col-span-1 lg:row-span-2 lg:min-h-[476px]',
    bg: '#3E6B4F', // Leaf green
    stitchColor: 'rgba(250, 245, 234, 0.5)', // Cream 50%
    patternStroke: '#E0A526',
    tagBg: '#FAF5EA',
    tagText: '#1F2A5C',
    tagAccent: '#3E6B4F',
    tagRot: '-1.4deg',
    sceneSize: 'w-[180px] h-[180px] lg:w-[215px] lg:h-[215px]'
  },
  {
    // Tile 3: Normal 1x1 (col 3, row 2)
    gridClass: 'lg:col-span-1 lg:row-span-1 lg:min-h-[230px]',
    bg: '#E0A526', // Turmeric
    stitchColor: 'rgba(250, 245, 234, 0.55)',
    patternStroke: '#1F2A5C',
    tagBg: '#1F2A5C',
    tagText: '#FAF5EA',
    tagAccent: '#E0A526',
    tagRot: '1.8deg',
    sceneSize: 'w-[148px] h-[148px] sm:w-[162px] sm:h-[162px]'
  },
  {
    // Tile 5: Wide 2x1 (cols 1-2, row 3)
    gridClass: 'lg:col-span-2 lg:row-span-1 lg:min-h-[236px]',
    bg: '#F0E6D2', // Warm sand
    stitchColor: 'rgba(224, 165, 38, 0.55)', // Turmeric 50%+
    patternStroke: '#B5472E',
    tagBg: '#1F2A5C',
    tagText: '#FAF5EA',
    tagAccent: '#E0A526',
    tagRot: '-1.2deg',
    sceneSize: 'w-[168px] h-[168px] lg:w-[185px] lg:h-[185px]'
  },
  {
    // Tile 6: Wide 2x1 (cols 3-4, row 3) — fills 4x3 grid with zero empty holes
    gridClass: 'lg:col-span-2 lg:row-span-1 lg:min-h-[236px]',
    bg: '#FAF5EA', // Cream
    stitchColor: 'rgba(224, 165, 38, 0.55)', // Turmeric 50%+
    patternStroke: '#1F2A5C',
    tagBg: '#1F2A5C',
    tagText: '#FAF5EA',
    tagAccent: '#E0A526',
    tagRot: '1.4deg',
    sceneSize: 'w-[168px] h-[168px] lg:w-[185px] lg:h-[185px]'
  }
];

// 3 "Shop the look" hotspots on the large campus stole tile
const LOOK_HOTSPOTS = [
  { id: 'hs-stole', productId: 'p01', left: '54%', top: '34%' },
  { id: 'hs-tote', productId: 'p06', left: '34%', top: '54%' },
  { id: 'hs-pouch', productId: 'p05', left: '68%', top: '58%' }
];

function HangTag({ caption, productId, cfg, viewPieceLabel, isMobile = false }) {
  return (
    <div
      className={`bento-hang-tag absolute z-20 ${
        isMobile
          ? 'bottom-2.5 left-2.5 max-w-[172px]'
          : 'bottom-4 left-4 max-w-[calc(100%-32px)] sm:max-w-[235px]'
      }`}
      style={{ '--tag-rot': isMobile ? '0deg' : cfg.tagRot }}
    >
      {/* Tiny thread loop above the tag */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 14"
        className={`${
          isMobile ? 'w-4 h-2.5 ml-1.5 -mb-1' : 'w-6 h-3.5 ml-2 -mb-1.5'
        } relative z-10 pointer-events-none`}
        fill="none"
      >
        <path
          d="M12 13 C8 6, 6 2, 12 2 C18 2, 16 6, 12 13"
          stroke="#E0A526"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>

      <div
        className={`relative shadow-warm border border-black/10 ${
          isMobile ? 'rounded-xl px-2.5 py-1.5' : 'rounded-2xl px-3.5 py-2.5'
        }`}
        style={{ backgroundColor: cfg.tagBg, color: cfg.tagText }}
      >
        {/* Tiny punched eyelet hole */}
        <span
          aria-hidden="true"
          className={`absolute rounded-full border ${
            isMobile ? 'top-1.5 left-2 w-1.5 h-1.5' : 'top-2 left-2.5 w-2 h-2'
          }`}
          style={{
            backgroundColor: cfg.bg,
            borderColor: 'rgba(224, 165, 38, 0.7)'
          }}
        />
        <div className={isMobile ? 'pl-2.5 space-y-0.5' : 'pl-3.5 space-y-1'}>
          <p
            className={`font-semibold leading-snug line-clamp-2 ${
              isMobile ? 'text-[11px]' : 'text-xs sm:text-[13px]'
            }`}
          >
            {caption}
          </p>
          <Link
            to={`/product/${productId}`}
            onClick={(e) => e.stopPropagation()}
            className={`inline-flex items-center gap-1 font-semibold hover:underline ${
              isMobile ? 'text-[10px]' : 'text-[11px]'
            }`}
            style={{ color: cfg.tagAccent }}
          >
            <span>{viewPieceLabel}</span>
            <ArrowRight className="w-3 h-3 shrink-0" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function StyledByYouBento() {
  const { lang, t, formatPrice, addToCart, addToast, products: PRODUCTS } = useStore();
  const navigate = useNavigate();

  const sectionRef = useRef(null);
  const mobileTrackRef = useRef(null);

  const [activeHotspotId, setActiveHotspotId] = useState(null);
  const [inView, setInView] = useState(true);
  const [mobileIdx, setMobileIdx] = useState(0);

  // Pause hotspot pulse when section is off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Close hotspot popover on Escape or outside click
  useEffect(() => {
    if (!activeHotspotId) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveHotspotId(null);
    };
    const onClickOutside = (e) => {
      if (!e.target.closest('[data-hotspot-root]')) {
        setActiveHotspotId(null);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onClickOutside);
    };
  }, [activeHotspotId]);

  // Sync mobile carousel active dot
  useEffect(() => {
    const track = mobileTrackRef.current;
    if (!track) return;
    let rafId = null;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        const cards = track.querySelectorAll('[data-lookbook-slide]');
        if (!cards.length) {
          rafId = null;
          return;
        }
        const center = track.scrollLeft + track.clientWidth / 2;
        let closest = 0;
        let minDist = Infinity;
        cards.forEach((card, i) => {
          const dist = Math.abs(card.offsetLeft + card.clientWidth / 2 - center);
          if (dist < minDist) {
            minDist = dist;
            closest = i;
          }
        });
        setMobileIdx(closest);
        rafId = null;
      });
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollMobileTo = (idx) => {
    const track = mobileTrackRef.current;
    if (!track) return;
    const slide = track.querySelector(`[data-lookbook-slide="${idx}"]`);
    if (slide) {
      slide.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest'
      });
    }
    setMobileIdx(idx);
  };

  // Reorder tiles slightly for desktop bento placement so Tile 4 (tall) sits in col 4
  const orderedItems = [
    LIFESTYLE_GALLERY[0], // Tile 1 (stole, 2x2)
    LIFESTYLE_GALLERY[1], // Tile 2 (tote, 1x1)
    LIFESTYLE_GALLERY[3], // Tile 4 (laptop sleeve, tall 1x2)
    LIFESTYLE_GALLERY[2], // Tile 3 (saree hanger, 1x1)
    LIFESTYLE_GALLERY[4], // Tile 5 (gift box, wide 2x1)
    LIFESTYLE_GALLERY[5]  // Tile 6 (kantha pouch, wide 2x1)
  ].filter(Boolean);

  const renderTileContent = (item, idx, cfg, isMobile = false) => {
    const product =
      PRODUCTS.find((p) => p.id === item.productId) || PRODUCTS[0];

    return (
      <article
        onClick={(e) => {
          if (e.target.closest('button, a, [data-hotspot-root]')) return;
          navigate(`/product/${product.id}`);
        }}
        style={{ backgroundColor: cfg.bg }}
        className={`relative w-full h-full rounded-[28px] overflow-hidden cursor-pointer border border-line/50 shadow-warm flex items-center justify-center p-5 ${
          isMobile ? 'aspect-[4/5]' : ''
        }`}
      >
        {/* Faint Brand Pattern Backdrop */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.09]"
        >
          <defs>
            <pattern
              id={`bentoPat_${item.id}_${isMobile ? 'm' : 'd'}`}
              width="34"
              height="34"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M17 3 L31 17 L17 31 L3 17 Z"
                fill="none"
                stroke={cfg.patternStroke}
                strokeWidth="1.1"
              />
              <circle cx="17" cy="17" r="1.6" fill={cfg.patternStroke} />
            </pattern>
          </defs>
          <rect
            width="100%"
            height="100%"
            fill={`url(#bentoPat_${item.id}_${isMobile ? 'm' : 'd'})`}
          />
        </svg>

        {/* Thin Dashed Inner Stitch Border Inset 10px */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[10px] rounded-[20px] border border-dashed z-10"
          style={{ borderColor: cfg.stitchColor }}
        />

        {/* Top-right "Shop this piece · Price" Pill (always visible on touch, fades in on desktop hover) */}
        <Link
          to={`/product/${product.id}`}
          onClick={(e) => e.stopPropagation()}
          className={`bento-price-pill absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-pill bg-bg/95 text-primary border border-line text-[11px] sm:text-xs font-semibold shadow-warm transition-[opacity,transform] duration-280 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isMobile
              ? 'opacity-100'
              : 'opacity-100 lg:opacity-0 lg:translate-y-1'
          }`}
        >
          <span>{t.home.shopThisPiece}</span>
          <span className="text-accent">· {formatPrice(product.price)}</span>
        </Link>

        {/* Centered Illustrated Scene with Soft Ground Shadow (shifted up on mobile so hang tag never covers subject) */}
        <div
          className={`relative z-10 flex flex-col items-center justify-center pointer-events-none ${
            isMobile ? 'mb-16 -mt-2' : 'mb-10'
          }`}
        >
          <div className="bento-scene-scale relative rounded-3xl overflow-hidden shadow-[0_18px_28px_-10px_rgba(31,42,92,0.34)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
            <LookbookSceneIllustration
              sceneType={item.sceneType}
              bgColor={item.bgColor}
              className={`${cfg.sceneSize} object-cover block`}
            />
          </div>
        </div>

        {/* "Shop the look" 3 Pulsing Turmeric Hotspots on the Large Tile */}
        {cfg.hasHotspots && (
          <>
            <span className="absolute top-4 left-4 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-highlight text-ink text-[11px] font-bold shadow-sm">
              <Sparkles className="w-3 h-3" />
              <span>{t.home.shopTheLook}</span>
            </span>

            {LOOK_HOTSPOTS.map((hs) => {
              const hsProduct =
                PRODUCTS.find((p) => p.id === hs.productId) || PRODUCTS[0];
              const isOpen = activeHotspotId === `${hs.id}-${isMobile ? 'm' : 'd'}`;

              return (
                <div
                  key={hs.id}
                  data-hotspot-root="true"
                  style={{ left: hs.left, top: hs.top }}
                  className="absolute z-30 -translate-x-1/2 -translate-y-1/2"
                >
                  <button
                    type="button"
                    aria-label={`${t.home.shopTheLook}: ${hsProduct.name[lang]}`}
                    aria-expanded={isOpen}
                    onClick={(e) => {
                      e.stopPropagation();
                      const key = `${hs.id}-${isMobile ? 'm' : 'd'}`;
                      setActiveHotspotId((prev) => (prev === key ? null : key));
                    }}
                    className="relative w-11 h-11 rounded-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-highlight"
                  >
                    <span
                      aria-hidden="true"
                      className="animate-hotspot-pulse absolute w-7 h-7 rounded-full bg-highlight/60"
                    />
                    <span
                      aria-hidden="true"
                      className="relative w-4 h-4 rounded-full bg-highlight border-2 border-bg shadow-warm"
                    />
                  </button>

                  {isOpen && (
                    <div
                      role="dialog"
                      aria-label={hsProduct.name[lang]}
                      onClick={(e) => e.stopPropagation()}
                      className="absolute left-1/2 top-full mt-1 -translate-x-1/2 w-52 sm:w-56 p-3.5 rounded-2xl bg-bg text-ink border border-line shadow-warm-lg z-40 animate-page-fade space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-display text-xs sm:text-sm font-semibold text-primary leading-snug line-clamp-2">
                          {hsProduct.name[lang]}
                        </p>
                        <button
                          type="button"
                          onClick={() => setActiveHotspotId(null)}
                          aria-label={t.common.close}
                          className="w-6 h-6 rounded-full flex items-center justify-center text-muted hover:text-primary shrink-0"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="text-sm font-bold text-ink">
                        {formatPrice(hsProduct.price)}
                      </p>

                      <div className="flex items-center justify-between gap-2 pt-1">
                        <Link
                          to={`/product/${hsProduct.id}`}
                          className="text-xs font-semibold text-accent hover:underline"
                        >
                          {t.home.viewPiece} →
                        </Link>
                        <button
                          type="button"
                          onClick={(e) => {
                            addToCart(hsProduct, 1, {
                              sourceElement: e.currentTarget
                            });
                            setActiveHotspotId(null);
                          }}
                          className="min-h-[34px] px-3 py-1 rounded-pill bg-primary text-bg hover:bg-accent text-xs font-semibold inline-flex items-center gap-1 transition-colors duration-200"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>{t.common.addShort}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </>
        )}

        {/* Hang Tag Caption at Bottom-Left */}
        <HangTag
          caption={item.caption[lang]}
          productId={product.id}
          cfg={cfg}
          viewPieceLabel={t.home.viewPiece}
          isMobile={isMobile}
        />
      </article>
    );
  };

  return (
    <section
      ref={sectionRef}
      className={`py-11 lg:py-[72px] ${!inView ? 'hotspots-paused' : ''}`}
    >
      <div className="max-w-content mx-auto px-4 md:px-6">
        {/* Heading Row */}
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span
              lang="en"
              className="font-english-body text-xs font-semibold uppercase tracking-widest text-accent block mb-1"
            >
              {SECTION_HEADINGS.styledByYou.en} · #WornWithAStory
            </span>
            <h2 lang="bn" className="heading-2 font-bangla-display">
              <GradientLastWord text={SECTION_HEADINGS.styledByYou.bn} />
            </h2>
            <p className="text-muted text-sm sm:text-base mt-1.5 max-w-xl">
              {t.home.styledSub}
            </p>
          </div>
          <a
            href="#instagram"
            onClick={(e) => {
              e.preventDefault();
              addToast(
                lang === 'en'
                  ? 'Tag #WornWithAStory on Instagram to be featured.'
                  : 'ইনস্টাগ্রামে #WornWithAStory ট্যাগ করে আপনার ছবি শেয়ার করুন।',
                'info'
              );
            }}
            className="link-turmeric self-start md:self-auto"
          >
            <span>{t.home.followInstagram}</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </a>
        </ScrollReveal>

        {/* DESKTOP & TABLET (md+): Asymmetric 4-Column Lookbook Bento Mosaic (0 empty holes) */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {orderedItems.map((item, idx) => {
            const cfg = TILE_CONFIG[idx] || TILE_CONFIG[0];
            return (
              <ScrollReveal
                key={item.id}
                delay={idx * 70}
                className={`min-w-0 ${cfg.gridClass}`}
              >
                <div className="bento-tile-shell h-full w-full">
                  {renderTileContent(item, idx, cfg, false)}
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* MOBILE (<768px): Horizontal Snap Carousel (78vw 4:5 tiles, Shop the look first, dots below) */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={SECTION_HEADINGS.styledByYou[lang]}
          className="md:hidden"
        >
          <div
            ref={mobileTrackRef}
            className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory px-[8vw] pb-4 -mx-4 no-scrollbar"
          >
            {orderedItems.map((item, idx) => {
              const cfg = TILE_CONFIG[idx] || TILE_CONFIG[0];
              return (
                <div
                  key={`mob-${item.id}`}
                  data-lookbook-slide={idx}
                  className="snap-center shrink-0 w-[78vw] max-w-[310px]"
                >
                  {renderTileContent(item, idx, cfg, true)}
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-2 mt-1">
            {orderedItems.map((item, idx) => (
              <button
                key={`mob-dot-${item.id}`}
                type="button"
                onClick={() => scrollMobileTo(idx)}
                aria-label={`${idx + 1} / ${orderedItems.length}`}
                aria-current={idx === mobileIdx ? 'true' : undefined}
                className="p-1.5"
              >
                <span
                  className={`block rounded-full transition-[width,background-color] duration-200 ${
                    idx === mobileIdx
                      ? 'w-5 h-2 bg-accent'
                      : 'w-2 h-2 bg-primary/25'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
