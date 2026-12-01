import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/products';
import { SECTION_HEADINGS, formatNumber } from '../data/translations';
import { CategoryIllustration } from './Illustrations';
import { ScrollReveal } from './MotionPrimitives';
import { GradientLastWord, StitchArchFrame } from './ShowcasePrimitives';

const ARCH_THEMES = {
  sarees: { bg: '#E9DFCA', pattern: '#1F2A5C' },
  kantha: { bg: '#F2E2D0', pattern: '#B5472E' },
  'community-weaves': { bg: '#E3EBE4', pattern: '#3E6B4F' },
  accessories: { bg: '#F5E8C8', pattern: '#B5472E' },
  gifts: { bg: '#E6E2EE', pattern: '#1F2A5C' }
};

export function CategoryArchGallery() {
  const { lang, t, products: PRODUCTS } = useStore();
  const rowRef = useRef(null);
  const [isDrawn, setIsDrawn] = useState(false);

  // Trigger stitch border draw-in once when gallery enters view
  useEffect(() => {
    const el = rowRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsDrawn(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsDrawn(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-11 lg:py-[72px] bg-bg-alt/45">
      <div className="max-w-content mx-auto px-4 md:px-6">
        {/* Heading + Right-aligned short description + View all products */}
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-9">
          <div>
            <span
              lang="en"
              className="font-english-body text-xs font-semibold uppercase tracking-widest text-accent block mb-1"
            >
              {SECTION_HEADINGS.shopByCategory.en}
            </span>
            <h2 lang="bn" className="heading-2 font-bangla-display">
              <GradientLastWord text={SECTION_HEADINGS.shopByCategory.bn} />
            </h2>
          </div>

          <div className="flex flex-col lg:items-end gap-2 max-w-md lg:text-right">
            <p className="text-muted text-sm leading-relaxed">
              {t.home.archGalleryDesc}
            </p>
            <Link to="/shop" className="link-turmeric self-start lg:self-end">
              <span>{t.common.viewAllProducts}</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>
        </ScrollReveal>

        {/* Desktop: 5 evenly spaced centered Stitch Arches (200x300px)
            Mobile: Horizontal snap-scroll row (150x230px) with right-edge fade */}
        <div ref={rowRef} className="relative">
          <div className="flex lg:grid lg:grid-cols-5 gap-4 sm:gap-5 lg:gap-6 overflow-x-auto snap-x snap-mandatory pb-3 lg:pb-0 lg:overflow-visible no-scrollbar justify-start lg:justify-items-center">
            {CATEGORIES.map((cat, idx) => {
              const catCount = PRODUCTS.filter(
                (p) => p.categorySlug === cat.slug
              ).length;
              const theme = ARCH_THEMES[cat.slug] || ARCH_THEMES.sarees;

              return (
                <ScrollReveal
                  key={cat.slug}
                  delay={idx * 70}
                  className="snap-start shrink-0 w-[150px] sm:w-[172px] lg:w-full lg:max-w-[208px]"
                >
                  {/* Static hover wrapper -> inner animated arch */}
                  <div className="stitch-arch-shell group">
                    <Link
                      to={`/shop/${cat.slug}`}
                      className="stitch-arch-inner block text-center focus:outline-none"
                    >
                      <StitchArchFrame
                        bgColor={theme.bg}
                        patternAccent={theme.pattern}
                        isDrawn={isDrawn}
                        drawDelay={idx * 80}
                        className="w-[150px] h-[230px] sm:w-[172px] sm:h-[260px] lg:w-full lg:h-[300px] mx-auto"
                      >
                        <CategoryIllustration
                          type={cat.illustrationType}
                          className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                        />
                      </StitchArchFrame>

                      {/* Labels under each arch */}
                      <div className="mt-3.5 space-y-0.5 px-1">
                        <h3
                          lang="bn"
                          className="font-bangla-display text-lg sm:text-xl text-primary group-hover:text-accent transition-colors duration-200 leading-snug"
                        >
                          {cat.name.bn}
                        </h3>
                        <p
                          lang="en"
                          className="font-english-body text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-muted"
                        >
                          {cat.name.en}
                        </p>
                        <p className="text-xs text-muted/90 pt-0.5">
                          {formatNumber(catCount, lang)} {t.home.itemsLabel}
                        </p>
                      </div>
                    </Link>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Right-edge scroll fade hint on mobile & tablet */}
          <div
            aria-hidden="true"
            className="lg:hidden pointer-events-none absolute top-0 right-0 bottom-3 w-10 bg-gradient-to-l from-bg via-bg/70 to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
