import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { AnimatedCounter, ScrollReveal } from './MotionPrimitives';

const PROCESS_STEPS = [
  {
    key: 'spin',
    num: '01',
    bnTitle: 'সুতা কাটা',
    enTitle: 'Spin',
    desc: {
      bn: 'খাঁটি সুতি, মালবেরি রেশম ও প্রাকৃতিক মুর্তা বেত হাতে বাছাই করে চরকা ও নলিতে পেঁচানো হয়। প্রতিটি সুতার টান ও মিহিত্ব পরীক্ষা করে তবেই বুননের জন্য প্রস্তুত করা হয়।',
      en: 'Combed cotton, hand-reeled mulberry silk, and wetland murta cane are sorted and wound onto bobbins by hand. Each yarn is checked for evenness and strength before reaching the loom.'
    },
    fact: {
      bn: 'প্রাকৃতিক সুতি, সিল্ক ও বেত',
      en: 'Natural yarns & cane'
    }
  },
  {
    key: 'dye',
    num: '02',
    bnTitle: 'রং করা',
    enTitle: 'Dye',
    desc: {
      bn: 'নীল, ম্যাডার টেরাকোটা, কাঁচা হলুদ ও পাতা-সবুজ রঙে ছোট পাত্রে সুতা রাঙানো হয়। এরপর রোদ ও বাতাসে ছায়ার ভেতর শুকিয়ে রঙের স্থায়িত্ব নিশ্চিত করা হয়।',
      en: 'Yarns are bathed in small vats of indigo, madder terracotta, turmeric, and leaf-green tones. Skeins are then shade-dried in open courtyards so natural colors stay deep and calm.'
    },
    fact: {
      bn: 'প্রাকৃতিক রঙের ছোঁয়া',
      en: 'Natural dyes'
    }
  },
  {
    key: 'weave',
    num: '03',
    bnTitle: 'বোনা',
    enTitle: 'Weave',
    desc: {
      bn: 'টাঙ্গাইল, রাজশাহী ও পার্বত্য অঞ্চলের গর্ত-তাঁত এবং কোমর তাঁতে মাকু চালিয়ে তানা ও পোড়েন বোনা হয়। একটি শাড়ি বা স্টোল বুনতে ধৈর্য ধরে ৬ থেকে ৪০ ঘণ্টা সময় লাগে।',
      en: 'Artisan groups throw the wooden shuttle across pit looms and backstrap looms in Tangail, Rajshahi, and the hill districts. Depending on weave density, a single piece takes 6 to 40 hours.'
    },
    fact: {
      bn: 'প্রতি পণ্যে ৬ থেকে ৪০ ঘণ্টা',
      en: '6 to 40 hours per piece'
    }
  },
  {
    key: 'stitch',
    num: '04',
    bnTitle: 'সেলাই',
    enTitle: 'Stitch',
    desc: {
      bn: 'যশোরের উঠান-কর্মশালায় শিল্পীরা সারিবদ্ধ কাঁথা ফোঁড় তুলে কাপড়ে নরম ঢেউ ও নকশা ফুটিয়ে তোলেন। প্রতিটি ফোঁড় কাপড়কে আরও মজবুত ও আরামদায়ক করে তোলে।',
      en: 'In Jessore courtyard workshops, stitchers guide needles through layered cotton to build flowing lahari wave and lotus motifs. Every line of running stitch adds warmth, texture, and durability.'
    },
    fact: {
      bn: 'হাতে যাচাইকৃত ফোঁড়',
      en: 'Checked by hand'
    }
  },
  {
    key: 'pack',
    num: '05',
    bnTitle: 'মোড়ক',
    enTitle: 'Pack',
    desc: {
      bn: 'চূড়ান্ত মান যাচাই শেষে প্রতিটি পণ্য অব্লিচড সুতি কাপড়ের পুনর্ব্যবহারযোগ্য থলেতে ভাঁজ করা হয়। ভেতরে যুক্ত থাকে অঞ্চল ও কাজের সময় লেখা স্বাক্ষরিত কারুশিল্প কার্ড।',
      en: 'After final hand inspection, each piece is folded into a reusable unbleached cotton wrap with a handloom ribbon. Inside sits a signed craft card noting its region, technique, and crafting hours.'
    },
    fact: {
      bn: 'ভেতরে স্বাক্ষরিত কারুশিল্প কার্ড',
      en: 'Signed craft card inside'
    }
  }
];

function AnimatedStepArtwork({ stepKey, idPrefix = 'desk' }) {
  return (
    <svg
      viewBox="0 0 360 360"
      className="w-full h-full max-w-[300px] max-h-[300px] mx-auto select-none"
      role="img"
      aria-label={`Animated craft illustration for ${stepKey}`}
    >
      <defs>
        <pattern
          id={`procPat_${idPrefix}_${stepKey}`}
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <polygon
            points="12,2 22,12 12,22 2,12"
            fill="none"
            stroke="#1F2A5C"
            strokeWidth="0.8"
            opacity="0.09"
          />
        </pattern>
      </defs>
      <rect width="360" height="360" fill="transparent" />
      <circle
        cx="180"
        cy="180"
        r="144"
        fill="#FAF5EA"
        stroke="#E3D8C3"
        strokeWidth="1.5"
      />
      <circle cx="180" cy="180" r="134" fill={`url(#procPat_${idPrefix}_${stepKey})`} />

      {/* 1. SPIN: Charkha wheel turning + thread drawing to bobbin */}
      {stepKey === 'spin' && (
        <g>
          <rect x="64" y="242" width="232" height="16" rx="8" fill="#1F2A5C" />
          <g className="animate-wheel-spin">
            <circle cx="132" cy="176" r="54" fill="none" stroke="#1F2A5C" strokeWidth="5" />
            <circle cx="132" cy="176" r="10" fill="#B5472E" />
            <line x1="132" y1="122" x2="132" y2="230" stroke="#1F2A5C" strokeWidth="2.5" />
            <line x1="78" y1="176" x2="186" y2="176" stroke="#1F2A5C" strokeWidth="2.5" />
            <line x1="94" y1="138" x2="170" y2="214" stroke="#E0A526" strokeWidth="2" />
            <line x1="170" y1="138" x2="94" y2="214" stroke="#E0A526" strokeWidth="2" />
          </g>
          <path
            d="M145 126 L254 162"
            stroke="#E0A526"
            strokeWidth="3"
            strokeLinecap="round"
            className="animate-stitch-run"
          />
          <rect x="246" y="148" width="24" height="68" rx="10" fill="#B5472E" stroke="#1F2A5C" strokeWidth="2" />
          <line x1="258" y1="132" x2="258" y2="242" stroke="#1F2A5C" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}

      {/* 2. DYE: Yarn dipping into vat + natural color changing */}
      {stepKey === 'dye' && (
        <g>
          <g className="animate-dye-dip">
            <line x1="95" y1="74" x2="265" y2="74" stroke="#1F2A5C" strokeWidth="6" strokeLinecap="round" />
            <path
              d="M148 74 V168 C148 184 176 184 176 168 V74"
              fill="none"
              stroke="#E0A526"
              strokeWidth="10"
              strokeLinecap="round"
              className="animate-dye-color"
            />
            <path
              d="M184 74 V178 C184 194 212 194 212 178 V74"
              fill="none"
              stroke="#B5472E"
              strokeWidth="10"
              strokeLinecap="round"
            />
          </g>
          <path d="M98 180 H262 L246 266 C244 276 232 282 180 282 C128 282 116 276 114 266 L98 180Z" fill="#1F2A5C" />
          <ellipse cx="180" cy="180" rx="82" ry="14" fill="#3E6B4F" stroke="#E0A526" strokeWidth="2.5" />
          <path d="M126 220 Q180 206 234 220" fill="none" stroke="#E0A526" strokeWidth="3" opacity="0.85" />
        </g>
      )}

      {/* 3. WEAVE: Shuttle crossing loom + woven cloth growing */}
      {stepKey === 'weave' && (
        <g>
          <rect x="86" y="88" width="188" height="14" rx="7" fill="#1F2A5C" />
          <rect x="86" y="264" width="188" height="14" rx="7" fill="#1F2A5C" />
          {[106, 130, 154, 178, 202, 226, 250].map((x, idx) => (
            <line
              key={x}
              x1={x}
              y1="102"
              x2={x}
              y2="264"
              stroke={idx % 2 === 0 ? '#1F2A5C' : '#E0A526'}
              strokeWidth="2.6"
              opacity="0.75"
            />
          ))}
          <g className="animate-cloth-grow">
            <rect x="96" y="182" width="168" height="82" rx="4" fill="#B5472E" opacity="0.92" />
            <rect x="96" y="216" width="168" height="16" fill="#E0A526" />
            <path
              d="M104 202 L120 194 L136 202 L152 194 L168 202 L184 194 L200 202 L216 194 L232 202 L248 194"
              fill="none"
              stroke="#FAF5EA"
              strokeWidth="2.2"
            />
          </g>
          <g className="animate-shuttle-glide">
            <path d="M132 154 C152 138 208 138 228 154 C208 170 152 170 132 154Z" fill="#B5472E" stroke="#1F2A5C" strokeWidth="2.2" />
            <rect x="164" y="149" width="32" height="10" rx="5" fill="#E0A526" />
          </g>
        </g>
      )}

      {/* 4. STITCH: Needle gliding + running stitches drawing across fabric */}
      {stepKey === 'stitch' && (
        <g>
          <rect x="76" y="106" width="208" height="152" rx="14" fill="#F0E6D2" stroke="#1F2A5C" strokeWidth="2" />
          <path
            d="M96 146 Q138 128 180 146 T264 146"
            fill="none"
            stroke="#B5472E"
            strokeWidth="3.5"
            strokeLinecap="round"
            className="animate-stitch-run"
          />
          <path
            d="M96 184 Q138 166 180 184 T264 184"
            fill="none"
            stroke="#1F2A5C"
            strokeWidth="3.2"
            strokeLinecap="round"
            className="animate-stitch-run"
            style={{ animationDelay: '0.6s' }}
          />
          <path
            d="M96 222 Q138 204 180 222 T264 222"
            fill="none"
            stroke="#3E6B4F"
            strokeWidth="3.2"
            strokeLinecap="round"
            className="animate-stitch-run"
            style={{ animationDelay: '1.2s' }}
          />
          <g className="animate-needle-glide">
            <path d="M0 6 L64 3 L0 0 Z" fill="#1F2A5C" />
            <ellipse cx="9" cy="3" rx="3" ry="1.2" fill="#FAF5EA" />
          </g>
        </g>
      )}

      {/* 5. PACK: Box lid closing with ribbon & signed craft card */}
      {stepKey === 'pack' && (
        <g>
          <rect x="92" y="144" width="176" height="118" rx="14" fill="#B5472E" />
          <rect x="168" y="144" width="24" height="118" fill="#E0A526" />
          <rect x="92" y="190" width="176" height="20" fill="#E0A526" opacity="0.92" />
          {/* Animated Closing Lid + Ribbon Bow */}
          <g className="animate-lid-close">
            <rect x="84" y="116" width="192" height="32" rx="9" fill="#1F2A5C" />
            <rect x="168" y="116" width="24" height="32" fill="#E0A526" />
            <path d="M180 116 C148 84 124 102 168 116 Z" fill="#E0A526" />
            <path d="M180 116 C212 84 236 102 192 116 Z" fill="#E0A526" />
          </g>
          {/* Signed Craft Card */}
          <g className="animate-thread-drift">
            <rect x="198" y="156" width="58" height="34" rx="6" fill="#FAF5EA" stroke="#1F2A5C" strokeWidth="1.8" transform="rotate(8 227 173)" />
            <circle cx="209" cy="170" r="3" fill="#3E6B4F" />
            <line x1="217" y1="170" x2="244" y2="173" stroke="#1F2A5C" strokeWidth="2" strokeLinecap="round" />
            <line x1="215" y1="178" x2="238" y2="181" stroke="#B5472E" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        </g>
      )}
    </svg>
  );
}

export function HowItIsMadeSection() {
  const { lang } = useStore();
  const [activeIdx, setActiveIdx] = useState(0);
  const [sectionInView, setSectionInView] = useState(true);
  const sectionRef = useRef(null);
  const stepRefs = useRef([]);

  // Pause CSS animations when section is off-screen (Part 3)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => setSectionInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-step-idx'));
            if (!Number.isNaN(idx)) {
              setActiveIdx(idx);
            }
          }
        });
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: 0 }
    );

    stepRefs.current.forEach((node) => {
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, []);

  const scrollToStep = (idx) => {
    setActiveIdx(idx);
    const node = stepRefs.current[idx];
    if (node) {
      node.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const activeStep = PROCESS_STEPS[activeIdx] || PROCESS_STEPS[0];
  const progressScale = (activeIdx + 1) / PROCESS_STEPS.length;

  return (
    <section
      id="how-its-made"
      ref={sectionRef}
      className={`scroll-mt-24 py-10 lg:py-16 ${!sectionInView ? 'animations-paused' : ''
        }`}
    >
      <div className="max-w-content mx-auto px-4 md:px-6 space-y-10">
        {/* Heading */}
        <ScrollReveal className="max-w-2xl">
          <span
            lang="en"
            className="font-english-body text-xs font-semibold uppercase tracking-widest text-accent block mb-1"
          >
            From thread to parcel
          </span>
          <h2 lang="bn" className="heading-2 font-bangla-display">
            কীভাবে তৈরি হয়
          </h2>
          <p className="text-muted text-sm sm:text-base mt-1.5">
            {lang === 'bn'
              ? 'সুতা বাছাই থেকে শুরু করে আপনার হাতে পৌঁছানো পর্যন্ত প্রতিটি ধাপ যত্নে ও হাতে সম্পন্ন হয়।'
              : 'From raw yarn to a cotton-wrapped parcel with a signed craft card, every stage is guided by hand.'}
          </p>
        </ScrollReveal>

        {/* DESKTOP (1024px+): Two-Column Sticky Storytelling Layout */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Truly Sticky Illustration Panel (stays pinned through all 5 steps) */}
          <div
            className="lg:col-span-5 sticky top-[96px] self-start flex flex-col justify-center"
            style={{ maxHeight: 'calc(100vh - 128px)' }}
          >
            <div
              className="bg-bg-alt border border-line rounded-t-[160px] rounded-b-card p-6 xl:p-8 shadow-warm-lg flex flex-col items-center justify-center text-center gap-3 overflow-hidden"
              style={{ maxHeight: 'calc(100vh - 128px)' }}
            >
              {/* Layered 300ms opacity crossfade across all 5 step artworks */}
              <div
                className="relative w-full aspect-square flex items-center justify-center shrink"
                style={{
                  maxWidth: 'min(300px, calc(100vh - 300px))',
                  maxHeight: 'min(300px, calc(100vh - 300px))',
                  minHeight: '180px'
                }}
              >
                {PROCESS_STEPS.map((step, idx) => (
                  <div
                    key={step.key}
                    aria-hidden={idx !== activeIdx}
                    className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${idx === activeIdx
                      ? 'opacity-100 pointer-events-auto'
                      : 'opacity-0 pointer-events-none'
                      }`}
                  >
                    <AnimatedStepArtwork stepKey={step.key} idPrefix="desk" />
                  </div>
                ))}
              </div>

              {/* Caption + Quick Step Dots */}
              <div className="space-y-1.5 shrink-0">
                <span className="inline-block px-3 py-1 rounded-pill bg-primary text-highlight text-xs font-semibold">
                  {activeStep.fact[lang]}
                </span>
                <p
                  lang="bn"
                  className="font-bangla-display text-xl xl:text-2xl text-primary pt-0.5"
                >
                  {activeStep.bnTitle}{' '}
                  <span
                    lang="en"
                    className="font-english-body text-sm text-muted font-medium"
                  >
                    · {activeStep.enTitle}
                  </span>
                </p>

                {/* Interactive step progress dots */}
                <div className="flex items-center justify-center gap-2 pt-1.5">
                  {PROCESS_STEPS.map((step, idx) => (
                    <button
                      key={step.key}
                      type="button"
                      onClick={() => scrollToStep(idx)}
                      aria-label={`${step.num} ${step.enTitle}`}
                      aria-current={idx === activeIdx ? 'step' : undefined}
                      className="p-1 focus:outline-none"
                    >
                      <span
                        className={`block rounded-full transition-[transform,background-color] duration-200 ${idx === activeIdx
                          ? 'w-2.5 h-2.5 bg-accent scale-110'
                          : idx < activeIdx
                            ? 'w-2 h-2 bg-highlight'
                            : 'w-2 h-2 bg-primary/25 hover:bg-primary/50'
                          }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Scrolling Step Blocks (each 70vh tall, centered vertically) */}
          <div className="lg:col-span-7 relative pl-10">
            {/* Background thread line */}
            <div
              aria-hidden="true"
              className="absolute left-3.5 top-10 bottom-10 w-[3px] bg-line rounded-full"
            />
            {/* Synchronized filling turmeric thread line (scaleY only, no height reflow) */}
            <div
              aria-hidden="true"
              className="absolute left-3.5 top-10 bottom-10 w-[3px] bg-highlight rounded-full origin-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `scaleY(${progressScale})` }}
            />

            <div>
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === activeIdx;
                const isPassed = idx <= activeIdx;
                return (
                  <div
                    key={step.key}
                    ref={(el) => (stepRefs.current[idx] = el)}
                    data-step-idx={idx}
                    className="min-h-[55vh] flex items-center py-5 relative"
                  >
                    {/* Clickable thread knot on the vertical line */}
                    <button
                      type="button"
                      onClick={() => scrollToStep(idx)}
                      aria-label={`Jump to step ${step.num}: ${step.enTitle}`}
                      className={`absolute -left-[35px] top-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-2 transition-[transform,background-color,border-color] duration-300 flex items-center justify-center ${isActive
                        ? 'bg-accent border-primary scale-125'
                        : isPassed
                          ? 'bg-highlight border-primary'
                          : 'bg-bg border-line hover:border-primary/60'
                        }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-bg" />
                    </button>

                    <article
                      onClick={() => scrollToStep(idx)}
                      className={`w-full cursor-pointer p-6 xl:p-7 rounded-card border transition-[opacity,border-color,background-color,box-shadow] duration-300 ${isActive
                        ? 'bg-bg border-primary shadow-warm-lg opacity-100'
                        : 'bg-bg-alt/40 border-line opacity-50 hover:opacity-80'
                        }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1">
                          <span
                            lang="en"
                            className="font-english-body text-xs font-semibold uppercase tracking-widest text-accent"
                          >
                            {step.enTitle}
                          </span>
                          <h3 lang="bn" className="heading-3 font-bangla-display">
                            {step.bnTitle}
                          </h3>
                        </div>

                        <span
                          aria-hidden="true"
                          className="font-english-display text-4xl font-bold leading-none select-none"
                          style={{
                            WebkitTextStroke: isActive
                              ? '1.5px #1F2A5C'
                              : '1.2px #B5A99A',
                            color: 'transparent'
                          }}
                        >
                          {step.num}
                        </span>
                      </div>

                      <p className="text-sm xl:text-base text-ink/90 leading-relaxed mt-3">
                        {step.desc[lang]}
                      </p>

                      <div className="mt-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-bg-alt border border-line text-xs font-semibold text-secondary">
                          <Sparkles className="w-3.5 h-3.5 text-highlight" />
                          <span>{step.fact[lang]}</span>
                        </span>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* MOBILE & TABLET (<1024px): No sticky panel; each card has its own illustration at the top */}
        <div className="lg:hidden relative pl-7 space-y-5">
          <div
            aria-hidden="true"
            className="absolute left-2.5 top-4 bottom-4 w-[2.5px] bg-line rounded-full"
          />
          <div
            aria-hidden="true"
            className="absolute left-2.5 top-4 bottom-4 w-[2.5px] bg-highlight/80 rounded-full"
          />

          {PROCESS_STEPS.map((step, idx) => (
            <ScrollReveal key={step.key} delay={idx * 60}>
              <article className="relative bg-bg border border-line rounded-card p-4 sm:p-5 shadow-warm space-y-3">
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-6 w-4 h-4 rounded-full bg-highlight border-2 border-primary"
                />

                <div className="w-full max-w-[180px] mx-auto">
                  <AnimatedStepArtwork stepKey={step.key} idPrefix="mob" />
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span
                      lang="en"
                      className="font-english-body text-[11px] font-semibold uppercase tracking-widest text-accent block"
                    >
                      {step.enTitle}
                    </span>
                    <h3 lang="bn" className="heading-3 font-bangla-display">
                      {step.bnTitle}
                    </h3>
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-english-display text-3xl font-bold leading-none"
                    style={{
                      WebkitTextStroke: '1.3px #1F2A5C',
                      color: 'transparent'
                    }}
                  >
                    {step.num}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-ink/90 leading-relaxed">
                  {step.desc[lang]}
                </p>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-bg-alt border border-line text-xs font-semibold text-secondary">
                  <Sparkles className="w-3.5 h-3.5 text-highlight" />
                  <span>{step.fact[lang]}</span>
                </span>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {/* Stats Row with Animated Counters + CTA Button */}
        <ScrollReveal>
          <div className="p-5 sm:p-7 rounded-card bg-bg-alt border border-line flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="grid grid-cols-3 gap-3 sm:gap-8 w-full lg:w-auto text-center lg:text-left">
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-primary">
                  <AnimatedCounter value={5} lang={lang} />
                </div>
                <p className="text-xs sm:text-sm font-medium text-muted">
                  {lang === 'bn' ? 'কারুশিল্প' : 'Crafts'}
                </p>
              </div>
              <div className="border-x border-line px-2 sm:px-6">
                <div className="font-display text-2xl sm:text-3xl font-bold text-primary">
                  <AnimatedCounter value={6} lang={lang} />
                </div>
                <p className="text-xs sm:text-sm font-medium text-muted">
                  {lang === 'bn' ? 'অঞ্চল' : 'Regions'}
                </p>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-accent">
                  <AnimatedCounter value={100} suffix="%" lang={lang} />
                </div>
                <p className="text-xs sm:text-sm font-medium text-muted">
                  {lang === 'bn' ? 'হাতে তৈরি' : 'Handmade'}
                </p>
              </div>
            </div>

            <Link to="/shop" className="btn-primary w-full lg:w-auto shrink-0">
              <span>
                {lang === 'bn'
                  ? 'হাতে তৈরি পণ্য দেখুন'
                  : 'Shop handmade pieces'}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
