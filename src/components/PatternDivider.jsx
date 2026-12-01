import React from 'react';

/**
 * Pattern Library (Section 4):
 * 1. 'running-stitch': dashed kantha-style stitch border
 * 2. 'jamdani': small geometric diamonds in a grid
 * 3. 'hill-weave': bold stripes and zigzags inspired by hill-community woven textiles
 * 4. 'leaf-vine': delicate repeating leaf motif
 * Also exports NeedleThreadDivider (needle-and-thread squiggle that draws on scroll).
 */
export function PatternDivider({ variant = 'running-stitch', className = '', opacity = 0.14 }) {
  const uid = React.useId().replace(/:/g, '');

  return (
    <div
      className={`w-full overflow-hidden select-none pointer-events-none ${className}`}
      style={{ height: '14px' }}
      aria-hidden="true"
    >
      {variant === 'running-stitch' && (
        <svg className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <pattern id={`stitch_${uid}`} x="0" y="0" width="32" height="14" patternUnits="userSpaceOnUse">
              <line x1="2" y1="4" x2="14" y2="4" stroke="#B5472E" strokeWidth="1.6" strokeLinecap="round" opacity={opacity * 2.4} />
              <line x1="18" y1="4" x2="28" y2="4" stroke="#1F2A5C" strokeWidth="1.6" strokeLinecap="round" opacity={opacity * 2} />
              <line x1="8" y1="10" x2="20" y2="10" stroke="#E0A526" strokeWidth="1.6" strokeLinecap="round" opacity={opacity * 2.5} />
              <circle cx="26" cy="10" r="1.3" fill="#3E6B4F" opacity={opacity * 2.2} />
            </pattern>
          </defs>
          <rect width="100%" height="14" fill={`url(#stitch_${uid})`} />
        </svg>
      )}

      {variant === 'jamdani' && (
        <svg className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <pattern id={`jamdani_${uid}`} x="0" y="0" width="24" height="14" patternUnits="userSpaceOnUse">
              <polygon
                points="12,1 18,7 12,13 6,7"
                fill="none"
                stroke="#1F2A5C"
                strokeWidth="1.3"
                opacity={opacity * 2.2}
              />
              <circle cx="12" cy="7" r="1.6" fill="#E0A526" opacity={opacity * 2.8} />
              <circle cx="0" cy="7" r="1" fill="#B5472E" opacity={opacity * 2} />
              <circle cx="24" cy="7" r="1" fill="#B5472E" opacity={opacity * 2} />
            </pattern>
          </defs>
          <rect width="100%" height="14" fill={`url(#jamdani_${uid})`} />
        </svg>
      )}

      {variant === 'hill-weave' && (
        <svg className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <pattern id={`hill_${uid}`} x="0" y="0" width="32" height="14" patternUnits="userSpaceOnUse">
              <path
                d="M0 11 L8 3 L16 11 L24 3 L32 11"
                fill="none"
                stroke="#B5472E"
                strokeWidth="1.6"
                strokeLinejoin="round"
                opacity={opacity * 2.2}
              />
              <path
                d="M0 14 L8 6 L16 14 L24 6 L32 14"
                fill="none"
                stroke="#3E6B4F"
                strokeWidth="1.2"
                strokeLinejoin="round"
                opacity={opacity * 2}
              />
            </pattern>
          </defs>
          <rect width="100%" height="14" fill={`url(#hill_${uid})`} />
        </svg>
      )}

      {variant === 'leaf-vine' && (
        <svg className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <pattern id={`vine_${uid}`} x="0" y="0" width="40" height="14" patternUnits="userSpaceOnUse">
              <path
                d="M0 7 Q10 2 20 7 T40 7"
                fill="none"
                stroke="#3E6B4F"
                strokeWidth="1.3"
                opacity={opacity * 2.2}
              />
              <path d="M10 5 C12 2 15 2 14 5 C12 6 10 5 10 5Z" fill="#3E6B4F" opacity={opacity * 2.4} />
              <path d="M28 9 C30 12 33 12 32 9 C30 8 28 9 28 9Z" fill="#E0A526" opacity={opacity * 2.6} />
            </pattern>
          </defs>
          <rect width="100%" height="14" fill={`url(#vine_${uid})`} />
        </svg>
      )}
    </div>
  );
}

/**
 * Decorative Needle-and-Thread Squiggle that draws itself when entering view (Change 2)
 */
export function NeedleThreadAccents({ className = '' }) {
  const ref = React.useRef(null);
  const [drawn, setDrawn] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`w-full flex justify-center py-2 overflow-hidden pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <svg width="260" height="26" viewBox="0 0 260 26" fill="none">
        <path
          d="M8 15 C45 3, 75 25, 115 12 C155 -1, 185 24, 222 12"
          stroke="#B5472E"
          strokeWidth="1.75"
          strokeDasharray="260"
          strokeDashoffset={drawn ? 0 : 260}
          strokeLinecap="round"
          opacity="0.65"
          style={{ transition: 'stroke-dashoffset 1100ms cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
        <g
          transform="translate(220, 7) rotate(-14)"
          style={{
            opacity: drawn ? 1 : 0,
            transition: 'opacity 400ms ease 750ms'
          }}
        >
          <path d="M0 5 L32 3 L0 1 Z" fill="#1F2A5C" opacity="0.78" />
          <ellipse cx="4" cy="3" rx="2.2" ry="0.9" fill="#FAF5EA" />
        </g>
        <circle cx="65" cy="14" r="2.2" fill="#E0A526" opacity={drawn ? 0.8 : 0} style={{ transition: 'opacity 300ms ease 350ms' }} />
        <circle cx="152" cy="11" r="2.2" fill="#E0A526" opacity={drawn ? 0.8 : 0} style={{ transition: 'opacity 300ms ease 600ms' }} />
      </svg>
    </div>
  );
}
