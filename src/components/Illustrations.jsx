import React from 'react';
import { CRAFT_REGIONS } from '../data/products';

/**
 * Custom Inline SVG Illustrations
 * Uses the Suto Ghor palette: Indigo (#1F2A5C), Terracotta (#B5472E),
 * Turmeric (#E0A526), Leaf Green (#3E6B4F), Warm Sand (#F0E6D2), Raw Cotton (#FAF5EA).
 */

export function ShuttleLogoMark({ className = 'w-8 h-8' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 44 44"
      fill="none"
      role="img"
      aria-label="সুতো ঘর · Suto Ghor"
    >
      <title>সুতো ঘর · Suto Ghor</title>
      <rect width="44" height="44" rx="12" fill="#1F2A5C" />
      <line x1="14" y1="8" x2="14" y2="36" stroke="#FAF5EA" strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />
      <line x1="20" y1="8" x2="20" y2="36" stroke="#E0A526" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="24" y1="8" x2="24" y2="36" stroke="#FAF5EA" strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />
      <line x1="30" y1="8" x2="30" y2="36" stroke="#E0A526" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M7 22C13 16 31 16 37 22C31 28 13 28 7 22Z" fill="#B5472E" stroke="#FAF5EA" strokeWidth="1.5" />
      <circle cx="22" cy="22" r="2.5" fill="#E0A526" />
    </svg>
  );
}

/**
 * Hero Loom Illustration
 */
export function HeroLoomIllustration() {
  return (
    <svg
      viewBox="0 0 460 520"
      className="w-full h-auto max-w-[440px] mx-auto select-none"
      role="img"
      aria-label="Illustration of a Bangladeshi handloom with indigo, terracotta, turmeric and green warp threads, a wooden shuttle, and a weaver's hand"
    >
      <defs>
        <pattern id="heroJamdaniBg" width="28" height="28" patternUnits="userSpaceOnUse">
          <polygon points="14,2 26,14 14,26 2,14" fill="none" stroke="#1F2A5C" strokeWidth="0.9" opacity="0.08" />
          <circle cx="14" cy="14" r="1.5" fill="#E0A526" opacity="0.16" />
        </pattern>
      </defs>

      <path
        d="M30 475 V215 C30 105 118 24 230 24 C342 24 430 105 430 215 V475 C430 489 418 500 404 500 H56 C42 500 30 489 30 475Z"
        fill="#F0E6D2"
        stroke="#E3D8C3"
        strokeWidth="2"
      />
      <path
        d="M44 468 V218 C44 114 126 38 230 38 C334 38 416 114 416 218 V468 C416 479 407 486 396 486 H64 C53 486 44 479 44 468Z"
        fill="url(#heroJamdaniBg)"
      />

      <circle cx="230" cy="128" r="54" fill="#E0A526" opacity="0.22" />

      <rect x="82" y="102" width="296" height="20" rx="10" fill="#1F2A5C" />
      <circle cx="98" cy="112" r="4" fill="#E0A526" />
      <circle cx="362" cy="112" r="4" fill="#E0A526" />

      <g className="animate-thread-drift">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const x = 114 + i * 38;
          const colors = ['#1F2A5C', '#B5472E', '#E0A526', '#3E6B4F', '#B5472E', '#1F2A5C', '#E0A526'];
          return (
            <line
              key={`warp1-${i}`}
              x1={x}
              y1="122"
              x2={x}
              y2="430"
              stroke={colors[i]}
              strokeWidth="3.2"
              strokeLinecap="round"
              opacity="0.88"
            />
          );
        })}
      </g>

      <g className="animate-thread-drift-delayed">
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const x = 133 + i * 38;
          const colors = ['#E0A526', '#3E6B4F', '#1F2A5C', '#B5472E', '#E0A526', '#3E6B4F'];
          return (
            <line
              key={`warp2-${i}`}
              x1={x}
              y1="122"
              x2={x}
              y2="430"
              stroke={colors[i]}
              strokeWidth="2.4"
              strokeDasharray="10 4"
              strokeLinecap="round"
              opacity="0.8"
            />
          );
        })}
      </g>

      <g transform="translate(106, 265)">
        <rect x="0" y="0" width="248" height="158" rx="8" fill="#FAF5EA" stroke="#1F2A5C" strokeWidth="2" />
        <rect x="0" y="18" width="248" height="24" fill="#B5472E" />
        <path
          d="M8 30 L24 20 L40 30 L56 20 L72 30 L88 20 L104 30 L120 20 L136 30 L152 20 L168 30 L184 20 L200 30 L216 20 L232 30 L242 24"
          fill="none"
          stroke="#FAF5EA"
          strokeWidth="2.2"
        />
        <rect x="0" y="56" width="248" height="14" fill="#E0A526" />
        <rect x="0" y="84" width="248" height="32" fill="#1F2A5C" />
        {[28, 74, 124, 174, 220].map((cx) => (
          <polygon
            key={cx}
            points={`${cx},90 ${cx + 10},100 ${cx},110 ${cx - 10},100`}
            fill="#E0A526"
          />
        ))}
        <line x1="14" y1="132" x2="234" y2="132" stroke="#3E6B4F" strokeWidth="2.8" strokeDasharray="8 6" strokeLinecap="round" />
        <line x1="14" y1="144" x2="234" y2="144" stroke="#B5472E" strokeWidth="2.5" strokeDasharray="6 6" strokeLinecap="round" />
      </g>

      <path
        d="M95 245 C140 228, 210 260, 292 232"
        fill="none"
        stroke="#B5472E"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      <g transform="translate(220, 198)">
        <g className="animate-shuttle-glide">
          <path
            d="M0 28 C28 6, 112 6, 140 28 C112 50, 28 50, 0 28Z"
            fill="#B5472E"
            stroke="#1F2A5C"
            strokeWidth="2.2"
          />
          <rect x="42" y="21" width="56" height="14" rx="7" fill="#FAF5EA" stroke="#1F2A5C" strokeWidth="1.5" />
          <rect x="52" y="23" width="36" height="10" rx="4" fill="#E0A526" />
          <path
            d="M108 14 C124 2, 152 4, 168 18 L184 34 C170 48, 145 50, 122 38 Z"
            fill="#3E6B4F"
            stroke="#1F2A5C"
            strokeWidth="2"
          />
          <path d="M164 14 L182 32" stroke="#E0A526" strokeWidth="5" strokeLinecap="round" />
        </g>
      </g>

      <rect x="82" y="423" width="296" height="22" rx="11" fill="#1F2A5C" />
      <line x1="104" y1="434" x2="356" y2="434" stroke="#E0A526" strokeWidth="2" strokeDasharray="8 6" />
    </svg>
  );
}

/**
 * Interactive Hand-Drawn Style Bangladesh Outline Map with 6 Turmeric Pins (Change 4D)
 * Supports hover, click, keyboard focus (Enter/Space), and ARIA labels.
 */
export function BangladeshCraftMap({
  selectedSlug,
  onSelectRegion,
  lang = 'bn',
  compact = false
}) {
  const uid = React.useId().replace(/:/g, '');

  return (
    <svg
      viewBox="0 0 340 370"
      className={`w-full h-auto mx-auto select-none ${compact ? 'max-w-[260px]' : 'max-w-[360px]'
        }`}
      role="img"
      aria-label={
        lang === 'bn'
          ? 'বাংলাদেশের ৬টি কারুশিল্প অঞ্চলের মানচিত্র'
          : 'Illustrated map of Bangladesh showing 6 craft regions'
      }
    >
      <defs>
        <pattern
          id={`bd_weave_${uid}`}
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
        >
          <polygon
            points="8,1 15,8 8,15 1,8"
            fill="none"
            stroke="#1F2A5C"
            strokeWidth="0.7"
            opacity="0.14"
          />
        </pattern>
      </defs>

      {/* Soft Cream Card Backing */}
      <rect
        x="8"
        y="8"
        width="324"
        height="354"
        rx="24"
        fill="#FAF5EA"
        stroke="#E3D8C3"
        strokeWidth="1.5"
      />

      {/* Original Simplified Hand-Drawn Outline of Bangladesh */}
      <path
        d="M118 32
           C134 28, 152 40, 165 56
           C178 72, 198 84, 224 92
           C250 96, 276 94, 288 108
           C294 122, 278 144, 264 156
           C248 170, 238 186, 246 204
           C258 220, 282 232, 286 258
           C290 284, 284 316, 272 332
           C262 336, 254 318, 250 296
           C246 272, 232 256, 212 260
           C194 264, 184 288, 164 292
           C142 296, 118 286, 102 272
           C88 256, 94 232, 86 212
           C76 190, 62 168, 66 144
           C70 120, 92 104, 100 80
           C106 60, 104 38, 118 32 Z"
        fill="#F0E6D2"
        stroke="#1F2A5C"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Faint Woven-Pattern Fill Inside Outline */}
      <path
        d="M118 32
           C134 28, 152 40, 165 56
           C178 72, 198 84, 224 92
           C250 96, 276 94, 288 108
           C294 122, 278 144, 264 156
           C248 170, 238 186, 246 204
           C258 220, 282 232, 286 258
           C290 284, 284 316, 272 332
           C262 336, 254 318, 250 296
           C246 272, 232 256, 212 260
           C194 264, 184 288, 164 292
           C142 296, 118 286, 102 272
           C88 256, 94 232, 86 212
           C76 190, 62 168, 66 144
           C70 120, 92 104, 100 80
           C106 60, 104 38, 118 32 Z"
        fill={`url(#bd_weave_${uid})`}
      />

      {/* Gentle Stylized River Lines (Padma, Jamuna, Meghna) */}
      <path
        d="M150 58 Q162 125 166 188 Q174 235 196 266"
        fill="none"
        stroke="#1F2A5C"
        strokeWidth="1.6"
        opacity="0.2"
        strokeLinecap="round"
      />
      <path
        d="M84 146 Q128 164 166 188"
        fill="none"
        stroke="#1F2A5C"
        strokeWidth="1.5"
        opacity="0.2"
        strokeLinecap="round"
      />
      <path
        d="M258 122 Q218 160 184 198"
        fill="none"
        stroke="#1F2A5C"
        strokeWidth="1.5"
        opacity="0.2"
        strokeLinecap="round"
      />

      {/* 6 Interactive Turmeric Location Pins */}
      {CRAFT_REGIONS.map((region) => {
        const isSelected = selectedSlug === region.slug;
        const { x, y } = region.mapCoords;

        return (
          <g
            key={region.slug}
            transform={`translate(${x}, ${y})`}
            role="button"
            tabIndex={0}
            aria-label={`${region.regionName[lang]} — ${region.craft[lang]}`}
            aria-pressed={isSelected}
            onClick={() => onSelectRegion && onSelectRegion(region.slug)}
            onMouseEnter={() => onSelectRegion && onSelectRegion(region.slug)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectRegion && onSelectRegion(region.slug);
              }
            }}
            className="cursor-pointer focus:outline-none"
          >
            {/* Gentle pulsing halo on pins (Change 6.2) */}
            <circle
              cx="0"
              cy="0"
              r={isSelected ? 18 : 13}
              fill={isSelected ? '#B5472E' : '#E0A526'}
              className="animate-pin-pulse"
            />
            <circle
              cx="0"
              cy="0"
              r={isSelected ? 10 : 7.5}
              fill={isSelected ? '#B5472E' : '#E0A526'}
              stroke="#1F2A5C"
              strokeWidth="2.2"
            />
            <circle cx="0" cy="0" r="3" fill="#FAF5EA" />

            {/* Region Pill Label */}
            {!compact && (
              <g transform="translate(0, 15)">
                <rect
                  x="-44"
                  y="0"
                  width="88"
                  height="20"
                  rx="10"
                  fill={isSelected ? '#1F2A5C' : '#FAF5EA'}
                  stroke={isSelected ? '#1F2A5C' : '#E3D8C3'}
                  strokeWidth="1"
                />
                <text
                  x="0"
                  y="13.5"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="600"
                  fill={isSelected ? '#FAF5EA' : '#1F2A5C'}
                >
                  {region.regionName[lang].length > 15
                    ? region.regionName[lang].slice(0, 14) + '…'
                    : region.regionName[lang]}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Category Illustrations
 */
export function CategoryIllustration({ type = 'saree', className = 'w-20 h-20' }) {
  switch (type) {
    case 'saree':
      return (
        <svg viewBox="0 0 96 96" className={className} fill="none" aria-hidden="true">
          <circle cx="48" cy="48" r="40" fill="#FAF5EA" stroke="#E3D8C3" strokeWidth="1.5" />
          <path d="M28 22 H64 C68 22 70 25 70 30 V72 H32 C28 72 26 69 26 65 V24 Z" fill="#1F2A5C" />
          <rect x="26" y="54" width="44" height="11" fill="#E0A526" />
          <line x1="38" y1="22" x2="38" y2="72" stroke="#FAF5EA" strokeWidth="1.5" opacity="0.4" />
          <line x1="50" y1="22" x2="50" y2="72" stroke="#FAF5EA" strokeWidth="1.5" opacity="0.4" />
          <polygon points="44,36 49,41 44,46 39,41" fill="#B5472E" />
          <polygon points="58,34 62,38 58,42 54,38" fill="#E0A526" />
        </svg>
      );
    case 'kantha':
      return (
        <svg viewBox="0 0 96 96" className={className} fill="none" aria-hidden="true">
          <circle cx="48" cy="48" r="40" fill="#FAF5EA" stroke="#E3D8C3" strokeWidth="1.5" />
          <rect x="24" y="24" width="40" height="46" rx="6" fill="#1F2A5C" transform="rotate(-6 44 47)" />
          <rect x="30" y="22" width="40" height="48" rx="6" fill="#B5472E" />
          <line x1="36" y1="34" x2="64" y2="34" stroke="#FAF5EA" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="36" y1="44" x2="64" y2="44" stroke="#E0A526" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="36" y1="54" x2="64" y2="54" stroke="#FAF5EA" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="35" y1="70" x2="35" y2="77" stroke="#B5472E" strokeWidth="2" strokeLinecap="round" />
          <line x1="45" y1="70" x2="45" y2="77" stroke="#B5472E" strokeWidth="2" strokeLinecap="round" />
          <line x1="55" y1="70" x2="55" y2="77" stroke="#B5472E" strokeWidth="2" strokeLinecap="round" />
          <line x1="65" y1="70" x2="65" y2="77" stroke="#B5472E" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'community':
      return (
        <svg viewBox="0 0 96 96" className={className} fill="none" aria-hidden="true">
          <circle cx="48" cy="48" r="40" fill="#FAF5EA" stroke="#E3D8C3" strokeWidth="1.5" />
          <rect x="24" y="24" width="48" height="48" rx="8" fill="#3E6B4F" />
          <path d="M26 38 L36 30 L48 38 L60 30 L70 38" fill="none" stroke="#E0A526" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M26 52 L36 44 L48 52 L60 44 L70 52" fill="none" stroke="#FAF5EA" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="24" y="59" width="48" height="7" fill="#B5472E" />
        </svg>
      );
    case 'accessories':
      return (
        <svg viewBox="0 0 96 96" className={className} fill="none" aria-hidden="true">
          <circle cx="48" cy="48" r="40" fill="#FAF5EA" stroke="#E3D8C3" strokeWidth="1.5" />
          <path d="M26 48 H70 L64 72 H32 L26 48Z" fill="#E0A526" stroke="#1F2A5C" strokeWidth="2" />
          <path d="M32 56 L40 50 L48 56 L56 50 L64 56" fill="none" stroke="#1F2A5C" strokeWidth="2" />
          <path d="M34 48 C34 24 62 24 62 48" fill="none" stroke="#B5472E" strokeWidth="2" />
          <circle cx="38" cy="34" r="4" fill="#B5472E" />
          <circle cx="48" cy="30" r="5.5" fill="#1F2A5C" />
          <circle cx="58" cy="34" r="4" fill="#B5472E" />
        </svg>
      );
    case 'gifts':
    default:
      return (
        <svg viewBox="0 0 96 96" className={className} fill="none" aria-hidden="true">
          <circle cx="48" cy="48" r="40" fill="#FAF5EA" stroke="#E3D8C3" strokeWidth="1.5" />
          <rect x="26" y="42" width="44" height="30" rx="5" fill="#B5472E" />
          <rect x="23" y="34" width="50" height="10" rx="3" fill="#1F2A5C" />
          <rect x="44" y="34" width="8" height="38" fill="#E0A526" />
          <path d="M48 34 C38 22 30 28 44 34 Z" fill="#E0A526" />
          <path d="M48 34 C58 22 66 28 52 34 Z" fill="#E0A526" />
        </svg>
      );
  }
}

/**
 * 6 Illustrated Placeholder Scenes for the "Styled by you" 1:1 Uniform Grid
 */
export function LookbookSceneIllustration({
  sceneType = 'stole-wearer',
  bgColor = '#F0E6D2',
  className = 'w-full h-full'
}) {
  const uid = React.useId().replace(/:/g, '');

  return (
    <svg
      viewBox="0 0 320 320"
      className={className}
      role="img"
      aria-label={`Illustrated lookbook scene: ${sceneType}`}
    >
      <defs>
        <pattern
          id={`lb_pat_${uid}`}
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <polygon
            points="12,2 22,12 12,22 2,12"
            fill="none"
            stroke="#1F2A5C"
            strokeWidth="0.8"
            opacity="0.08"
          />
          <circle cx="12" cy="12" r="1.2" fill="#B5472E" opacity="0.12" />
        </pattern>
      </defs>

      <rect width="320" height="320" fill={bgColor} />
      <rect width="320" height="320" fill={`url(#lb_pat_${uid})`} />

      <rect
        x="16"
        y="16"
        width="288"
        height="288"
        rx="16"
        fill="none"
        stroke="#1F2A5C"
        strokeWidth="1.2"
        strokeDasharray="6 5"
        opacity="0.22"
      />

      {sceneType === 'stole-wearer' && (
        <g transform="translate(60, 46)">
          <circle cx="100" cy="48" r="38" fill="#E0A526" opacity="0.24" />
          <circle cx="100" cy="46" r="24" fill="#B87D5B" />
          <path
            d="M36 226 C42 135 66 104 100 104 C134 104 158 135 164 226 Z"
            fill="#FAF5EA"
            stroke="#E3D8C3"
            strokeWidth="2"
          />
          <path
            d="M48 110 C68 100 132 100 152 110 L144 214 L112 214 L118 142 L82 142 L88 214 L56 214 Z"
            fill="#B5472E"
          />
          <line x1="64" y1="126" x2="60" y2="202" stroke="#FAF5EA" strokeWidth="2" strokeDasharray="5 4" />
          <line x1="76" y1="126" x2="72" y2="202" stroke="#E0A526" strokeWidth="2" strokeDasharray="5 4" />
          <line x1="126" y1="126" x2="128" y2="202" stroke="#E0A526" strokeWidth="2" strokeDasharray="5 4" />
          <line x1="138" y1="126" x2="140" y2="202" stroke="#FAF5EA" strokeWidth="2" strokeDasharray="5 4" />
          <rect x="55" y="196" width="32" height="10" fill="#E0A526" />
          <rect x="113" y="196" width="32" height="10" fill="#E0A526" />
        </g>
      )}

      {sceneType === 'tote-chair' && (
        <g transform="translate(55, 45)">
          <rect x="35" y="30" width="140" height="75" rx="8" fill="none" stroke="#6B6159" strokeWidth="6" />
          <line x1="65" y1="30" x2="65" y2="105" stroke="#6B6159" strokeWidth="4" />
          <line x1="105" y1="30" x2="105" y2="105" stroke="#6B6159" strokeWidth="4" />
          <line x1="145" y1="30" x2="145" y2="105" stroke="#6B6159" strokeWidth="4" />
          <rect x="22" y="155" width="166" height="14" rx="6" fill="#B5472E" opacity="0.85" />
          <line x1="40" y1="169" x2="32" y2="232" stroke="#6B6159" strokeWidth="7" strokeLinecap="round" />
          <line x1="170" y1="169" x2="178" y2="232" stroke="#6B6159" strokeWidth="7" strokeLinecap="round" />
          <path d="M84 95 V64 C84 48 126 48 126 64 V95" fill="none" stroke="#1F2A5C" strokeWidth="7" strokeLinecap="round" />
          <path d="M58 92 H152 L144 192 C143 198 138 202 132 202 H78 C72 202 67 198 66 192 L58 92Z" fill="#1F2A5C" />
          <rect x="63" y="132" width="84" height="32" fill="#E0A526" />
          <line x1="65" y1="148" x2="145" y2="148" stroke="#B5472E" strokeWidth="2.5" strokeDasharray="6 4" />
        </g>
      )}

      {sceneType === 'saree-hanger' && (
        <g transform="translate(65, 38)">
          <path d="M95 36 C95 16 114 16 114 28 C114 36 95 40 95 48" fill="none" stroke="#1F2A5C" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M24 72 L95 46 L166 72 Z" fill="none" stroke="#6B6159" strokeWidth="6" strokeLinejoin="round" />
          <path d="M40 72 H150 V228 C150 235 144 240 136 240 H54 C46 240 40 235 40 228 V72Z" fill="#1F2A5C" />
          <line x1="68" y1="72" x2="68" y2="240" stroke="#FAF5EA" strokeWidth="1.5" opacity="0.35" />
          <line x1="96" y1="72" x2="96" y2="240" stroke="#FAF5EA" strokeWidth="1.5" opacity="0.35" />
          <line x1="124" y1="72" x2="124" y2="240" stroke="#FAF5EA" strokeWidth="1.5" opacity="0.35" />
          <rect x="40" y="184" width="110" height="32" fill="#E0A526" />
          <path d="M44 200 L56 190 L68 200 L80 190 L92 200 L104 190 L116 200 L128 190 L140 200" fill="none" stroke="#B5472E" strokeWidth="2.5" />
          <polygon points="75,115 83,123 75,131 67,123" fill="#E0A526" />
          <polygon points="115,108 123,116 115,124 107,116" fill="#B5472E" />
          <polygon points="95,148 103,156 95,164 87,156" fill="#E0A526" />
        </g>
      )}

      {sceneType === 'sleeve-desk' && (
        <g transform="translate(45, 65)">
          <rect x="10" y="128" width="210" height="72" rx="12" fill="#FAF5EA" stroke="#E3D8C3" strokeWidth="2" />
          <rect x="26" y="42" width="136" height="104" rx="12" fill="#1F2A5C" stroke="#FAF5EA" strokeWidth="2" />
          <line x1="34" y1="42" x2="154" y2="42" stroke="#E0A526" strokeWidth="4" strokeLinecap="round" />
          <path d="M38 74 Q94 58 150 74" fill="none" stroke="#FAF5EA" strokeWidth="2.2" strokeDasharray="6 4" />
          <path d="M38 98 Q94 82 150 98" fill="none" stroke="#E0A526" strokeWidth="2.2" strokeDasharray="6 4" />
          <path d="M38 122 Q94 106 150 122" fill="none" stroke="#B5472E" strokeWidth="2.2" strokeDasharray="6 4" />
          <rect x="166" y="138" width="42" height="12" rx="4" fill="#3E6B4F" />
          <path d="M172 110 H202 L198 138 H176 Z" fill="#B5472E" />
          <path d="M182 98 Q186 90 182 82" fill="none" stroke="#6B6159" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M192 98 Q196 90 192 82" fill="none" stroke="#6B6159" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}

      {sceneType === 'gift-table' && (
        <g transform="translate(65, 68)">
          <ellipse cx="95" cy="175" rx="88" ry="22" fill="#FAF5EA" stroke="#E3D8C3" strokeWidth="2" />
          <rect x="28" y="64" width="134" height="106" rx="12" fill="#B5472E" />
          <rect x="20" y="42" width="150" height="28" rx="7" fill="#E0A526" />
          <rect x="85" y="42" width="20" height="128" fill="#1F2A5C" />
          <rect x="28" y="108" width="134" height="18" fill="#1F2A5C" opacity="0.92" />
          <path d="M95 42 C68 12 46 28 85 42 Z" fill="#1F2A5C" />
          <path d="M95 42 C122 12 144 28 105 42 Z" fill="#1F2A5C" />
          <rect x="112" y="76" width="38" height="22" rx="5" fill="#FAF5EA" transform="rotate(8 131 87)" />
          <circle cx="120" cy="87" r="2.5" fill="#B5472E" />
        </g>
      )}

      {sceneType === 'pouch-flatlay' && (
        <g transform="translate(55, 72)">
          <rect x="16" y="18" width="178" height="145" rx="18" fill="#FAF5EA" stroke="#E3D8C3" strokeWidth="1.8" />
          <rect x="34" y="42" width="142" height="98" rx="14" fill="#3E6B4F" stroke="#1F2A5C" strokeWidth="2" />
          <line x1="44" y1="42" x2="166" y2="42" stroke="#E0A526" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="156" cy="42" r="7" fill="#E0A526" stroke="#1F2A5C" strokeWidth="2" />
          <path d="M48 74 Q105 58 162 74" fill="none" stroke="#FAF5EA" strokeWidth="2.4" strokeDasharray="6 4" />
          <path d="M48 98 Q105 82 162 98" fill="none" stroke="#E0A526" strokeWidth="2.4" strokeDasharray="6 4" />
          <path d="M48 120 Q105 104 162 120" fill="none" stroke="#FAF5EA" strokeWidth="2" strokeDasharray="5 4" />
        </g>
      )}
    </svg>
  );
}

/**
 * Fallback Pattern Block when any image fails to load
 */
export function PatternBlockFallback({ color = '#F0E6D2', accent = '#1F2A5C', className = 'w-full h-full' }) {
  const uid = React.useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 200 250" className={className} aria-hidden="true">
      <defs>
        <pattern id={`fb_${uid}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <polygon points="12,2 22,12 12,22 2,12" fill="none" stroke={accent} strokeWidth="1" opacity="0.18" />
          <circle cx="12" cy="12" r="1.5" fill="#B5472E" opacity="0.24" />
        </pattern>
      </defs>
      <rect width="200" height="250" fill={color} />
      <rect width="200" height="250" fill={`url(#fb_${uid})`} />
      <circle cx="100" cy="125" r="34" fill="#FAF5EA" opacity="0.7" />
      <polygon points="100,103 122,125 100,147 78,125" fill="none" stroke={accent} strokeWidth="2" opacity="0.5" />
    </svg>
  );
}

/**
 * Process Illustrations: Spin, Dye, Weave, Stitch, Pack
 */
export function ProcessIllustration({ step = 'spin', className = 'w-14 h-14' }) {
  switch (step) {
    case 'spin':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill="#FAF5EA" stroke="#E3D8C3" strokeWidth="1.5" />
          <circle cx="26" cy="32" r="13" stroke="#1F2A5C" strokeWidth="2.2" />
          <circle cx="26" cy="32" r="3" fill="#B5472E" />
          <line x1="26" y1="19" x2="26" y2="45" stroke="#1F2A5C" strokeWidth="1.5" />
          <line x1="13" y1="32" x2="39" y2="32" stroke="#1F2A5C" strokeWidth="1.5" />
          <line x1="26" y1="20" x2="48" y2="28" stroke="#E0A526" strokeWidth="2" />
          <rect x="46" y="24" width="5" height="16" rx="2" fill="#B5472E" />
        </svg>
      );
    case 'dye':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill="#FAF5EA" stroke="#E3D8C3" strokeWidth="1.5" />
          <path d="M18 32 H46 L43 47 C42 50 39 51 32 51 C25 51 22 50 21 47 L18 32Z" fill="#1F2A5C" />
          <path d="M24 32 V20 C24 15 40 15 40 20 V32" stroke="#B5472E" strokeWidth="4" strokeLinecap="round" />
          <path d="M22 39 Q32 35 42 39" stroke="#E0A526" strokeWidth="2" fill="none" />
        </svg>
      );
    case 'weave':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill="#FAF5EA" stroke="#E3D8C3" strokeWidth="1.5" />
          <line x1="22" y1="16" x2="22" y2="48" stroke="#1F2A5C" strokeWidth="2" />
          <line x1="32" y1="16" x2="32" y2="48" stroke="#1F2A5C" strokeWidth="2" />
          <line x1="42" y1="16" x2="42" y2="48" stroke="#1F2A5C" strokeWidth="2" />
          <path d="M14 32 C22 25 42 25 50 32 C42 39 22 39 14 32Z" fill="#B5472E" />
          <circle cx="32" cy="32" r="2.5" fill="#E0A526" />
        </svg>
      );
    case 'stitch':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill="#FAF5EA" stroke="#E3D8C3" strokeWidth="1.5" />
          <path d="M16 38 Q26 26 36 38 T50 34" stroke="#B5472E" strokeWidth="2.4" strokeDasharray="4 3" fill="none" />
          <path d="M16 45 Q26 33 36 45 T50 41" stroke="#3E6B4F" strokeWidth="2" strokeDasharray="4 3" fill="none" />
          <line x1="22" y1="24" x2="44" y2="18" stroke="#1F2A5C" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="24" cy="23.5" r="1.2" fill="#E0A526" />
        </svg>
      );
    case 'pack':
    default:
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill="#FAF5EA" stroke="#E3D8C3" strokeWidth="1.5" />
          <rect x="18" y="22" width="28" height="24" rx="4" fill="#F0E6D2" stroke="#1F2A5C" strokeWidth="2" />
          <line x1="18" y1="34" x2="46" y2="34" stroke="#B5472E" strokeWidth="2" />
          <line x1="32" y1="22" x2="32" y2="46" stroke="#B5472E" strokeWidth="2" />
          <rect x="35" y="18" width="14" height="9" rx="2" fill="#3E6B4F" transform="rotate(12 42 22)" />
        </svg>
      );
  }
}

/**
 * Illustrated Map of Bangladesh Craft Hubs for Contact Page
 */
export function CraftMapIllustration({ className = 'w-full h-auto' }) {
  const hubs = [
    { name: 'Dhaka Studio', x: 185, y: 170, color: '#B5472E', main: true },
    { name: 'Tangail', x: 165, y: 135, color: '#1F2A5C' },
    { name: 'Rajshahi', x: 95, y: 130, color: '#E0A526' },
    { name: 'Jessore', x: 118, y: 205, color: '#3E6B4F' },
    { name: 'Sylhet', x: 265, y: 108, color: '#3E6B4F' },
    { name: 'Dhamrai', x: 158, y: 166, color: '#B5472E' },
    { name: 'Hill Districts', x: 278, y: 245, color: '#1F2A5C' }
  ];

  return (
    <svg
      viewBox="0 0 380 310"
      className={className}
      role="img"
      aria-label="Illustrated craft map showing Dhaka and craft regions across Bangladesh"
    >
      <rect width="380" height="310" rx="16" fill="#F0E6D2" stroke="#E3D8C3" strokeWidth="1.5" />
      <path d="M80 120 Q150 145 185 180 T220 285" fill="none" stroke="#1F2A5C" strokeWidth="3" opacity="0.16" strokeLinecap="round" />
      <path d="M165 40 Q170 115 185 180" fill="none" stroke="#1F2A5C" strokeWidth="2.5" opacity="0.16" strokeLinecap="round" />
      <path d="M275 80 Q225 140 192 190" fill="none" stroke="#1F2A5C" strokeWidth="2" opacity="0.16" strokeLinecap="round" />

      {hubs.slice(1).map((hub) => (
        <line key={hub.name} x1="185" y1="170" x2={hub.x} y2={hub.y} stroke="#B5472E" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.55" />
      ))}

      {hubs.map((hub) => (
        <g key={hub.name} transform={`translate(${hub.x}, ${hub.y})`}>
          {hub.main && <circle cx="0" cy="0" r="14" fill="#B5472E" opacity="0.22" />}
          <circle cx="0" cy="0" r={hub.main ? 7 : 5} fill={hub.color} stroke="#FAF5EA" strokeWidth="2" />
          <rect x="-38" y="10" width="76" height="18" rx="9" fill="#FAF5EA" opacity="0.92" />
          <text x="0" y="22" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#1F2A5C">
            {hub.name}
          </text>
        </g>
      ))}
    </svg>
  );
}

/**
 * Empty State & 404 Unspooled Shuttle Illustration
 */
export function EmptyStateIllustration({ className = 'w-32 h-32 mx-auto' }) {
  return (
    <svg viewBox="0 0 140 120" className={className} fill="none" aria-hidden="true">
      <circle cx="70" cy="60" r="46" fill="#F0E6D2" />
      <path d="M25 60 C42 42, 98 42, 115 60 C98 78, 42 78, 25 60Z" fill="#1F2A5C" stroke="#FAF5EA" strokeWidth="2" />
      <circle cx="70" cy="60" r="8" fill="#E0A526" />
      <path d="M70 60 C82 88, 108 98, 128 84" stroke="#B5472E" strokeWidth="2.5" strokeDasharray="5 4" strokeLinecap="round" />
    </svg>
  );
}
