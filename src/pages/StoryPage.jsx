import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  FileSignature,
  Scale,
  RotateCcw,
  ArrowRight,
  Check,
  X,
  RotateCw
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PageMeta } from '../components/PageMeta';
import { PatternDivider } from '../components/PatternDivider';
import {
  ScrollReveal,
  AnimatedCounter,
  MagneticWrapper
} from '../components/MotionPrimitives';
import { GradientLastWord } from '../components/ShowcasePrimitives';

const STORY_SECTIONS = [
  { id: 'story-hero', labelBn: 'সূচনা', labelEn: 'Intro' },
  { id: 'story-what-is', labelBn: 'সুতো ঘর মানে কী', labelEn: 'What Suto Ghor means' },
  { id: 'story-timeline', labelBn: 'পথচলা', labelEn: 'Journey' },
  { id: 'story-values', labelBn: 'মূল্যবোধ', labelEn: 'Values' },
  { id: 'story-promise', labelBn: 'অঙ্গীকার', labelEn: 'Promise' },
  { id: 'story-quote', labelBn: 'দর্শন', labelEn: 'Ethos' },
  { id: 'story-diff', labelBn: 'পার্থক্য', labelEn: 'Difference' },
  { id: 'story-stats', labelBn: 'সংখ্যায়', labelEn: 'Numbers' },
  { id: 'story-cta', labelBn: 'সংগ্রহ', labelEn: 'Explore' }
];

/* Animated Hero Warp & Weft SVG: vertical warp stays steady, horizontal weft weaves across on load */
function HeroWarpWeftSvg() {
  const warpXs = [36, 72, 108, 144, 180, 216, 252, 288];
  const weftYs = [46, 82, 118, 154, 190, 226];

  return (
    <svg
      viewBox="0 0 324 272"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto max-w-md mx-auto drop-shadow-sm"
      role="img"
      aria-label="Animated warp and weft loom illustration"
    >
      <rect
        x="10"
        y="10"
        width="304"
        height="252"
        rx="28"
        fill="#FAF5EA"
        stroke="#E3D8C3"
        strokeWidth="2"
      />
      {/* Top & bottom wooden loom beams */}
      <rect x="24" y="22" width="276" height="10" rx="5" fill="#1F2A5C" />
      <rect x="24" y="240" width="276" height="10" rx="5" fill="#1F2A5C" />

      {/* Steady vertical threads */}
      {warpXs.map((x, idx) => (
        <line
          key={`warp-${x}`}
          x1={x}
          y1="32"
          x2={x}
          y2="240"
          stroke={idx % 2 === 0 ? '#1F2A5C' : '#3E6B4F'}
          strokeWidth="3"
          strokeOpacity="0.65"
        />
      ))}

      {/* Horizontal threads weaving across on load */}
      {weftYs.map((y, idx) => (
        <line
          key={`weft-${y}`}
          x1="26"
          y1={y}
          x2="298"
          y2={y}
          stroke={idx % 2 === 0 ? '#B5472E' : '#E0A526'}
          strokeWidth="4.5"
          strokeLinecap="round"
          className="animate-weft-in"
          style={{ animationDelay: `${idx * 180}ms` }}
        />
      ))}

      {/* Woven intersection diamond dots */}
      {weftYs.map((y, rowIdx) =>
        warpXs.map((x, colIdx) =>
          (rowIdx + colIdx) % 2 === 0 ? (
            <rect
              key={`node-${x}-${y}`}
              x={x - 3.5}
              y={y - 3.5}
              width="7"
              height="7"
              rx="1.5"
              fill={rowIdx % 2 === 0 ? '#E0A526' : '#1F2A5C'}
              opacity="0.88"
            />
          ) : null
        )
      )}
    </svg>
  );
}

/* Interactive Thread Diagram: hover/tap threads to see how they meet */
function InteractiveWeaveSvg({ activeThread, setActiveThread }) {
  const warpXs = [45, 90, 135, 180, 225, 270];
  const weftYs = [45, 90, 135, 180];

  const warpOpacity =
    activeThread === 'weft' ? 0.22 : activeThread === 'warp' ? 1 : 0.85;
  const weftOpacity =
    activeThread === 'warp' ? 0.22 : activeThread === 'weft' ? 1 : 0.88;

  return (
    <svg
      viewBox="0 0 315 225"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
      role="img"
      aria-label="Interactive warp and weft thread crossing diagram"
    >
      <rect
        x="4"
        y="4"
        width="307"
        height="217"
        rx="20"
        fill="#FAF5EA"
        stroke="#E3D8C3"
        strokeWidth="1.5"
      />

      {/* Warp (vertical) clickable group */}
      <g
        className="cursor-pointer transition-opacity duration-300"
        style={{ opacity: warpOpacity }}
        onMouseEnter={() => setActiveThread('warp')}
        onClick={() =>
          setActiveThread((prev) => (prev === 'warp' ? 'both' : 'warp'))
        }
      >
        {warpXs.map((x) => (
          <g key={`i-warp-${x}`}>
            <line
              x1={x}
              y1="20"
              x2={x}
              y2="205"
              stroke="#1F2A5C"
              strokeWidth={activeThread === 'warp' ? '7' : '5'}
              strokeLinecap="round"
            />
            <line
              x1={x}
              y1="20"
              x2={x}
              y2="205"
              stroke="transparent"
              strokeWidth="18"
            />
          </g>
        ))}
      </g>

      {/* Weft (horizontal) clickable group */}
      <g
        className="cursor-pointer transition-opacity duration-300"
        style={{ opacity: weftOpacity }}
        onMouseEnter={() => setActiveThread('weft')}
        onClick={() =>
          setActiveThread((prev) => (prev === 'weft' ? 'both' : 'weft'))
        }
      >
        {weftYs.map((y) => (
          <g key={`i-weft-${y}`}>
            <line
              x1="22"
              y1={y}
              x2="293"
              y2={y}
              stroke="#B5472E"
              strokeWidth={activeThread === 'weft' ? '7' : '5'}
              strokeLinecap="round"
            />
            <line
              x1="22"
              y1={y}
              x2="293"
              y2={y}
              stroke="transparent"
              strokeWidth="18"
            />
          </g>
        ))}
      </g>

      {/* Over/under intersection highlights */}
      {weftYs.map((y, rIdx) =>
        warpXs.map((x, cIdx) => {
          const isOver = (rIdx + cIdx) % 2 === 0;
          return (
            <circle
              key={`cross-${x}-${y}`}
              cx={x}
              cy={y}
              r={activeThread === 'both' ? '4.5' : '3.5'}
              fill={isOver ? '#E0A526' : '#FAF5EA'}
              stroke={isOver ? '#1F2A5C' : '#B5472E'}
              strokeWidth="1.5"
            />
          );
        })
      )}
    </svg>
  );
}

/* Custom Inline SVG Illustration for Each Brand Value */
function ValueSvg({ type }) {
  if (type === 'honest') {
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16" fill="none">
        <circle cx="40" cy="40" r="34" fill="#F0E6D2" />
        <path
          d="M24 44C24 31 36 22 52 24C52 40 42 54 28 54C25.5 54 24 50 24 44Z"
          fill="#3E6B4F"
          fillOpacity="0.85"
        />
        <path
          d="M26 54L46 30"
          stroke="#FAF5EA"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="52" cy="52" r="8" fill="#E0A526" />
      </svg>
    );
  }
  if (type === 'fairpay') {
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16" fill="none">
        <circle cx="40" cy="40" r="34" fill="#F0E6D2" />
        <line
          x1="40"
          y1="20"
          x2="40"
          y2="58"
          stroke="#1F2A5C"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <line
          x1="22"
          y1="30"
          x2="58"
          y2="30"
          stroke="#1F2A5C"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path d="M18 46H32L25 32L18 46Z" fill="#B5472E" />
        <path d="M48 46H62L55 32L48 46Z" fill="#E0A526" />
        <rect x="28" y="56" width="24" height="5" rx="2.5" fill="#1F2A5C" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 80 80" className="w-16 h-16" fill="none">
      <circle cx="40" cy="40" r="34" fill="#F0E6D2" />
      <rect
        x="22"
        y="24"
        width="36"
        height="34"
        rx="8"
        fill="#1F2A5C"
      />
      <path
        d="M31 24V20C31 16 49 16 49 20V24"
        stroke="#B5472E"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M27 38H53M27 46H53"
        stroke="#E0A526"
        strokeWidth="2.5"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function StoryPage() {
  const { lang, t } = useStore();
  const s = t.story;

  const [activeSection, setActiveSection] = useState('story-hero');
  const [activeThread, setActiveThread] = useState('both');
  const [flippedValue, setFlippedValue] = useState(null);
  const [diffFocus, setDiffFocus] = useState('both'); // 'both' | 'typical' | 'brand'

  // Track active section for desktop sticky progress dots
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const elements = STORY_SECTIONS.map((sec) =>
      document.getElementById(sec.id)
    ).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const promiseIcons = [ShieldCheck, FileSignature, Scale, RotateCcw];

  return (
    <div className="animate-page-fade pb-14 relative">
      <PageMeta title={s.metaTitle} description={t.oneLinePitch} />

      {/* Desktop Sticky Mini Progress Dots */}
      <nav
        aria-label={lang === 'bn' ? 'পৃষ্ঠার অধ্যায়' : 'Story sections'}
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col gap-2.5 bg-bg/85 backdrop-blur-sm border border-line rounded-pill px-2 py-3 shadow-warm"
      >
        {STORY_SECTIONS.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              title={lang === 'bn' ? sec.labelBn : sec.labelEn}
              aria-label={lang === 'bn' ? sec.labelBn : sec.labelEn}
              aria-current={isActive ? 'true' : undefined}
              className="group relative flex items-center justify-center w-5 h-5"
            >
              <span
                className={`block rounded-full transition-[transform,background-color] duration-200 ${isActive
                  ? 'w-2.5 h-2.5 bg-accent scale-125 ring-4 ring-highlight/30'
                  : 'w-2.5 h-2.5 bg-primary/30 group-hover:bg-primary/70'
                  }`}
              />
            </a>
          );
        })}
      </nav>

      {/* 1. HERO: Bangla headline + English subtitle + animated warp & weft SVG */}
      <section
        id="story-hero"
        className="bg-bg-alt border-b border-line py-11 lg:py-[72px] overflow-hidden"
      >
        <div className="max-w-content mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span
              lang="en"
              className="font-english-body inline-block px-3.5 py-1 rounded-pill bg-primary/10 text-primary text-xs font-semibold tracking-wider uppercase"
            >
              {s.heroEyebrow}
            </span>
            <h1
              lang="bn"
              className="font-bangla-display text-3xl sm:text-5xl font-bold text-primary leading-[1.35]"
            >
              <GradientLastWord text={s.heroTitleBn} />
            </h1>
            <p
              lang="en"
              className="font-english-display text-lg sm:text-2xl text-accent font-medium"
            >
              {s.heroTitleEn}
            </p>
            <p className="text-ink/90 text-base sm:text-lg leading-relaxed max-w-2xl">
              {s.heroSubhead}
            </p>
          </div>

          <div className="lg:col-span-5">
            <HeroWarpWeftSvg />
          </div>
        </div>
      </section>

      {/* 2. WHAT IS SUTO GHOR? Interactive weave SVG */}
      <section
        id="story-what-is"
        className="py-11 lg:py-[72px] max-w-content mx-auto px-4 md:px-6"
      >
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span
                lang="en"
                className="font-english-body text-xs font-semibold uppercase tracking-widest text-accent block"
              >
                {s.whatIsEyebrow}
              </span>
              <h2 className="heading-2">{s.whatIsTitle}</h2>
              <p className="text-ink/90 text-sm sm:text-base leading-relaxed">
                {s.whatIsP1}
              </p>
              <p className="text-muted text-sm sm:text-base leading-relaxed">
                {s.whatIsP2}
              </p>

              {/* Interactive thread toggle buttons */}
              <div className="flex flex-wrap gap-2 pt-2">
                {[
                  { key: 'both', label: s.weaveBothBtn },
                  { key: 'warp', label: s.weaveWarpBtn },
                  { key: 'weft', label: s.weaveWeftBtn }
                ].map((btn) => (
                  <button
                    key={btn.key}
                    type="button"
                    onClick={() => setActiveThread(btn.key)}
                    className={`min-h-[40px] px-4 py-1.5 rounded-pill text-xs sm:text-sm font-medium border transition ${activeThread === btn.key
                      ? 'bg-primary text-bg border-primary'
                      : 'bg-bg border-line text-ink hover:border-primary'
                      }`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                className="p-5 sm:p-6 rounded-card bg-bg-alt/70 border border-line shadow-warm space-y-3"
                onMouseLeave={() => setActiveThread('both')}
              >
                <p className="text-xs font-medium text-muted text-center">
                  {s.weaveHint}
                </p>
                <InteractiveWeaveSvg
                  activeThread={activeThread}
                  setActiveThread={setActiveThread}
                />
                <p className="text-xs sm:text-sm font-medium text-primary text-center pt-1">
                  {s.weaveCaption}
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <PatternDivider variant="running-stitch" />

      {/* 3. VERTICAL ANIMATED STORY TIMELINE (5 honest plan milestones) */}
      <section
        id="story-timeline"
        className="py-11 lg:py-[72px] bg-bg-alt/40 border-y border-line"
      >
        <div className="max-w-content mx-auto px-4 md:px-6">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-10">
            <span
              lang="en"
              className="font-english-body text-xs font-semibold uppercase tracking-widest text-accent block mb-1"
            >
              {s.timelineEyebrow}
            </span>
            <h2 className="heading-2">{s.timelineTitle}</h2>
          </ScrollReveal>

          <div className="relative max-w-3xl mx-auto">
            {/* Vertical turmeric thread */}
            <div
              aria-hidden="true"
              className="absolute left-5 sm:left-1/2 top-2 bottom-2 w-0.5 bg-gradient-to-b from-highlight via-accent to-primary -translate-x-1/2"
            />

            <div className="space-y-6 sm:space-y-8">
              {s.milestones.map((item, idx) => {
                const isLeft = idx % 2 === 0;
                return (
                  <ScrollReveal key={item.step} delay={idx * 70}>
                    <div
                      className={`relative flex items-start gap-5 sm:gap-0 ${isLeft ? 'sm:flex-row' : 'sm:flex-row-reverse'
                        }`}
                    >
                      {/* Center knot */}
                      <div className="relative z-10 shrink-0 w-10 h-10 rounded-full bg-primary text-highlight border-4 border-bg flex items-center justify-center text-xs font-bold shadow-warm sm:absolute sm:left-1/2 sm:-translate-x-1/2">
                        {item.step}
                      </div>

                      {/* Card */}
                      <div
                        className={`flex-1 sm:w-[calc(50%-2.25rem)] sm:flex-none ${isLeft ? 'sm:pr-10' : 'sm:pl-10'
                          }`}
                      >
                        <div className="p-5 sm:p-6 rounded-card bg-bg border border-line shadow-warm space-y-2 hover:border-primary/40 transition">
                          <span className="inline-block px-2.5 py-0.5 rounded-pill bg-highlight/20 text-primary text-xs font-semibold">
                            {item.tag}
                          </span>
                          <h3 className="font-display text-lg sm:text-xl font-semibold text-primary">
                            {item.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-muted leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. THREE VALUES: Flip / Expand Cards on Hover or Tap */}
      <section
        id="story-values"
        className="py-11 lg:py-[72px] max-w-content mx-auto px-4 md:px-6"
      >
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-10">
          <span
            lang="en"
            className="font-english-body text-xs font-semibold uppercase tracking-widest text-accent block mb-1"
          >
            {s.valuesEyebrow}
          </span>
          <h2 className="heading-2">{s.valuesTitle}</h2>
          <p className="text-xs sm:text-sm text-muted mt-2">{s.valuesHint}</p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {s.values.map((val, idx) => {
            const isExpanded = flippedValue === val.key;
            return (
              <ScrollReveal key={val.key} delay={idx * 70}>
                <div
                  className="hover-card-shell h-full"
                  onMouseEnter={() => setFlippedValue(val.key)}
                  onMouseLeave={() => setFlippedValue(null)}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setFlippedValue((prev) =>
                        prev === val.key ? null : val.key
                      )
                    }
                    aria-expanded={isExpanded}
                    className={`hover-card-surface w-full h-full text-left p-6 sm:p-7 rounded-card border flex flex-col justify-between gap-4 shadow-warm ${isExpanded
                      ? 'bg-primary text-bg border-primary shadow-warm-lg'
                      : 'bg-bg-alt/65 text-ink border-line hover:border-primary/40'
                      }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <ValueSvg type={val.key} />
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-pill border ${isExpanded
                            ? 'bg-white/15 text-highlight border-transparent'
                            : 'bg-bg text-muted border-line'
                            }`}
                        >
                          <RotateCw className="w-3 h-3" />
                          <span>{val.enTitle}</span>
                        </span>
                      </div>

                      <h3
                        className={`font-display text-xl font-semibold ${isExpanded ? 'text-highlight' : 'text-primary'
                          }`}
                      >
                        {val.title}
                      </h3>

                      <p
                        className={`text-sm leading-relaxed ${isExpanded ? 'text-bg/90' : 'text-muted'
                          }`}
                      >
                        {isExpanded ? val.promise : val.short}
                      </p>
                    </div>

                    <div
                      className={`text-xs font-semibold pt-3 border-t ${isExpanded
                        ? 'border-white/15 text-highlight'
                        : 'border-line text-accent'
                        }`}
                    >
                      {isExpanded
                        ? lang === 'bn'
                          ? 'আমাদের প্রতিশ্রুতি ✓'
                          : 'Our commitment ✓'
                        : lang === 'bn'
                          ? 'পূর্ণ প্রতিশ্রুতি পড়ুন →'
                          : 'Read full promise →'}
                    </div>
                  </button>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* 5. OUR PROMISE TO YOU (4 Icon Blocks) */}
      <section
        id="story-promise"
        className="py-11 lg:py-[72px] bg-bg-alt/55 border-y border-line"
      >
        <div className="max-w-content mx-auto px-4 md:px-6">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-10">
            <span
              lang="en"
              className="font-english-body text-xs font-semibold uppercase tracking-widest text-secondary block mb-1"
            >
              {s.promiseEyebrow}
            </span>
            <h2 className="heading-2">{s.promiseTitle}</h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {s.promises.map((item, idx) => {
              const IconComp = promiseIcons[idx] || ShieldCheck;
              return (
                <ScrollReveal key={item.title} delay={idx * 60}>
                  <div className="h-full p-5 sm:p-6 rounded-card bg-bg border border-line shadow-warm space-y-3">
                    <div className="w-11 h-11 rounded-full bg-secondary/15 text-secondary flex items-center justify-center">
                      <IconComp className="w-5 h-5" strokeWidth={1.6} />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-primary">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. FULL-WIDTH QUOTE BAND on Jamdani Pattern Background */}
      <section
        id="story-quote"
        className="relative py-14 lg:py-20 bg-primary text-bg overflow-hidden"
      >
        {/* Subtle Jamdani diamond lattice background */}
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full opacity-[0.09] pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="story-jamdani-pattern"
              width="56"
              height="56"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M28 4L52 28L28 52L4 28Z"
                fill="none"
                stroke="#E0A526"
                strokeWidth="1.5"
              />
              <circle cx="28" cy="28" r="3" fill="#E0A526" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#story-jamdani-pattern)" />
        </svg>

        <ScrollReveal className="relative z-10 max-w-3xl mx-auto px-4 md:px-6 text-center space-y-4">
          <blockquote className="font-display text-xl sm:text-3xl font-semibold text-bg leading-relaxed">
            {s.quoteText}
          </blockquote>
          <p className="text-xs sm:text-sm font-semibold text-highlight tracking-wide">
            {s.quoteAttribution}
          </p>
        </ScrollReveal>
      </section>

      {/* 7. WHAT MAKES US DIFFERENT: Interactive Comparison */}
      <section
        id="story-diff"
        className="py-11 lg:py-[72px] max-w-content mx-auto px-4 md:px-6"
      >
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-8 space-y-3">
          <span
            lang="en"
            className="font-english-body text-xs font-semibold uppercase tracking-widest text-accent block"
          >
            {s.diffEyebrow}
          </span>
          <h2 className="heading-2">{s.diffTitle}</h2>

          {/* Interactive filter toggle */}
          <div className="inline-flex p-1 rounded-pill bg-bg-alt border border-line gap-1 mt-2">
            {[
              {
                key: 'both',
                label: lang === 'bn' ? 'পাশাপাশি দেখুন' : 'Side by side'
              },
              { key: 'typical', label: s.diffTypicalLabel },
              { key: 'brand', label: s.diffBrandLabel }
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setDiffFocus(tab.key)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-pill text-xs sm:text-sm font-medium transition ${diffFocus === tab.key
                  ? 'bg-primary text-bg shadow-sm'
                  : 'text-muted hover:text-primary'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="space-y-4 max-w-4xl mx-auto">
          {s.diffRows.map((row, idx) => (
            <ScrollReveal key={row.topic} delay={idx * 60}>
              <div className="rounded-card border border-line bg-bg overflow-hidden shadow-warm">
                <div className="px-5 py-2.5 bg-bg-alt border-b border-line text-xs font-semibold text-primary uppercase tracking-wider">
                  {row.topic}
                </div>
                <div
                  className={`grid grid-cols-1 ${diffFocus === 'both' ? 'md:grid-cols-2' : ''
                    } divide-y md:divide-y-0 md:divide-x divide-line`}
                >
                  {(diffFocus === 'both' || diffFocus === 'typical') && (
                    <div className="p-5 flex items-start gap-3 bg-bg">
                      <span className="w-6 h-6 rounded-full bg-muted/15 text-muted flex items-center justify-center shrink-0 mt-0.5">
                        <X className="w-3.5 h-3.5" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-muted mb-1">
                          {s.diffTypicalLabel}
                        </p>
                        <p className="text-sm text-muted leading-relaxed">
                          {row.typical}
                        </p>
                      </div>
                    </div>
                  )}

                  {(diffFocus === 'both' || diffFocus === 'brand') && (
                    <div className="p-5 flex items-start gap-3 bg-secondary/[0.06]">
                      <span className="w-6 h-6 rounded-full bg-secondary text-bg flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-secondary mb-1">
                          {s.diffBrandLabel}
                        </p>
                        <p className="text-sm text-ink font-medium leading-relaxed">
                          {row.brand}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 8. STATS ROW WITH ANIMATED COUNTERS */}
      <section
        id="story-stats"
        className="py-10 lg:py-14 bg-bg-alt border-y border-line"
      >
        <div className="max-w-content mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {s.stats.map((st, idx) => (
              <ScrollReveal key={st.label} delay={idx * 60}>
                <div className="p-5 sm:p-6 rounded-card bg-bg border border-line text-center shadow-warm">
                  <div className="font-display text-3xl sm:text-4xl font-bold text-primary">
                    <AnimatedCounter
                      value={st.value}
                      suffix={st.suffix}
                      lang={lang}
                    />
                  </div>
                  <p className="text-xs sm:text-sm text-muted mt-1.5 font-medium">
                    {st.label}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CLOSING CTA: "Find your piece" */}
      <section
        id="story-cta"
        className="py-11 lg:py-[72px] max-w-content mx-auto px-4 md:px-6"
      >
        <ScrollReveal>
          <div className="p-7 sm:p-11 rounded-card bg-primary text-bg text-center space-y-5 shadow-warm-lg">
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-bg">
              {s.ctaTitle}
            </h2>
            <p className="text-bg/85 text-sm sm:text-base max-w-xl mx-auto">
              {s.ctaSub}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
              <MagneticWrapper>
                <Link to="/shop" className="btn-primary w-full sm:w-auto">
                  <span>{s.ctaPrimary}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </MagneticWrapper>
              <Link
                to="/crafts"
                className="min-h-[46px] px-6 py-3 rounded-pill border border-white/30 text-bg hover:bg-white/10 text-sm font-medium inline-flex items-center justify-center w-full sm:w-auto transition"
              >
                {s.ctaSecondary}
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
