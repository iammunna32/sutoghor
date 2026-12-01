import React, { useState, useEffect, useRef, useCallback } from 'react';
import { PatternBlockFallback } from './Illustrations';

/**
 * Shared Building Block 1:
 * Splits a heading string so the last word gets `.text-gradient` without clipping Bangla matras.
 */
export function GradientLastWord({ text = '' }) {
  const trimmed = String(text).trim();
  const lastSpace = trimmed.lastIndexOf(' ');
  if (lastSpace === -1) {
    return <span className="text-gradient">{trimmed}</span>;
  }
  const leading = trimmed.slice(0, lastSpace + 1);
  const lastWord = trimmed.slice(lastSpace + 1);
  return (
    <>
      {leading}
      <span className="text-gradient">{lastWord}</span>
    </>
  );
}

/**
 * Shared Building Block 2:
 * Stitch Arch Frame — rounded top (999px 999px 24px 24px), thin double border
 * (outer 1px turmeric stroke drawing on scroll-in, 6px gap, inner 1px cream running-stitch at 60% opacity),
 * plus an original tiny woven-diamond & needle-eye finial SVG at the peak.
 */
export function StitchArchFrame({
  children,
  bgColor = '#F0E6D2',
  patternAccent = '#1F2A5C',
  isDrawn = true,
  drawDelay = 0,
  className = ''
}) {
  const patternId = React.useId().replace(/:/g, '');

  return (
    <div
      className={`relative pt-4 ${isDrawn ? 'stitch-arch-drawn' : ''} ${className}`}
    >
      {/* Original Woven-Diamond Finial at top peak */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center"
      >
        <svg viewBox="0 0 36 22" className="w-9 h-[22px]" fill="none">
          <path
            d="M18 2 L24 10 L18 18 L12 10 Z"
            fill="#E0A526"
            stroke="#1F2A5C"
            strokeWidth="1.2"
          />
          <circle cx="18" cy="10" r="2" fill="#FAF5EA" />
          <line
            x1="4"
            y1="10"
            x2="10"
            y2="10"
            stroke="#E0A526"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <line
            x1="26"
            y1="10"
            x2="32"
            y2="10"
            stroke="#E0A526"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Arch Body */}
      <div
        className="relative arch-frame overflow-hidden w-full h-full"
        style={{ backgroundColor: bgColor }}
      >
        {/* Faint woven diamond background pattern */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.14]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id={`archPat_${patternId}`}
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M14 2 L26 14 L14 26 L2 14 Z"
                fill="none"
                stroke={patternAccent}
                strokeWidth="0.9"
              />
              <circle cx="14" cy="14" r="1.4" fill={patternAccent} />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#archPat_${patternId})`} />
        </svg>

        {/* Inner Content */}
        <div className="relative z-10 w-full h-full flex items-center justify-center p-5">
          {children}
        </div>

        {/* Double Stitch Border Overlay (Outer 1px turmeric draw-in + 6px gap + Inner 1px cream dashed) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 200 300"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full z-20"
          fill="none"
        >
          {/* Outer 1px turmeric arch stroke */}
          <path
            d="M2 276 V100 C2 45.8 45.8 2 100 2 C154.2 2 198 45.8 198 100 V276 C198 288.2 188.2 298 176 298 H24 C11.8 298 2 288.2 2 276 Z"
            stroke="#E0A526"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            className="stitch-arch-outer"
            style={drawDelay ? { transitionDelay: `${drawDelay}ms` } : undefined}
          />
          {/* Inner 1px cream running-stitch dashed line (inset ~6px) */}
          <path
            d="M8 274 V100 C8 49.2 49.2 8 100 8 C150.8 8 192 49.2 192 100 V274 C192 284 184 292 174 292 H26 C16 292 8 284 8 274 Z"
            stroke="#FAF5EA"
            strokeOpacity="0.6"
            strokeWidth="1.2"
            strokeDasharray="6 5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </div>
  );
}

/**
 * Shared Building Block 3:
 * Transparent-background product illustration for color-blocked & arch carousels.
 * Uses `/images/products/transparent/{id}.svg` with accessible alt and fallback.
 */
export function TransparentProductArtwork({
  product,
  lang = 'bn',
  className = '',
  eager = false
}) {
  const [hasError, setHasError] = useState(false);
  const src = `/images/products/transparent/${product.id}.svg`;

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div className={`w-full h-full rounded-2xl overflow-hidden ${className}`}>
        <PatternBlockFallback color="#FAF5EA" accent="#1F2A5C" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={product.alt?.[lang] || product.name?.[lang] || ''}
      loading={eager ? 'eager' : 'lazy'}
      width="320"
      height="385"
      draggable={false}
      onError={() => setHasError(true)}
      className={`select-none pointer-events-none object-contain text-transparent ${className}`}
    />
  );
}

/**
 * Shared Building Block 4:
 * Reusable accessible carousel hook supporting:
 * - Wrap-around looping
 * - Pointer/touch drag with velocity inertia & snap
 * - Keyboard Left/Right navigation
 * - Optional autoplay that pauses on hover, focus, touch, off-screen, hidden tab, or prefers-reduced-motion
 */
export function useInteractiveCarousel({
  count,
  autoPlayMs = 0,
  containerRef
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const dragRef = useRef({
    active: false,
    startX: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    moved: false
  });
  const [dragOffset, setDragOffset] = useState(0);

  // Detect prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  // Clamp index if filtered list shrinks
  useEffect(() => {
    if (count > 0 && activeIndex >= count) {
      setActiveIndex(0);
    }
  }, [count, activeIndex]);

  // Pause when off-screen
  useEffect(() => {
    const el = containerRef?.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [containerRef]);

  const goTo = useCallback(
    (nextIdx) => {
      if (count <= 0) return;
      const wrapped = ((nextIdx % count) + count) % count;
      setActiveIndex(wrapped);
    },
    [count]
  );

  const next = useCallback(() => {
    setActiveIndex((prev) => (count > 0 ? (prev + 1) % count : 0));
  }, [count]);

  const prev = useCallback(() => {
    setActiveIndex((prev) => (count > 0 ? (prev - 1 + count) % count : 0));
  }, [count]);

  // Auto-advance when enabled and active
  useEffect(() => {
    if (!autoPlayMs || count <= 1 || isPaused || !isInView || reducedMotion) {
      return;
    }
    const timer = setInterval(() => {
      if (!document.hidden) {
        setActiveIndex((prevIdx) => (prevIdx + 1) % count);
      }
    }, autoPlayMs);
    return () => clearInterval(timer);
  }, [autoPlayMs, count, isPaused, isInView, reducedMotion]);

  const handlePointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    if (e.target.closest('button, a')) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      lastX: e.clientX,
      lastTime: performance.now(),
      velocity: 0,
      moved: false
    };
    setIsPaused(true);
  };

  const handlePointerMove = (e) => {
    const d = dragRef.current;
    if (!d.active) return;
    const now = performance.now();
    const dx = e.clientX - d.startX;
    const dt = Math.max(1, now - d.lastTime);
    d.velocity = (e.clientX - d.lastX) / dt;
    d.lastX = e.clientX;
    d.lastTime = now;
    if (Math.abs(dx) > 6) {
      d.moved = true;
    }
    setDragOffset(Math.max(-140, Math.min(140, dx)));
  };

  const finishDrag = () => {
    const d = dragRef.current;
    if (!d.active) return;
    const totalDx = d.lastX - d.startX;
    const inertia = d.velocity * 140;
    const effective = totalDx + inertia;
    d.active = false;
    setDragOffset(0);
    setIsPaused(false);

    if (effective <= -48) {
      next();
    } else if (effective >= 48) {
      prev();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    }
  };

  /**
   * Shortest signed circular offset from activeIndex to idx.
   */
  const getRelativeOffset = (idx) => {
    if (count <= 0) return 0;
    let diff = idx - activeIndex;
    const half = Math.floor(count / 2);
    if (diff > half) diff -= count;
    if (diff < -half) diff += count;
    return diff;
  };

  return {
    activeIndex,
    goTo,
    next,
    prev,
    isPaused,
    setIsPaused,
    reducedMotion,
    dragOffset,
    wasDragged: () => dragRef.current.moved,
    getRelativeOffset,
    handlers: {
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: finishDrag,
      onPointerCancel: finishDrag,
      onKeyDown: handleKeyDown,
      onMouseEnter: () => setIsPaused(true),
      onMouseLeave: () => {
        finishDrag();
        setIsPaused(false);
      },
      onFocusCapture: () => setIsPaused(true),
      onBlurCapture: () => setIsPaused(false)
    }
  };
}
