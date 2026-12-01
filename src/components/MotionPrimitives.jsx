import React, { useState, useEffect, useRef } from 'react';
import { formatNumber } from '../data/translations';

/**
 * Helper: checks whether user prefers reduced motion OR Save-Data mode (Part 6).
 */
export function isLowMotionOrSaveData() {
  if (typeof window === 'undefined') return false;
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const saveData = Boolean(navigator.connection?.saveData);
  return reduced || saveData;
}

/**
 * Single shared IntersectionObserver for all ScrollReveal elements across the app (Part 6).
 */
let sharedRevealObserver = null;
const revealCallbacks = new WeakMap();

function getSharedRevealObserver() {
  if (typeof IntersectionObserver === 'undefined') return null;
  if (!sharedRevealObserver) {
    sharedRevealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cb = revealCallbacks.get(entry.target);
            if (cb) {
              cb();
              revealCallbacks.delete(entry.target);
            }
            sharedRevealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );
  }
  return sharedRevealObserver;
}

/**
 * Thin turmeric "thread" line at the very top of the viewport that fills as the user scrolls.
 * Uses passive scroll listeners + requestAnimationFrame and updates transform directly via ref.
 */
export function ScrollProgressThread() {
  const barRef = useRef(null);

  useEffect(() => {
    let rafId = null;
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${pct})`;
      }
      rafId = null;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] z-[60] pointer-events-none bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full bg-highlight origin-left"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}

/**
 * ScrollReveal: fades and rises 16px once when entering view using ONE shared IntersectionObserver.
 * Clears transitionDelay and transform once finished so it never fights hover or sticky.
 */
export function ScrollReveal({
  children,
  delay = 0,
  className = '',
  as: Tag = 'div'
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (isLowMotionOrSaveData()) {
      setVisible(true);
      setDone(true);
      return;
    }

    const observer = getSharedRevealObserver();
    if (!observer) {
      setVisible(true);
      setDone(true);
      return;
    }

    revealCallbacks.set(el, () => setVisible(true));
    observer.observe(el);

    return () => {
      revealCallbacks.delete(el);
      observer.unobserve(el);
    };
  }, []);

  useEffect(() => {
    if (!visible || done) return;
    const timer = setTimeout(() => {
      setDone(true);
    }, 520 + delay);
    return () => clearTimeout(timer);
  }, [visible, done, delay]);

  return (
    <Tag
      ref={ref}
      className={`reveal-up ${visible ? 'is-visible' : ''} ${
        done ? 'reveal-done' : ''
      } ${className}`}
      style={!done && delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

/**
 * AnimatedCounter: counts up once when scrolled into view (respects reduced motion & saveData).
 */
export function AnimatedCounter({ value, suffix = '', lang = 'bn' }) {
  const ref = useRef(null);
  const [displayVal, setDisplayVal] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (isLowMotionOrSaveData()) {
      setDisplayVal(value);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = getSharedRevealObserver();
    if (!observer) {
      setDisplayVal(value);
      return;
    }

    let timer = null;
    revealCallbacks.set(el, () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;
      const totalSteps = 18;
      let step = 0;
      setDisplayVal(Math.max(1, Math.round(value * 0.15)));
      timer = setInterval(() => {
        step += 1;
        const eased = 1 - Math.pow(1 - step / totalSteps, 3);
        setDisplayVal(Math.max(1, Math.round(value * eased)));
        if (step >= totalSteps) {
          setDisplayVal(value);
          clearInterval(timer);
        }
      }, 38);
    });
    observer.observe(el);

    return () => {
      if (timer) clearInterval(timer);
      revealCallbacks.delete(el);
      observer.unobserve(el);
    };
  }, [value]);

  return (
    <span ref={ref}>
      {formatNumber(displayVal, lang)}
      {suffix}
    </span>
  );
}

/**
 * MagneticWrapper:
 * - Static outer hit-area wrapper (never moves, preventing hover flicker loops).
 * - Inner element moves smoothly via requestAnimationFrame + lerp (0.12), NO CSS transition on transform.
 * - Max 3px pull, 12% edge dead zone, disabled on mobile/coarse pointers, reduced-motion, or Save-Data.
 */
export function MagneticWrapper({ children, className = '', maxPull = 3 }) {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const stateRef = useRef({
    targetX: 0,
    targetY: 0,
    currentX: 0,
    currentY: 0,
    rafId: null
  });

  useEffect(() => {
    const s = stateRef.current;
    return () => {
      if (s.rafId) cancelAnimationFrame(s.rafId);
    };
  }, []);

  const canUseFineHover = () => {
    if (typeof window === 'undefined' || window.innerWidth < 768) return false;
    return (
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !isLowMotionOrSaveData()
    );
  };

  const startLoop = () => {
    const s = stateRef.current;
    if (s.rafId) return;

    const tick = () => {
      s.currentX += (s.targetX - s.currentX) * 0.12;
      s.currentY += (s.targetY - s.currentY) * 0.12;

      const settled =
        Math.abs(s.targetX - s.currentX) < 0.04 &&
        Math.abs(s.targetY - s.currentY) < 0.04;

      if (settled) {
        s.currentX = s.targetX;
        s.currentY = s.targetY;
      }

      if (innerRef.current) {
        if (settled && s.targetX === 0 && s.targetY === 0) {
          innerRef.current.style.transform = 'translate3d(0, 0, 0)';
          innerRef.current.style.willChange = 'auto';
        } else {
          innerRef.current.style.willChange = 'transform';
          innerRef.current.style.transform = `translate3d(${s.currentX.toFixed(
            2
          )}px, ${s.currentY.toFixed(2)}px, 0)`;
        }
      }

      if (settled) {
        s.rafId = null;
      } else {
        s.rafId = requestAnimationFrame(tick);
      }
    };

    s.rafId = requestAnimationFrame(tick);
  };

  const handleMouseMove = (e) => {
    if (!canUseFineHover()) return;
    const rect = outerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;

    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    if (nx < 0.12 || nx > 0.88 || ny < 0.12 || ny > 0.88) {
      stateRef.current.targetX = 0;
      stateRef.current.targetY = 0;
      startLoop();
      return;
    }

    const relX = (nx - 0.5) * 2;
    const relY = (ny - 0.5) * 2;
    const limit = Math.min(maxPull, 3);
    stateRef.current.targetX = Math.max(-limit, Math.min(limit, relX * limit));
    stateRef.current.targetY = Math.max(-limit, Math.min(limit, relY * limit));
    startLoop();
  };

  const handleMouseLeave = () => {
    stateRef.current.targetX = 0;
    stateRef.current.targetY = 0;
    startLoop();
  };

  return (
    <div
      ref={outerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className}`}
    >
      <div
        ref={innerRef}
        className="w-full"
        style={{
          transform: 'translate3d(0, 0, 0)',
          backfaceVisibility: 'hidden',
          WebkitFontSmoothing: 'antialiased'
        }}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * FlyingCartOverlay: shrinks and flies a product thumbnail in an arc to the header cart icon.
 */
export function FlyingCartOverlay({ flyingItem }) {
  const [inFlight, setInFlight] = useState(false);

  useEffect(() => {
    if (!flyingItem) {
      setInFlight(false);
      return;
    }
    const raf = requestAnimationFrame(() => {
      setInFlight(true);
    });
    return () => cancelAnimationFrame(raf);
  }, [flyingItem]);

  if (!flyingItem) return null;

  const { imageSrc, startX, startY, endX, endY } = flyingItem;

  return (
    <div
      aria-hidden="true"
      className="fixed z-[70] pointer-events-none rounded-xl overflow-hidden border-2 border-highlight shadow-warm-lg bg-bg-alt"
      style={{
        width: '56px',
        height: '70px',
        left: 0,
        top: 0,
        transform: inFlight
          ? `translate3d(${endX - 28}px, ${endY - 35}px, 0) scale(0.25)`
          : `translate3d(${startX - 28}px, ${startY - 35}px, 0) scale(1)`,
        opacity: inFlight ? 0.15 : 0.98,
        transition:
          'transform 540ms cubic-bezier(0.32, 0.08, 0.24, 1), opacity 540ms ease-in'
      }}
    >
      <img src={imageSrc} alt="" className="w-full h-full object-cover" />
    </div>
  );
}
