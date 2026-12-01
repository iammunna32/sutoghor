import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { GradientLastWord } from './ShowcasePrimitives';
import { ScrollReveal, isLowMotionOrSaveData } from './MotionPrimitives';

const COMPACT_STEPS = [
  {
    key: 'spin',
    bn: 'সুতা কাটা',
    en: 'Spin',
    desc: {
      bn: 'খাঁটি সুতি, রেশম ও বেত হাতে বাছাই করে চরকায় পেঁচানো হয়।',
      en: 'Natural cotton, silk, and cane are sorted and wound by hand.'
    }
  },
  {
    key: 'dye',
    bn: 'রং করা',
    en: 'Dye',
    desc: {
      bn: 'ছোট পাত্রে প্রাকৃতিক রঙে সুতা রাঙিয়ে ছায়ায় শুকানো হয়।',
      en: 'Yarns are bathed in small dye vats and dried in open shade.'
    }
  },
  {
    key: 'weave',
    bn: 'বোনা',
    en: 'Weave',
    desc: {
      bn: 'গর্ত-তাঁত ও কোমর-তাঁতে মাকু চালিয়ে ধৈর্য ধরে কাপড় বোনা হয়।',
      en: 'Artisans throw the shuttle across pit and backstrap looms.'
    }
  },
  {
    key: 'stitch',
    bn: 'সেলাই',
    en: 'Stitch',
    desc: {
      bn: 'যশোরের কর্মশালায় সারিবদ্ধ কাঁথা ফোঁড়ে নকশা তোলা হয়।',
      en: 'Courtyard circles add patient rows of running kantha stitch.'
    }
  },
  {
    key: 'pack',
    bn: 'মোড়ক',
    en: 'Pack',
    desc: {
      bn: 'স্বাক্ষরিত কারুশিল্প কার্ডসহ সুতি থলেতে যত্নে প্যাক করা হয়।',
      en: 'Wrapped in reusable cotton with a signed craft card inside.'
    }
  }
];

function MiniStepIcon({ stepKey, active }) {
  return (
    <svg
      viewBox="0 0 56 56"
      width="56"
      height="56"
      fill="none"
      aria-hidden="true"
      className="w-14 h-14 mx-auto shrink-0"
    >
      <circle cx="28" cy="28" r="26" fill="#FAF5EA" stroke="#E3D8C3" strokeWidth="1.5" />

      {stepKey === 'spin' && (
        <g className={active ? 'animate-wheel-spin' : ''}>
          <circle cx="28" cy="28" r="14" stroke="#1F2A5C" strokeWidth="2.4" />
          <circle cx="28" cy="28" r="3" fill="#B5472E" />
          <line x1="28" y1="14" x2="28" y2="42" stroke="#1F2A5C" strokeWidth="1.6" />
          <line x1="14" y1="28" x2="42" y2="28" stroke="#1F2A5C" strokeWidth="1.6" />
          <line x1="18" y1="18" x2="38" y2="38" stroke="#E0A526" strokeWidth="1.5" />
          <line x1="38" y1="18" x2="18" y2="38" stroke="#E0A526" strokeWidth="1.5" />
        </g>
      )}

      {stepKey === 'dye' && (
        <g>
          <g className={active ? 'animate-dye-dip' : ''}>
            <path
              d="M22 12 V27 C22 30 34 30 34 27 V12"
              stroke="#E0A526"
              strokeWidth="3.2"
              strokeLinecap="round"
              className={active ? 'animate-dye-color' : ''}
            />
          </g>
          <path d="M16 30 H40 L37 42 H19 Z" fill="#1F2A5C" />
          <ellipse cx="28" cy="30" rx="12" ry="3" fill="#3E6B4F" stroke="#E0A526" strokeWidth="1.2" />
        </g>
      )}

      {stepKey === 'weave' && (
        <g>
          {[19, 25, 31, 37].map((x) => (
            <line key={x} x1={x} y1="14" x2={x} y2="42" stroke="#1F2A5C" strokeWidth="1.6" opacity="0.65" />
          ))}
          <rect x="16" y="32" width="24" height="10" rx="2" fill="#B5472E" />
          <g className={active ? 'animate-shuttle-glide' : ''}>
            <path d="M18 24 C22 20 34 20 38 24 C34 28 22 28 18 24 Z" fill="#E0A526" stroke="#1F2A5C" strokeWidth="1.4" />
          </g>
        </g>
      )}

      {stepKey === 'stitch' && (
        <g>
          <rect x="13" y="16" width="30" height="24" rx="4" fill="#F0E6D2" stroke="#1F2A5C" strokeWidth="1.5" />
          <path
            d="M17 24 Q23 20 28 24 T39 24"
            stroke="#B5472E"
            strokeWidth="2.2"
            strokeLinecap="round"
            className={active ? 'animate-stitch-run' : ''}
          />
          <path
            d="M17 32 Q23 28 28 32 T39 32"
            stroke="#1F2A5C"
            strokeWidth="2"
            strokeLinecap="round"
            className={active ? 'animate-stitch-run' : ''}
            style={{ animationDelay: '0.5s' }}
          />
        </g>
      )}

      {stepKey === 'pack' && (
        <g>
          <rect x="16" y="24" width="24" height="17" rx="3" fill="#B5472E" />
          <rect x="26" y="24" width="4" height="17" fill="#E0A526" />
          <g className={active ? 'animate-lid-close' : ''}>
            <rect x="14" y="19" width="28" height="6" rx="2" fill="#1F2A5C" />
            <path d="M28 19 C22 13 19 16 25 19 Z" fill="#E0A526" />
            <path d="M28 19 C34 13 37 16 31 19 Z" fill="#E0A526" />
          </g>
        </g>
      )}
    </svg>
  );
}

export function CompactProcessStrip() {
  const { lang, t } = useStore();
  const stripRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const el = stripRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      setHasEntered(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setHasEntered(true);
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const canAnimate = inView && !isLowMotionOrSaveData();

  return (
    <section
      ref={stripRef}
      className="py-10 lg:py-16 bg-bg-alt/45 border-y border-line"
    >
      <div className="max-w-content mx-auto px-4 md:px-6 space-y-6">
        {/* Compact Header */}
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span
              lang="en"
              className="font-english-body text-xs font-semibold uppercase tracking-widest text-accent block mb-1"
            >
              From thread to parcel
            </span>
            <h2 lang="bn" className="heading-2 font-bangla-display">
              <GradientLastWord text="কীভাবে তৈরি হয়" />
            </h2>
          </div>

          <Link
            to="/crafts#how-its-made"
            className="link-turmeric text-sm self-start sm:self-auto"
          >
            <span>{t.home.seeHowItsMade}</span>
            <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
          </Link>
        </ScrollReveal>

        {/* Five Compact Step Cards + Connecting Turmeric Thread Line */}
        <div className="relative">
          {/* Desktop connecting turmeric thread line (draws once via scaleX on scroll-in) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-[10%] right-[10%] top-[44px] h-[2px] bg-line rounded-full"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-[10%] right-[10%] top-[44px] h-[2px] bg-highlight rounded-full origin-left transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `scaleX(${hasEntered ? 1 : 0})` }}
          />

          <div className="flex lg:grid lg:grid-cols-5 gap-3.5 sm:gap-4 overflow-x-auto snap-x snap-mandatory pb-2 lg:pb-0 no-scrollbar">
            {COMPACT_STEPS.map((step, idx) => (
              <div
                key={step.key}
                className="snap-start shrink-0 w-[70vw] sm:w-[220px] lg:w-auto relative"
              >
                <div className="hover-card-shell group h-full">
                  <div className="hover-card-surface h-full bg-bg border border-line rounded-card p-4 text-center flex flex-col items-center gap-2 shadow-warm">
                    {/* Small knot indicator aligned with thread */}
                    <span
                      aria-hidden="true"
                      className="hidden lg:block w-2.5 h-2.5 rounded-full bg-highlight border-2 border-primary mb-0.5"
                    />

                    <MiniStepIcon stepKey={step.key} active={canAnimate} />

                    <div className="space-y-0.5">
                      <span
                        lang="en"
                        className="font-english-body text-[11px] font-semibold uppercase tracking-widest text-accent block"
                      >
                        0{idx + 1} · {step.en}
                      </span>
                      <h3
                        lang="bn"
                        className="font-bangla-display text-lg font-semibold text-primary leading-snug"
                      >
                        {step.bn}
                      </h3>
                    </div>

                    <p className="text-xs text-muted leading-relaxed line-clamp-2">
                      {step.desc[lang]}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right-edge subtle fade hint on mobile & tablet */}
          <div
            aria-hidden="true"
            className="lg:hidden pointer-events-none absolute top-0 right-0 bottom-2 w-10 bg-gradient-to-l from-bg via-bg/75 to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
