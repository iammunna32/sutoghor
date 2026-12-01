import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  ShieldCheck,
  Camera,
  FileSignature,
  HeartHandshake,
  ArrowRight,
  Clock,
  RotateCw,
  Play,
  Pause,
  Sparkles,
  CheckCircle2,
  SlidersHorizontal
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CRAFT_REGIONS } from '../data/products';
import { formatNumber } from '../data/translations';
import { BangladeshCraftMap } from '../components/Illustrations';
import { PatternDivider } from '../components/PatternDivider';
import { PageMeta } from '../components/PageMeta';
import { ProductCard } from '../components/ProductCard';
import { HowItIsMadeSection } from '../components/HowItIsMadeSection';
import {
  ScrollReveal,
  AnimatedCounter,
  MagneticWrapper
} from '../components/MotionPrimitives';
import { GradientLastWord } from '../components/ShowcasePrimitives';

/* Signature SVG pattern tile per craft region */
function RegionPatternTile({ slug }) {
  if (slug === 'tangail' || slug === 'rajshahi') {
    return (
      <svg viewBox="0 0 120 48" className="w-full h-12 rounded-lg" fill="none">
        <rect width="120" height="48" fill="#FAF5EA" />
        {[12, 36, 60, 84, 108].map((x) => (
          <g key={x}>
            <path
              d={`M${x} 8L${x + 10} 24L${x} 40L${x - 10} 24Z`}
              stroke="#1F2A5C"
              strokeWidth="1.5"
              fill={slug === 'rajshahi' ? '#E0A526' : '#B5472E'}
              fillOpacity="0.22"
            />
            <circle cx={x} cy="24" r="2.2" fill="#B5472E" />
          </g>
        ))}
      </svg>
    );
  }
  if (slug === 'jessore') {
    return (
      <svg viewBox="0 0 120 48" className="w-full h-12 rounded-lg" fill="none">
        <rect width="120" height="48" fill="#FAF5EA" />
        <path
          d="M6 12Q24 6 42 12T78 12T114 12"
          stroke="#B5472E"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <path
          d="M6 24Q24 18 42 24T78 24T114 24"
          stroke="#1F2A5C"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <path
          d="M6 36Q24 30 42 36T78 36T114 36"
          stroke="#E0A526"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
      </svg>
    );
  }
  if (slug === 'hill-districts') {
    return (
      <svg viewBox="0 0 120 48" className="w-full h-12 rounded-lg" fill="none">
        <rect width="120" height="48" fill="#1F2A5C" />
        <path
          d="M0 24L15 10L30 24L45 10L60 24L75 10L90 24L105 10L120 24"
          stroke="#E0A526"
          strokeWidth="2"
        />
        <path
          d="M0 38L15 24L30 38L45 24L60 38L75 24L90 38L105 24L120 38"
          stroke="#B5472E"
          strokeWidth="2"
        />
      </svg>
    );
  }
  if (slug === 'sylhet') {
    return (
      <svg viewBox="0 0 120 48" className="w-full h-12 rounded-lg" fill="none">
        <rect width="120" height="48" fill="#F0E6D2" />
        {[0, 20, 40, 60, 80, 100].map((x) => (
          <g key={x}>
            <line x1={x} y1="0" x2={x + 24} y2="48" stroke="#3E6B4F" strokeWidth="1.8" strokeOpacity="0.6" />
            <line x1={x + 24} y1="0" x2={x} y2="48" stroke="#B5472E" strokeWidth="1.2" strokeOpacity="0.45" />
          </g>
        ))}
      </svg>
    );
  }
  // dhamrai terracotta
  return (
    <svg viewBox="0 0 120 48" className="w-full h-12 rounded-lg" fill="none">
      <rect width="120" height="48" fill="#FAF5EA" />
      {[20, 60, 100].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="24" r="14" stroke="#B5472E" strokeWidth="1.8" fill="#B5472E" fillOpacity="0.14" />
          <circle cx={cx} cy="24" r="6" fill="#E0A526" />
        </g>
      ))}
    </svg>
  );
}

/* Inline SVG Icon for the 5 Living Craft Cards */
function CraftCardIllustration({ craftKey }) {
  if (craftKey === 'handloom') {
    return (
      <svg viewBox="0 0 84 84" className="w-16 h-16" fill="none">
        <rect x="6" y="6" width="72" height="72" rx="18" fill="#F0E6D2" />
        {[24, 36, 48, 60].map((x) => (
          <line key={x} x1={x} y1="18" x2={x} y2="66" stroke="#1F2A5C" strokeWidth="2.5" />
        ))}
        {[28, 42, 56].map((y, idx) => (
          <line
            key={y}
            x1="18"
            y1={y}
            x2="66"
            y2={y}
            stroke={idx === 1 ? '#E0A526' : '#B5472E'}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        ))}
      </svg>
    );
  }
  if (craftKey === 'kantha') {
    return (
      <svg viewBox="0 0 84 84" className="w-16 h-16" fill="none">
        <rect x="6" y="6" width="72" height="72" rx="18" fill="#F0E6D2" />
        <path d="M18 30Q32 22 46 30T66 30" stroke="#B5472E" strokeWidth="3" strokeDasharray="6 4" strokeLinecap="round" />
        <path d="M18 44Q32 36 46 44T66 44" stroke="#1F2A5C" strokeWidth="3" strokeDasharray="6 4" strokeLinecap="round" />
        <path d="M18 58Q32 50 46 58T66 58" stroke="#E0A526" strokeWidth="3" strokeDasharray="6 4" strokeLinecap="round" />
      </svg>
    );
  }
  if (craftKey === 'backstrap') {
    return (
      <svg viewBox="0 0 84 84" className="w-16 h-16" fill="none">
        <rect x="6" y="6" width="72" height="72" rx="18" fill="#1F2A5C" />
        <path d="M18 42L42 20L66 42L42 64Z" stroke="#E0A526" strokeWidth="3" fill="#B5472E" fillOpacity="0.35" />
        <path d="M30 42L42 30L54 42L42 54Z" fill="#FAF5EA" />
      </svg>
    );
  }
  if (craftKey === 'cane') {
    return (
      <svg viewBox="0 0 84 84" className="w-16 h-16" fill="none">
        <rect x="6" y="6" width="72" height="72" rx="18" fill="#F0E6D2" />
        <path d="M22 22L62 62M36 18L66 48M18 36L48 66" stroke="#3E6B4F" strokeWidth="3" strokeLinecap="round" />
        <path d="M62 22L22 62M48 18L18 48M66 36L36 66" stroke="#E0A526" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 84 84" className="w-16 h-16" fill="none">
      <rect x="6" y="6" width="72" height="72" rx="18" fill="#F0E6D2" />
      <path d="M30 58C24 46 28 30 42 22C56 30 60 46 54 58H30Z" fill="#B5472E" />
      <ellipse cx="42" cy="24" rx="10" ry="3.5" fill="#E0A526" />
      <path d="M30 44H54" stroke="#FAF5EA" strokeWidth="2.5" strokeDasharray="4 4" />
    </svg>
  );
}

/* Technique in Motion: Animated SVG Demos (Play / Pause controlled) */
function TechniqueMotionDemo({ type, isPlaying }) {
  const playStyle = { animationPlayState: isPlaying ? 'running' : 'paused' };

  if (type === 'kantha') {
    return (
      <svg viewBox="0 0 280 140" className="w-full h-36 rounded-xl bg-bg border border-line" fill="none">
        <rect x="14" y="14" width="252" height="112" rx="12" fill="#F0E6D2" fillOpacity="0.6" />
        {/* Running stitch waves */}
        <path
          d="M28 42 Q70 28 112 42 T196 42 T252 42"
          stroke="#B5472E"
          strokeWidth="3.5"
          strokeLinecap="round"
          className="animate-stitch-run"
          style={playStyle}
        />
        <path
          d="M28 70 Q70 56 112 70 T196 70 T252 70"
          stroke="#1F2A5C"
          strokeWidth="3.5"
          strokeLinecap="round"
          className="animate-stitch-run"
          style={{ ...playStyle, animationDelay: '0.6s' }}
        />
        <path
          d="M28 98 Q70 84 112 98 T196 98 T252 98"
          stroke="#E0A526"
          strokeWidth="3.5"
          strokeLinecap="round"
          className="animate-stitch-run"
          style={{ ...playStyle, animationDelay: '1.2s' }}
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 280 140" className="w-full h-36 rounded-xl bg-bg border border-line" fill="none">
      <rect x="14" y="14" width="252" height="112" rx="12" fill="#F0E6D2" fillOpacity="0.6" />
      {/* Vertical warp threads */}
      {[42, 70, 98, 126, 154, 182, 210, 238].map((x) => (
        <line
          key={x}
          x1={x}
          y1="22"
          x2={x}
          y2="118"
          stroke="#1F2A5C"
          strokeWidth="2.5"
          strokeOpacity="0.55"
        />
      ))}
      {/* Weft rows */}
      <line x1="28" y1="44" x2="252" y2="44" stroke="#B5472E" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="28" y1="96" x2="252" y2="96" stroke="#3E6B4F" strokeWidth="3.5" strokeLinecap="round" />
      {/* Gliding shuttle */}
      <g className="animate-shuttle-glide" style={playStyle}>
        <path
          d="M112 70 C122 58 158 58 168 70 C158 82 122 82 112 70 Z"
          fill="#E0A526"
          stroke="#1F2A5C"
          strokeWidth="2"
        />
        <line x1="126" y1="70" x2="154" y2="70" stroke="#B5472E" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/* Interactive Spot-the-Difference Weave Comparison Slider */
function WeaveComparisonSlider({ c }) {
  const [split, setSplit] = useState(52);

  return (
    <div className="bg-bg border border-line rounded-card p-5 sm:p-7 space-y-5 shadow-warm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-lg sm:text-xl font-semibold text-primary">
            {c.spotTitle}
          </h3>
          <p className="text-xs sm:text-sm text-muted mt-1">{c.spotSub}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent shrink-0">
          <SlidersHorizontal className="w-4 h-4" />
          <span>{split}%</span>
        </span>
      </div>

      {/* Split Visual Frame */}
      <div className="relative h-48 sm:h-56 rounded-xl overflow-hidden border border-line select-none bg-bg-alt">
        {/* Right/Base Layer: Machine-made (rigid mechanical grid) */}
        <svg
          viewBox="0 0 600 220"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <rect width="600" height="220" fill="#E9E3D8" />
          {Array.from({ length: 30 }).map((_, i) => (
            <line
              key={`mv-${i}`}
              x1={i * 20 + 10}
              y1="0"
              x2={i * 20 + 10}
              y2="220"
              stroke="#7A7671"
              strokeWidth="2"
              strokeOpacity="0.45"
            />
          ))}
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={`mh-${i}`}
              x1="0"
              y1={i * 18 + 10}
              x2="600"
              y2={i * 18 + 10}
              stroke="#5C5853"
              strokeWidth="2"
              strokeOpacity="0.45"
            />
          ))}
        </svg>

        {/* Left Clipped Layer: Handmade (organic handloom slub + warm motif) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <svg
            viewBox="0 0 600 220"
            preserveAspectRatio="none"
            className="w-full h-full"
          >
            <rect width="600" height="220" fill="#FAF5EA" />
            {Array.from({ length: 24 }).map((_, i) => (
              <path
                key={`hv-${i}`}
                d={`M${i * 25 + 12} 0 Q${i * 25 + (i % 2 === 0 ? 15 : 9)} 110 ${i * 25 + 12} 220`}
                stroke="#1F2A5C"
                strokeWidth={i % 3 === 0 ? '2.8' : '2'}
                strokeOpacity="0.55"
                fill="none"
              />
            ))}
            {Array.from({ length: 10 }).map((_, i) => (
              <path
                key={`hh-${i}`}
                d={`M0 ${i * 22 + 12} Q150 ${i * 22 + (i % 2 === 0 ? 9 : 15)} 300 ${i * 22 + 12} T600 ${i * 22 + 12}`}
                stroke={i % 3 === 0 ? '#B5472E' : '#E0A526'}
                strokeWidth={i % 2 === 0 ? '3' : '2.2'}
                strokeOpacity="0.72"
                fill="none"
              />
            ))}
            {/* Hand-inlaid Jamdani diamonds */}
            {[80, 180, 280, 380, 480].map((cx) => (
              <path
                key={`hd-${cx}`}
                d={`M${cx} 86L${cx + 18} 110L${cx} 134L${cx - 18} 110Z`}
                fill="#B5472E"
                fillOpacity="0.28"
                stroke="#1F2A5C"
                strokeWidth="1.6"
              />
            ))}
          </svg>
        </div>

        {/* Vertical divider line */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 w-0.5 bg-primary shadow"
          style={{ left: `${split}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-primary text-highlight border-2 border-bg flex items-center justify-center shadow-warm text-xs font-bold">
            ⇄
          </div>
        </div>

        {/* Badges */}
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-pill bg-primary/90 text-bg text-[11px] font-semibold">
          {c.spotHandmade}
        </span>
        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-pill bg-ink/80 text-bg text-[11px] font-semibold">
          {c.spotMachine}
        </span>
      </div>

      {/* Accessible Range Control */}
      <div>
        <label htmlFor="weave-compare-slider" className="sr-only">
          {c.spotTitle}
        </label>
        <input
          id="weave-compare-slider"
          type="range"
          min="10"
          max="90"
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          className="w-full accent-accent cursor-pointer h-2 rounded-lg"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-secondary/10 border border-secondary/20 text-ink">
          <span className="font-semibold text-secondary block mb-0.5">
            {c.spotHandmade}
          </span>
          {c.spotHandmadeNote}
        </div>
        <div className="p-3 rounded-xl bg-bg-alt border border-line text-muted">
          <span className="font-semibold text-ink block mb-0.5">
            {c.spotMachine}
          </span>
          {c.spotMachineNote}
        </div>
      </div>
    </div>
  );
}

export function CraftsPage() {
  const { lang, t, products: PRODUCTS } = useStore();
  const c = t.crafts;

  const [selectedSlug, setSelectedSlug] = useState('tangail');
  const [flippedCraft, setFlippedCraft] = useState(null);
  const [glossaryFilter, setGlossaryFilter] = useState('all');
  const [isMotionPlaying, setIsMotionPlaying] = useState(true);
  const [relatedRegion, setRelatedRegion] = useState('all');

  const mobileCarouselRef = useRef(null);

  const selectedRegion = useMemo(
    () =>
      CRAFT_REGIONS.find((r) => r.slug === selectedSlug) || CRAFT_REGIONS[0],
    [selectedSlug]
  );

  const regionHoursMap = {
    tangail: { bn: '১৮–২৮ ঘণ্টা', en: '18–28 hrs' },
    rajshahi: { bn: '২৪–৩৬ ঘণ্টা', en: '24–36 hrs' },
    jessore: { bn: '২০–৪০ ঘণ্টা', en: '20–40 hrs' },
    sylhet: { bn: '১০–১৬ ঘণ্টা', en: '10–16 hrs' },
    'hill-districts': { bn: '১৬–২৬ ঘণ্টা', en: '16–26 hrs' },
    dhamrai: { bn: '৮–১৪ ঘণ্টা', en: '8–14 hrs' }
  };

  const handleSelectRegion = (slug) => {
    setSelectedSlug(slug);
    // Sync mobile swipe carousel smoothly
    if (mobileCarouselRef.current) {
      const card = mobileCarouselRef.current.querySelector(
        `[data-region-card="${slug}"]`
      );
      if (card) {
        card.scrollIntoView({
          behavior: 'smooth',
          inline: 'center',
          block: 'nearest'
        });
      }
    }
  };

  const filteredGlossary = useMemo(() => {
    if (glossaryFilter === 'all') return c.glossaryItems;
    return c.glossaryItems.filter((item) => item.category === glossaryFilter);
  }, [c.glossaryItems, glossaryFilter]);

  const relatedProducts = useMemo(() => {
    if (relatedRegion === 'all') {
      // Pick 8 diverse products across regions
      const picked = [];
      for (const reg of CRAFT_REGIONS) {
        const match = PRODUCTS.find((p) => p.origin?.slug === reg.slug);
        if (match) picked.push(match);
      }
      for (const p of PRODUCTS) {
        if (picked.length >= 8) break;
        if (!picked.some((x) => x.id === p.id)) picked.push(p);
      }
      return picked.slice(0, 8);
    }
    return PRODUCTS.filter((p) => p.origin?.slug === relatedRegion).slice(0, 8);
  }, [relatedRegion, PRODUCTS]);

  const authIcons = [ShieldCheck, Camera, FileSignature];

  return (
    <div className="animate-page-fade pb-14">
      <PageMeta title={c.metaTitle} description={c.heroSub} />

      {/* 1. HERO with Woven Pattern Background & Quick Stats */}
      <section className="relative bg-bg-alt border-b border-line py-11 lg:py-[72px] overflow-hidden">
        {/* Subtle woven lattice background */}
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="crafts-hero-weave"
              width="44"
              height="44"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 22H44M22 0V44"
                stroke="#1F2A5C"
                strokeWidth="1.5"
              />
              <circle cx="22" cy="22" r="2.5" fill="#B5472E" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#crafts-hero-weave)" />
        </svg>

        <div className="relative z-10 max-w-content mx-auto px-4 md:px-6 text-center max-w-3xl space-y-5">
          <span
            lang="en"
            className="font-english-body inline-block px-3.5 py-1 rounded-pill bg-primary/10 text-primary text-xs font-semibold uppercase tracking-widest"
          >
            {c.heroEyebrow}
          </span>
          <h1
            lang="bn"
            className="font-bangla-display text-3xl sm:text-5xl font-bold text-primary leading-[1.35]"
          >
            <GradientLastWord text={c.heroTitle} />
          </h1>
          <p className="text-muted text-base sm:text-lg leading-relaxed">
            {c.heroSub}
          </p>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-3 sm:gap-5 max-w-lg mx-auto pt-3">
            <div className="p-3.5 rounded-card bg-bg/90 border border-line shadow-warm">
              <div className="font-display text-2xl sm:text-3xl font-bold text-primary">
                <AnimatedCounter value={6} lang={lang} />
              </div>
              <div className="text-[11px] sm:text-xs text-muted mt-0.5">
                {c.statRegions}
              </div>
            </div>
            <div className="p-3.5 rounded-card bg-bg/90 border border-line shadow-warm">
              <div className="font-display text-2xl sm:text-3xl font-bold text-accent">
                <AnimatedCounter value={5} lang={lang} />
              </div>
              <div className="text-[11px] sm:text-xs text-muted mt-0.5">
                {c.statCrafts}
              </div>
            </div>
            <div className="p-3.5 rounded-card bg-bg/90 border border-line shadow-warm">
              <div className="font-display text-2xl sm:text-3xl font-bold text-secondary">
                <AnimatedCounter value={100} suffix="%" lang={lang} />
              </div>
              <div className="text-[11px] sm:text-xs text-muted mt-0.5">
                {c.statHandmade}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE CRAFT MAP + Smooth Detail Panel (Desktop) / Synced Swipe Carousel (Mobile) */}
      <section className="py-11 lg:py-[72px] max-w-content mx-auto px-4 md:px-6">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-8">
          <span
            lang="en"
            className="font-english-body text-xs font-semibold uppercase tracking-widest text-accent block mb-1"
          >
            {c.mapEyebrow}
          </span>
          <h2 className="heading-2">{c.mapTitle}</h2>
          <p className="text-xs sm:text-sm text-muted mt-1.5">{c.mapHint}</p>
        </ScrollReveal>

        {/* Region quick-select pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {CRAFT_REGIONS.map((region) => (
            <button
              key={region.slug}
              type="button"
              onClick={() => handleSelectRegion(region.slug)}
              className={`min-h-[40px] px-4 py-1.5 rounded-pill text-xs sm:text-sm font-medium border transition ${selectedSlug === region.slug
                ? 'bg-primary text-bg border-primary shadow-warm'
                : 'bg-bg border-line text-ink hover:border-primary/50'
                }`}
            >
              {region.regionName[lang]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Map */}
          <div className="lg:col-span-5">
            <BangladeshCraftMap
              selectedSlug={selectedSlug}
              onSelectRegion={handleSelectRegion}
              lang={lang}
            />
          </div>

          {/* Desktop Detail Panel */}
          <div className="hidden lg:block lg:col-span-7">
            <div
              key={selectedRegion.slug}
              className="animate-page-fade bg-bg-alt/70 border border-primary/30 rounded-card p-7 shadow-warm-lg space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-pill bg-primary text-bg text-xs font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-highlight" />
                    <span>{selectedRegion.regionName.bn}</span>
                    <span className="opacity-75">·</span>
                    <span lang="en" className="font-english-body">
                      {selectedRegion.regionName.en}
                    </span>
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-bg border border-line text-xs font-semibold text-secondary">
                  <Clock className="w-3.5 h-3.5" />
                  <span>
                    {c.hoursLabel}:{' '}
                    {regionHoursMap[selectedRegion.slug]?.[lang] || '16–28 hrs'}
                  </span>
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold text-primary">
                  {selectedRegion.craft[lang]}
                </h3>
                <p className="text-sm sm:text-base text-ink/90 leading-relaxed mt-2">
                  {selectedRegion.technique[lang]}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-bg border border-line">
                  <span className="text-xs font-semibold text-primary block mb-1">
                    {c.whatWeMakeLabel}
                  </span>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {selectedRegion.whatWeMake[lang]}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-bg border border-line space-y-2">
                  <span className="text-xs font-semibold text-primary block">
                    {c.signaturePatternLabel}
                  </span>
                  <RegionPatternTile slug={selectedRegion.slug} />
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-line">
                <span className="text-xs font-semibold text-muted">
                  {formatNumber(
                    PRODUCTS.filter((p) => p.origin?.slug === selectedRegion.slug)
                      .length,
                    lang
                  )}{' '}
                  {t.common.pieces}
                </span>

                <Link
                  to={`/shop?region=${selectedRegion.slug}`}
                  className="btn-primary text-sm"
                >
                  <span>
                    {lang === 'bn'
                      ? `${selectedRegion.regionName.bn}-এর পণ্য দেখুন`
                      : `Shop products from ${selectedRegion.regionName.en}`}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Mobile Horizontally Swipeable Region Cards (synced with map pins) */}
          <div className="lg:hidden">
            <div
              ref={mobileCarouselRef}
              className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 -mx-4 px-4 no-scrollbar"
            >
              {CRAFT_REGIONS.map((region) => {
                const isSelected = region.slug === selectedSlug;
                const count = PRODUCTS.filter(
                  (p) => p.origin?.slug === region.slug
                ).length;
                return (
                  <article
                    key={region.slug}
                    data-region-card={region.slug}
                    onClick={() => setSelectedSlug(region.slug)}
                    className={`snap-center shrink-0 w-[85vw] max-w-sm rounded-card p-5 border transition space-y-4 ${isSelected
                      ? 'bg-bg-alt border-primary shadow-warm-lg'
                      : 'bg-bg border-line shadow-warm'
                      }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-pill bg-primary text-bg text-xs font-semibold">
                        <MapPin className="w-3.5 h-3.5 text-highlight" />
                        <span>{region.regionName[lang]}</span>
                      </span>
                      <span className="text-xs font-semibold text-secondary">
                        {formatNumber(count, lang)} {t.common.pieces}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-lg font-bold text-primary">
                        {region.craft[lang]}
                      </h3>
                      <p className="text-xs text-ink/90 leading-relaxed mt-1.5">
                        {region.technique[lang]}
                      </p>
                    </div>

                    <RegionPatternTile slug={region.slug} />

                    <p className="text-xs text-muted">
                      <strong className="text-primary">{c.whatWeMakeLabel}:</strong>{' '}
                      {region.whatWeMake[lang]}
                    </p>

                    <Link
                      to={`/shop?region=${region.slug}`}
                      className="btn-primary w-full text-xs"
                    >
                      <span>
                        {lang === 'bn'
                          ? `${region.regionName.bn}-এর পণ্য দেখুন`
                          : `Shop products from ${region.regionName.en}`}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <PatternDivider variant="running-stitch" />

      {/* 3. FIVE LIVING CRAFT CARDS (Tap to flip/expand to 3-step "How it's made") */}
      <section className="py-11 lg:py-[72px] bg-bg-alt/40 border-y border-line">
        <div className="max-w-content mx-auto px-4 md:px-6">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-10">
            <span
              lang="en"
              className="font-english-body text-xs font-semibold uppercase tracking-widest text-accent block mb-1"
            >
              {c.craftCardsEyebrow}
            </span>
            <h2 className="heading-2">{c.craftCardsTitle}</h2>
            <p className="text-xs sm:text-sm text-muted mt-1.5">
              {c.craftCardsHint}
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {c.fiveCrafts.map((craft, idx) => {
              const isFlipped = flippedCraft === craft.key;
              return (
                <ScrollReveal key={craft.key} delay={idx * 60}>
                  <button
                    type="button"
                    onClick={() =>
                      setFlippedCraft((prev) =>
                        prev === craft.key ? null : craft.key
                      )
                    }
                    aria-expanded={isFlipped}
                    className={`w-full h-full text-left p-6 rounded-card border transition-[background-color,color,border-color,box-shadow] duration-200 flex flex-col justify-between gap-4 shadow-warm ${isFlipped
                      ? 'bg-primary text-bg border-primary shadow-warm-lg'
                      : 'bg-bg text-ink border-line hover:border-primary/40'
                      }`}
                  >
                    {!isFlipped ? (
                      <>
                        <div className="space-y-3">
                          <div className="flex items-start justify-between gap-3">
                            <CraftCardIllustration craftKey={craft.key} />
                            <span className="px-2.5 py-1 rounded-pill bg-bg-alt border border-line text-[11px] font-semibold text-primary">
                              {craft.region}
                            </span>
                          </div>
                          <h3 className="font-display text-lg font-semibold text-primary">
                            {craft.name}
                          </h3>
                          <p className="text-xs sm:text-sm text-muted leading-relaxed">
                            {craft.summary}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-line flex items-center justify-between text-xs font-semibold text-accent">
                          <span>{c.howItsMadeLabel}</span>
                          <RotateCw className="w-4 h-4" />
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold uppercase tracking-wider text-highlight">
                              {c.howItsMadeLabel}
                            </span>
                            <Sparkles className="w-4 h-4 text-highlight" />
                          </div>
                          <h3 className="font-display text-lg font-semibold text-bg">
                            {craft.name}
                          </h3>
                          <ol className="space-y-2.5 pt-1">
                            {craft.steps.map((stepText, stepIdx) => (
                              <li
                                key={stepIdx}
                                className="flex items-start gap-2.5 text-xs sm:text-sm text-bg/90 leading-relaxed"
                              >
                                <span className="w-5 h-5 rounded-full bg-highlight text-ink font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                                  {formatNumber(stepIdx + 1, lang)}
                                </span>
                                <span>{stepText}</span>
                              </li>
                            ))}
                          </ol>
                        </div>

                        <div className="pt-3 border-t border-white/15 flex items-center justify-between text-xs font-semibold text-highlight">
                          <span>{c.flipBackLabel}</span>
                          <RotateCw className="w-4 h-4" />
                        </div>
                      </>
                    )}
                  </button>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FILTERABLE CRAFT GLOSSARY */}
      <section className="py-11 lg:py-[72px] max-w-content mx-auto px-4 md:px-6">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <span
            lang="en"
            className="font-english-body text-xs font-semibold uppercase tracking-widest text-secondary block"
          >
            {c.glossaryEyebrow}
          </span>
          <h2 className="heading-2">{c.glossaryTitle}</h2>
        </ScrollReveal>

        {/* Live Filter Chips */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {c.glossaryCategories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setGlossaryFilter(cat.key)}
              className={`min-h-[40px] px-4 py-1.5 rounded-pill text-xs sm:text-sm font-medium border transition ${glossaryFilter === cat.key
                ? 'bg-primary text-bg border-primary'
                : 'bg-bg border-line text-ink hover:border-primary'
                }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredGlossary.map((item, idx) => (
            <ScrollReveal key={item.term} delay={idx * 50}>
              <div className="h-full p-5 rounded-card bg-bg-alt/60 border border-line shadow-warm space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-primary">
                    {item.term}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-pill bg-bg border border-line text-[11px] font-medium text-muted shrink-0">
                    {item.origin}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-ink/85 leading-relaxed">
                  {item.def}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 5. TECHNIQUE IN MOTION: Animated SVG Loops with Play/Pause */}
      <section className="py-11 lg:py-[72px] bg-bg-alt/50 border-y border-line">
        <div className="max-w-content mx-auto px-4 md:px-6">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span
                lang="en"
                className="font-english-body text-xs font-semibold uppercase tracking-widest text-accent block mb-1"
              >
                {c.motionEyebrow}
              </span>
              <h2 className="heading-2">{c.motionTitle}</h2>
            </div>

            <button
              type="button"
              onClick={() => setIsMotionPlaying((prev) => !prev)}
              className="btn-secondary text-xs sm:text-sm self-start sm:self-auto"
            >
              {isMotionPlaying ? (
                <>
                  <Pause className="w-4 h-4" />
                  <span>{c.motionPause}</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>{c.motionPlay}</span>
                </>
              )}
            </button>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ScrollReveal>
              <div className="p-5 sm:p-6 rounded-card bg-bg border border-line shadow-warm space-y-3">
                <TechniqueMotionDemo type="kantha" isPlaying={isMotionPlaying} />
                <h3 className="font-display text-lg font-semibold text-primary">
                  {c.motionKanthaTitle}
                </h3>
                <p className="text-xs sm:text-sm text-muted leading-relaxed">
                  {c.motionKanthaDesc}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <div className="p-5 sm:p-6 rounded-card bg-bg border border-line shadow-warm space-y-3">
                <TechniqueMotionDemo type="loom" isPlaying={isMotionPlaying} />
                <h3 className="font-display text-lg font-semibold text-primary">
                  {c.motionLoomTitle}
                </h3>
                <p className="text-xs sm:text-sm text-muted leading-relaxed">
                  {c.motionLoomDesc}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* FULL SCROLL-DRIVEN "HOW IT'S MADE" SECTION (Part 3) */}
      <HowItIsMadeSection />

      {/* 6. AUTHENTICITY PROMISE (3 steps) + SPOT THE DIFFERENCE SLIDER */}
      <section className="py-11 lg:py-[72px] max-w-content mx-auto px-4 md:px-6 space-y-8">
        <ScrollReveal className="bg-bg-alt border border-line rounded-card p-6 sm:p-10 space-y-6">
          <div className="max-w-2xl space-y-2">
            <span
              lang="en"
              className="font-english-body text-xs font-semibold uppercase tracking-widest text-secondary block"
            >
              {c.authEyebrow}
            </span>
            <h2 className="heading-2">{c.authTitle}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {c.authSteps.map((step, idx) => {
              const IconComp = authIcons[idx] || CheckCircle2;
              return (
                <div
                  key={step.step}
                  className="p-5 rounded-card bg-bg border border-line space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-full bg-secondary/15 text-secondary flex items-center justify-center">
                      <IconComp className="w-5 h-5" strokeWidth={1.6} />
                    </div>
                    <span className="font-display text-2xl font-bold text-primary/25">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-primary">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <WeaveComparisonSlider c={c} />
        </ScrollReveal>

        {/* 7. COMMUNITY RESPECT NOTE */}
        <ScrollReveal>
          <div className="p-6 sm:p-8 rounded-card bg-primary text-bg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-12 h-12 rounded-full bg-highlight text-ink flex items-center justify-center shrink-0">
                <HeartHandshake className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-xl font-semibold text-highlight">
                  {c.respectTitle}
                </h3>
                <p className="text-xs sm:text-sm text-bg/85 leading-relaxed">
                  {c.respectDesc}
                </p>
              </div>
            </div>

            <Link to="/shop" className="btn-primary w-full md:w-auto shrink-0">
              <span>{t.common.shopTheCollection}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>
      </section>

      <PatternDivider variant="jamdani" />

      {/* 8. RELATED PRODUCTS: Horizontal Scroll Row with Region Filter Chips */}
      <section className="py-11 lg:py-[72px] max-w-content mx-auto px-4 md:px-6">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span
              lang="en"
              className="font-english-body text-xs font-semibold uppercase tracking-widest text-accent block mb-1"
            >
              {c.relatedEyebrow}
            </span>
            <h2 className="heading-2">{c.relatedTitle}</h2>
          </div>

          <Link to="/shop" className="link-turmeric text-sm">
            <span>{t.common.viewAllProducts}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </ScrollReveal>

        {/* Region Filter Chips */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-5 no-scrollbar">
          <button
            type="button"
            onClick={() => setRelatedRegion('all')}
            className={`min-h-[38px] px-4 py-1.5 rounded-pill text-xs sm:text-sm font-medium border shrink-0 transition ${relatedRegion === 'all'
              ? 'bg-primary text-bg border-primary'
              : 'bg-bg border-line text-ink hover:border-primary'
              }`}
          >
            {t.common.allRegions}
          </button>
          {CRAFT_REGIONS.map((region) => (
            <button
              key={region.slug}
              type="button"
              onClick={() => setRelatedRegion(region.slug)}
              className={`min-h-[38px] px-4 py-1.5 rounded-pill text-xs sm:text-sm font-medium border shrink-0 transition ${relatedRegion === region.slug
                ? 'bg-primary text-bg border-primary'
                : 'bg-bg border-line text-ink hover:border-primary'
                }`}
            >
              {region.regionName[lang]}
            </button>
          ))}
        </div>

        {/* Horizontal Scroll Row of 8 Products */}
        <div className="flex gap-4 overflow-x-auto snap-x pb-4 -mx-4 px-4 md:mx-0 md:px-0 no-scrollbar">
          {relatedProducts.map((product) => (
            <div
              key={product.id}
              className="snap-start shrink-0 w-[72vw] sm:w-[260px] lg:w-[275px]"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* 9. CLOSING CTA */}
      <section className="py-8 max-w-content mx-auto px-4 md:px-6">
        <ScrollReveal>
          <div className="p-7 sm:p-11 rounded-card bg-bg-alt border border-line text-center space-y-5 shadow-warm">
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-primary">
              {c.ctaTitle}
            </h2>
            <p className="text-muted text-sm sm:text-base max-w-xl mx-auto">
              {c.ctaSub}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
              <MagneticWrapper>
                <Link to="/shop" className="btn-primary w-full sm:w-auto">
                  <span>{c.ctaPrimary}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </MagneticWrapper>
              <Link to="/story" className="btn-secondary w-full sm:w-auto">
                {c.ctaSecondary}
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
