import React, { useEffect, useRef, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { isLowMotionOrSaveData } from './MotionPrimitives';

/**
 * Reusable accessible Marquee component.
 * - Duplicates content once (`aria-hidden="true"` on the clone) for seamless loop.
 * - Pauses on hover, focus-within, off-screen (IntersectionObserver), hidden tab, reduced motion, or Save-Data.
 */
export function Marquee({
  children,
  direction = 'left',
  duration = 32,
  className = '',
  ariaLabel
}) {
  const containerRef = useRef(null);
  const [inView, setInView] = useState(true);
  const [saveData, setSaveData] = useState(false);

  useEffect(() => {
    setSaveData(isLowMotionOrSaveData());
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const trackClass =
    direction === 'right' ? 'marquee-right' : 'marquee-left';

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={ariaLabel}
      className={`marquee-wrapper relative w-full overflow-hidden ${!inView || saveData ? 'marquee-paused' : ''
        } ${className}`}
    >
      <div
        className={`marquee-track ${trackClass}`}
        style={{ animationDuration: `${duration}s` }}
      >
        <div className="flex items-center shrink-0">{children}</div>
        <div className="flex items-center shrink-0" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

/**
 * Text Marquee Strip under the Hero:
 * Indigo background, cream text, 52px tall, right to left, medium speed.
 */
export function CraftMarqueeStrip() {
  const { lang } = useStore();
  const items = [
    { bn: 'টাঙ্গাইল তাঁত', en: 'Tangail Handloom' },
    { bn: 'যশোর নকশিকাঁথা', en: 'Jessore Kantha' },
    { bn: 'রাজশাহী সিল্ক', en: 'Rajshahi Silk' },
    { bn: 'সিলেট শীতলপাটি', en: 'Sylhet Shital Pati' },
    { bn: 'পাহাড়ি বুনন', en: 'Hill Weaves' },
    { bn: 'ধামরাই টেরাকোটা', en: 'Dhamrai Terracotta' },
    { bn: 'হাতে তৈরি', en: 'Handmade' },
    { bn: 'ন্যায্য মজুরি', en: 'Fair Pay' },
    { bn: 'স্বাক্ষরিত কার্ড', en: 'Signed Craft Card' }
  ];

  return (
    <section
      aria-label={lang === 'bn' ? 'বাংলাদেশের কারুশিল্প' : 'Bangladeshi crafts'}
      className="bg-primary text-bg border-y border-white/10 h-[52px] flex items-center"
    >
      <Marquee direction="left" duration={32} ariaLabel="Bangladeshi crafts">
        {items.map((item) => (
          <span
            key={item.en}
            className="inline-flex items-center gap-3.5 px-4 whitespace-nowrap"
          >
            <span
              lang="bn"
              className="font-bangla-display text-sm sm:text-base text-bg tracking-normal"
            >
              {item.bn}
            </span>
            <span
              lang="en"
              className="font-english-body text-xs text-bg/75 font-medium"
            >
              {item.en}
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 10 10"
              className="w-2.5 h-2.5 text-highlight shrink-0"
              fill="currentColor"
            >
              <polygon points="5,0 10,5 5,10 0,5" />
            </svg>
          </span>
        ))}
      </Marquee>
    </section>
  );
}

/**
 * Thin turmeric free-delivery marquee on Shop and Product pages.
 */
export function DeliveryRibbonMarquee() {
  const { lang } = useStore();
  const messages =
    lang === 'bn'
      ? [
        '৳৩,০০০+ অর্ডারে বিনামূল্যে ডেলিভারি',
        'প্রতিটি পার্সেলে স্বাক্ষরিত কারুশিল্প কার্ড',
        '৭ দিনে সহজ রিটার্ন ও এক্সচেঞ্জ',
        'হাতে তৈরি ও যাচাইকৃত বাংলাদেশি কারুশিল্প'
      ]
      : [
        'Free delivery on orders over ৳3,000',
        'Signed craft card in every parcel',
        '7-day easy returns & exchanges',
        '100% handmade Bangladeshi crafts'
      ];

  return (
    <div className="bg-highlight/25 border-b border-highlight/40 h-9 flex items-center text-primary">
      <Marquee direction="left" duration={28} ariaLabel="Delivery highlights">
        {messages.map((msg) => (
          <span
            key={msg}
            className="inline-flex items-center gap-4 px-5 text-xs font-semibold whitespace-nowrap"
          >
            <span>{msg}</span>
            <span aria-hidden="true" className="text-accent">
              ✦
            </span>
          </span>
        ))}
      </Marquee>
    </div>
  );
}
