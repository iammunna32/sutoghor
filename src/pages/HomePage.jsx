import React, { useState, Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import {
  Hand,
  ShieldCheck,
  Truck,
  RotateCcw,
  ArrowRight,
  Star,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  SAMPLE_REVIEWS
} from '../data/products';
import { CATEGORY_LABELS, SECTION_HEADINGS } from '../data/translations';
import { HeroLoomIllustration } from '../components/Illustrations';
import { NeedleThreadAccents } from '../components/PatternDivider';
import { ProductCard } from '../components/ProductCard';
import { CraftMarqueeStrip } from '../components/Marquee';
import { CategoryArchGallery } from '../components/CategoryArchGallery';
import { GradientLastWord } from '../components/ShowcasePrimitives';
import { ScrollReveal, MagneticWrapper } from '../components/MotionPrimitives';
import { PageMeta } from '../components/PageMeta';

// Part 6: Lazy-load heavy below-the-fold homepage sections to keep initial JS small
const FestivalCoverflowCarousel = lazy(() =>
  import('../components/FestivalCoverflowCarousel').then((m) => ({
    default: m.FestivalCoverflowCarousel
  }))
);
const CompactProcessStrip = lazy(() =>
  import('../components/CompactProcessStrip').then((m) => ({
    default: m.CompactProcessStrip
  }))
);
const QuickAnswersSection = lazy(() =>
  import('../components/QuickAnswersSection').then((m) => ({
    default: m.QuickAnswersSection
  }))
);
const StyledByYouBento = lazy(() =>
  import('../components/StyledByYouBento').then((m) => ({
    default: m.StyledByYouBento
  }))
);

// Part 5: Hero background media config prepared for a future ambient loom video (no video loaded yet)
const HERO_MEDIA_CONFIG = {
  videoSrc: null,
  posterSrc: null,
  enableOnMobile: false
};

export function HomePage() {
  const { lang, t, addToast, cmsHomepage, isDraftPreview, products: PRODUCTS } = useStore();

  const isSectionVisible = (sectionId) => {
    const match = cmsHomepage?.sections?.find((s) => s.id === sectionId);
    return match ? match.visible !== false : true;
  };
  const heroCms = cmsHomepage?.hero;

  // Top Picks Filter Tab (Change 1: restored standard product grid)
  const [activePickTab, setActivePickTab] = useState('All');

  const topPickProducts = React.useMemo(() => {
    if (activePickTab === 'All') {
      return PRODUCTS.filter((p) => p.isTopPick).slice(0, 8);
    }
    return PRODUCTS.filter((p) => p.category === activePickTab).slice(0, 8);
  }, [activePickTab, PRODUCTS]);

  // Desktop-only subtle mouse parallax on Hero loom illustration
  const [heroParallax, setHeroParallax] = useState({ x: 0, y: 0 });

  const handleHeroMouseMove = (e) => {
    if (
      typeof window === 'undefined' ||
      window.innerWidth < 768 ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    setHeroParallax({ x, y });
  };

  // Testimonial slider index (Section 9)
  const [reviewIdx, setReviewIdx] = useState(0);

  // Launch list form (Section 11 — front-end validation only)
  const [launchName, setLaunchName] = useState('');
  const [launchEmail, setLaunchEmail] = useState('');
  const [launchSubmitted, setLaunchSubmitted] = useState(false);

  const handleLaunchSubmit = (e) => {
    e.preventDefault();
    if (!launchEmail.trim() || !launchEmail.includes('@')) return;
    setLaunchSubmitted(true);
    setLaunchName('');
    setLaunchEmail('');
    addToast(t.home.launchSuccess, 'success');
  };

  return (
    <div className="animate-page-fade">
      <PageMeta
        title={
          lang === 'bn'
            ? 'হাতে বোনা, গল্পে গাঁথা'
            : 'Woven by hand. Worn with a story.'
        }
        description={t.oneLinePitch}
      />

      {isDraftPreview && (
        <div className="bg-highlight text-ink text-xs font-semibold py-2 px-4 text-center border-b border-primary/20">
          Draft Preview Mode — viewing unpublished Website Content changes. Close this tab or click Publish in /admin.
        </div>
      )}

      {/* =====================================================================
          1. HERO (Dedicated background layer wired to CMS hero media config)
          ===================================================================== */}
      {isSectionVisible('hero') && (
      <section
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={() => setHeroParallax({ x: 0, y: 0 })}
        className="relative overflow-hidden py-8 md:py-10 lg:py-16"
      >
        <div
          aria-hidden="true"
          data-hero-bg-layer="true"
          data-video-ready={Boolean(heroCms?.videoSrc || HERO_MEDIA_CONFIG.videoSrc)}
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          {heroCms?.bgMode === 'video' && heroCms?.videoSrc && (
            <video
              src={heroCms.videoSrc}
              poster={heroCms.posterSrc || undefined}
              autoPlay
              muted
              loop
              playsInline
              className={`${
                heroCms.enableOnMobile ? 'block' : 'hidden md:block'
              } w-full h-full object-cover`}
              style={{ opacity: Math.max(0.1, (heroCms.overlayStrength || 20) / 100) }}
            />
          )}
          {/* Faint floating decorative paisley / leaf accents on desktop only (disabled on mobile, Part 6) */}
          <svg
            viewBox="0 0 120 120"
            className="hidden lg:block absolute top-10 left-4 w-28 h-28 opacity-[0.07] animate-slow-float"
          >
            <path
              d="M60 12 C88 26, 98 62, 76 92 C58 112, 26 98, 28 66 C30 38, 48 24, 60 12 Z"
              fill="#1F2A5C"
            />
            <circle cx="58" cy="66" r="12" fill="#E0A526" />
          </svg>
          <svg
            viewBox="0 0 100 100"
            className="hidden lg:block absolute bottom-10 right-6 w-24 h-24 opacity-[0.08] animate-slow-float"
            style={{ animationDelay: '2.5s' }}
          >
            <path d="M50 8 C74 30, 74 70, 50 92 C26 70, 26 30, 50 8 Z" fill="#3E6B4F" />
            <line x1="50" y1="16" x2="50" y2="84" stroke="#FAF5EA" strokeWidth="2" />
          </svg>
        </div>

        <div className="max-w-content mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
            {/* Illustration: first on mobile, right on desktop */}
            <div className="lg:col-span-6 order-1 lg:order-2 relative">
              <div
                className="relative mx-auto max-w-[340px] sm:max-w-[420px] animate-arch-float"
                style={{
                  transform: `translate3d(${heroParallax.x}px, ${heroParallax.y}px, 0)`,
                  transition: 'transform 220ms ease-out'
                }}
              >
                <HeroLoomIllustration />

                <div className="absolute top-4 left-1 sm:left-0 bg-bg/95 backdrop-blur-sm border border-line rounded-pill px-3 py-1.5 shadow-warm flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-primary max-w-[85%]">
                  <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                  <span className="truncate">{t.home.floatingTag1}</span>
                </div>

                <div className="absolute bottom-6 right-1 sm:right-0 bg-bg/95 backdrop-blur-sm border border-line rounded-pill px-3 py-1.5 shadow-warm flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-secondary max-w-[85%]">
                  <Sparkles className="w-3.5 h-3.5 text-highlight shrink-0" strokeWidth={1.75} />
                  <span className="truncate">{t.home.floatingTag2}</span>
                </div>
              </div>
            </div>

            {/* Text: second on mobile, left on desktop */}
            <div className="lg:col-span-6 order-2 lg:order-1 space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-pill bg-bg-alt border border-line text-xs font-semibold text-primary animate-line-reveal">
                <span className="w-2 h-2 rounded-full bg-highlight shrink-0" />
                <span>{t.home.eyebrow}</span>
              </div>

              {/* Bangla Headline revealing line by line */}
              <div className="space-y-1.5">
                <h1 lang="bn" className="heading-1 font-bangla-display text-primary">
                  <span className="block animate-line-reveal" style={{ animationDelay: '80ms' }}>
                    হাতে বোনা,
                  </span>
                  <span className="block animate-line-reveal" style={{ animationDelay: '180ms' }}>
                    গল্পে গাঁথা
                  </span>
                </h1>
                <p
                  lang="en"
                  className="font-english-display italic text-lg sm:text-2xl text-accent font-medium animate-line-reveal"
                  style={{ animationDelay: '280ms' }}
                >
                  {t.home.heroTitleEn}
                </p>
              </div>

              <p
                className="text-base sm:text-lg text-muted leading-relaxed max-w-xl animate-line-reveal"
                style={{ animationDelay: '340ms' }}
              >
                {lang === 'bn'
                  ? heroCms?.subheadBn || t.home.heroSubhead
                  : heroCms?.subheadEn || t.home.heroSubhead}
              </p>

              <div
                className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1 animate-line-reveal"
                style={{ animationDelay: '400ms' }}
              >
                <MagneticWrapper className="w-full sm:w-auto">
                  <Link to="/shop" className="btn-primary w-full sm:w-auto">
                    <span>{t.common.shopTheCollection}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                  </Link>
                </MagneticWrapper>
                <Link to="/crafts" className="btn-secondary w-full sm:w-auto">
                  <span>{t.common.exploreOurCrafts}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* =====================================================================
          2. MARQUEE STRIP (Indigo bg, cream text, 52px tall, right to left)
          ===================================================================== */}
      {isSectionVisible('marquee') && <CraftMarqueeStrip />}

      {/* =====================================================================
          3. TRUST STRIP (4 icons — 2x2 on mobile, 4-col on desktop)
          ===================================================================== */}
      <section aria-label="Brand promises" className="bg-bg-alt border-b border-line py-6 md:py-8">
        <div className="max-w-content mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {[
              { icon: Hand, title: t.home.trust1Title, desc: t.home.trust1Desc },
              { icon: ShieldCheck, title: t.home.trust2Title, desc: t.home.trust2Desc },
              { icon: Truck, title: t.home.trust3Title, desc: t.home.trust3Desc },
              { icon: RotateCcw, title: t.home.trust4Title, desc: t.home.trust4Desc }
            ].map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <ScrollReveal key={item.title} delay={idx * 60}>
                  <div className="min-w-0 h-full flex flex-col sm:flex-row items-start gap-2.5 sm:gap-3.5 p-3 sm:p-3.5 rounded-card bg-bg/80 border border-line/80">
                    <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <IconComponent className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-display text-sm sm:text-base font-semibold text-primary leading-snug">
                        {item.title}
                      </h2>
                      <p className="text-xs text-muted mt-0.5 leading-relaxed line-clamp-2 sm:line-clamp-none">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. SHOP BY CATEGORY — Arch Gallery Row (Change 3)
          ===================================================================== */}
      <CategoryArchGallery />

      <NeedleThreadAccents />

      {/* =====================================================================
          5. OUR TOP PICKS — Standard Product Grid
          ===================================================================== */}
      <section className="py-10 lg:py-16">
        <div className="max-w-content mx-auto px-4 md:px-6">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
            <div>
              <span
                lang="en"
                className="font-english-body text-xs font-semibold uppercase tracking-widest text-accent block mb-1"
              >
                {SECTION_HEADINGS.ourTopPicks.en}
              </span>
              <h2 lang="bn" className="heading-2 font-bangla-display">
                <GradientLastWord text={SECTION_HEADINGS.ourTopPicks.bn} />
              </h2>
              <p className="text-muted text-sm sm:text-base mt-1.5 max-w-xl">
                {t.home.ourTopPicksSub}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter top picks by category"
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
            >
              {['All', 'Sarees', 'Kantha', 'Accessories'].map((tab) => {
                const isActive = activePickTab === tab;
                return (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActivePickTab(tab)}
                    className={`min-h-[42px] px-4 py-2 rounded-pill border text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-[background-color,color,border-color,box-shadow] duration-200 ${isActive
                      ? 'bg-primary text-bg border-transparent shadow-warm'
                      : 'bg-bg-alt text-primary hover:bg-primary/10 border-line'
                      }`}
                  >
                    {CATEGORY_LABELS[tab]?.[lang] || tab}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          <div
            key={activePickTab}
            className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 xl:grid-cols-4 animate-page-fade"
          >
            {topPickProducts.map((product, idx) => (
              <ScrollReveal
                key={product.id}
                delay={(idx % 4) * 60}
                className="min-w-0"
              >
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link to="/shop" className="btn-secondary w-full sm:w-auto">
              <span>{t.common.viewAllProducts}</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. FESTIVAL EDIT — Coverflow Arch Carousel (lazy-loaded)
          ===================================================================== */}
      <div className="cv-auto">
        <Suspense fallback={<div className="min-h-[560px] bg-bg" />}>
          <FestivalCoverflowCarousel />
        </Suspense>
      </div>

      {/* =====================================================================
          7. COMPACT PROCESS STRIP — Homepage version (Part 2, lazy-loaded)
          ===================================================================== */}
      <div className="cv-auto">
        <Suspense fallback={<div className="min-h-[340px] bg-bg-alt/40" />}>
          <CompactProcessStrip />
        </Suspense>
      </div>

      {/* =====================================================================
          8. CUSTOMER VOICES (Keeps one quiet "Sample reviews" label)
          ===================================================================== */}
      <section className="py-10 lg:py-16 cv-auto">
        <div className="max-w-content mx-auto px-4 md:px-6">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span
                lang="en"
                className="font-english-body text-xs font-semibold uppercase tracking-widest text-accent block mb-1"
              >
                {SECTION_HEADINGS.customerVoices.en}
              </span>
              <h2 lang="bn" className="heading-2 font-bangla-display">
                {SECTION_HEADINGS.customerVoices.bn}
              </h2>
              <p className="text-xs text-muted mt-1">
                {t.common.sampleReviewsQuiet}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setReviewIdx(
                    (prev) =>
                      (prev - 1 + SAMPLE_REVIEWS.length) % SAMPLE_REVIEWS.length
                  )
                }
                aria-label="Previous review"
                className="w-11 h-11 rounded-full border border-line bg-bg hover:bg-primary hover:text-bg flex items-center justify-center transition"
              >
                <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() =>
                  setReviewIdx((prev) => (prev + 1) % SAMPLE_REVIEWS.length)
                }
                aria-label="Next review"
                className="w-11 h-11 rounded-full border border-line bg-bg hover:bg-primary hover:text-bg flex items-center justify-center transition"
              >
                <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SAMPLE_REVIEWS.map((rev, idx) => {
              const isSelected = idx === reviewIdx;
              return (
                <ScrollReveal key={rev.id} delay={idx * 60}>
                  <article
                    onClick={() => setReviewIdx(idx)}
                    className={`h-full cursor-pointer p-5 sm:p-6 rounded-card border transition-[background-color,border-color,opacity,box-shadow] duration-200 flex flex-col justify-between ${isSelected
                      ? 'bg-bg border-primary shadow-warm-lg'
                      : 'bg-bg-alt/50 border-line opacity-90 hover:opacity-100'
                      }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-1 text-highlight">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-current"
                            strokeWidth={1.5}
                          />
                        ))}
                      </div>

                      <blockquote className="font-tagline text-base text-ink leading-relaxed">
                        “{rev.quote[lang]}”
                      </blockquote>
                    </div>

                    <div className="pt-4 mt-4 border-t border-line flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-primary truncate">
                        {rev.reviewer[lang]}
                      </span>
                      <Link
                        to={`/product/${rev.productId}`}
                        className="text-accent font-medium hover:underline shrink-0"
                      >
                        {rev.productName[lang]} →
                      </Link>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. STYLED BY YOU — Lookbook Bento Mosaic (lazy-loaded)
          ===================================================================== */}
      <div className="cv-auto">
        <Suspense fallback={<div className="min-h-[520px] bg-bg" />}>
          <StyledByYouBento />
        </Suspense>
      </div>

      {/* =====================================================================
          10. QUICK ANSWERS FAQ PREVIEW (lazy-loaded)
          ===================================================================== */}
      <div className="cv-auto">
        <Suspense fallback={<div className="min-h-[320px] bg-bg-alt/40" />}>
          <QuickAnswersSection />
        </Suspense>
      </div>

      {/* =====================================================================
          11. JOIN THE LAUNCH LIST
          ===================================================================== */}
      <section className="py-10 lg:py-16 bg-bg-alt/75 border-t border-line cv-auto">
        <div className="max-w-content mx-auto px-4 md:px-6">
          <ScrollReveal>
            <div className="max-w-2xl mx-auto bg-bg border border-line rounded-card p-6 sm:p-9 shadow-warm text-center space-y-4">
              <span
                lang="en"
                className="inline-block px-3.5 py-1 rounded-pill bg-primary/10 text-primary text-xs font-semibold font-english-body"
              >
                {SECTION_HEADINGS.joinLaunchList.en}
              </span>

              <h2 lang="bn" className="heading-2 font-bangla-display">
                {SECTION_HEADINGS.joinLaunchList.bn}
              </h2>

              <p className="text-muted text-sm sm:text-base">
                {t.home.launchListSub}
              </p>

              {launchSubmitted ? (
                <div className="p-4 rounded-card bg-secondary/15 border border-secondary text-secondary text-sm font-medium flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>{t.home.launchSuccess}</span>
                </div>
              ) : (
                <form
                  onSubmit={handleLaunchSubmit}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-3 text-left pt-1"
                >
                  <div className="sm:col-span-4">
                    <label htmlFor="launch-name" className="sr-only">
                      {t.home.nameOptionalPlaceholder}
                    </label>
                    <input
                      id="launch-name"
                      type="text"
                      value={launchName}
                      onChange={(e) => setLaunchName(e.target.value)}
                      placeholder={t.home.nameOptionalPlaceholder}
                      className="w-full min-h-[46px] px-4 py-2.5 rounded-pill bg-bg-alt border border-line text-ink placeholder:text-muted focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="sm:col-span-5">
                    <label htmlFor="launch-email" className="sr-only">
                      {t.home.emailPlaceholder}
                    </label>
                    <input
                      id="launch-email"
                      type="email"
                      required
                      value={launchEmail}
                      onChange={(e) => setLaunchEmail(e.target.value)}
                      placeholder={t.home.emailPlaceholder}
                      className="w-full min-h-[46px] px-4 py-2.5 rounded-pill bg-bg-alt border border-line text-ink placeholder:text-muted focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <button type="submit" className="btn-primary w-full text-sm px-4">
                      {t.home.joinLaunchList}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
