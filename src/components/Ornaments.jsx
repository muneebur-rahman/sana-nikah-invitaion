import React, { useId } from 'react';

/**
 * Vintage Blue-Grey Rose & Silver Botanical Corner Ornament
 * Supports: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
 */
export function FloralCorner({ position = 'top-left', className = '', size = 110 }) {
  const uid = useId().replace(/:/g, '');
  const transforms = {
    'top-left': 'none',
    'top-right': 'scaleX(-1)',
    'bottom-left': 'scaleY(-1)',
    'bottom-right': 'scale(-1, -1)',
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      style={{
        transform: transforms[position] || 'none',
        pointerEvents: 'none',
      }}
    >
      <defs>
        <radialGradient id={`roseOuter-${uid}`} cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#D7E1EC" />
          <stop offset="55%" stopColor="#A9BCD0" />
          <stop offset="100%" stopColor="#7C92A9" />
        </radialGradient>
        <radialGradient id={`roseInner-${uid}`} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#EEF3F8" />
          <stop offset="58%" stopColor="#B8C9DA" />
          <stop offset="100%" stopColor="#849AB0" />
        </radialGradient>
        <linearGradient id={`leafBlue-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#CDD9E5" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#8FA4B9" stopOpacity="0.68" />
        </linearGradient>
        <linearGradient id={`leafSilver-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ECEFF4" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#B5BCC7" stopOpacity="0.65" />
        </linearGradient>
      </defs>

      {/* Delicate double silver corner frame hairlines */}
      <path
        d="M8 118 L8 18 C8 12.477 12.477 8 18 8 L118 8"
        stroke="#B8BEC8"
        strokeWidth="0.95"
        strokeOpacity="0.85"
      />
      <path
        d="M14 96 L14 20 C14 16.686 16.686 14 20 14 L96 14"
        stroke="#9DB0C4"
        strokeWidth="0.7"
        strokeOpacity="0.75"
      />
      <circle cx="14" cy="14" r="1.6" fill="#C5CAD2" />

      {/* Sweeping silver-grey botanical stems */}
      <path
        d="M19 136 C20 94, 34 62, 59 42 C82 24, 110 17, 138 18"
        stroke="#8E96A3"
        strokeWidth="0.95"
        strokeLinecap="round"
        strokeOpacity="0.78"
      />
      <path
        d="M25 104 C39 81, 58 63, 84 52"
        stroke="#9DB0C4"
        strokeWidth="0.8"
        strokeLinecap="round"
        strokeOpacity="0.82"
      />
      <path
        d="M42 40 C62 34, 88 28, 114 33"
        stroke="#B5BCC7"
        strokeWidth="0.7"
        strokeLinecap="round"
        strokeOpacity="0.75"
      />

      {/* Dusty blue-grey & silver foliage leaves */}
      <path
        d="M26 86 C14 77, 14 61, 27 58 C34 68, 34 79, 26 86 Z"
        fill={`url(#leafBlue-${uid})`}
        stroke="#7D93AA"
        strokeWidth="0.65"
      />
      <path d="M27 59 C26 69, 26 78, 26 85" stroke="#FAF7F0" strokeWidth="0.5" strokeOpacity="0.7" />

      <path
        d="M52 52 C43 40, 49 24, 62 28 C66 38, 60 48, 52 52 Z"
        fill={`url(#leafBlue-${uid})`}
        stroke="#7D93AA"
        strokeWidth="0.65"
      />
      <path d="M61 29 C58 38, 55 46, 52 51" stroke="#FAF7F0" strokeWidth="0.5" strokeOpacity="0.65" />

      <path
        d="M84 26 C86 14, 100 11, 106 20 C99 28, 91 28, 84 26 Z"
        fill={`url(#leafSilver-${uid})`}
        stroke="#8E96A3"
        strokeWidth="0.6"
      />
      <path
        d="M44 68 C57 65, 66 72, 62 82 C52 82, 45 77, 44 68 Z"
        fill={`url(#leafSilver-${uid})`}
        stroke="#8E96A3"
        strokeWidth="0.6"
      />
      <path
        d="M20 114 C10 106, 10 93, 21 90 C28 97, 27 108, 20 114 Z"
        fill={`url(#leafSilver-${uid})`}
        stroke="#8E96A3"
        strokeWidth="0.6"
      />
      <path
        d="M66 47 C76 42, 85 45, 84 54 C76 56, 69 53, 66 47 Z"
        fill={`url(#leafBlue-${uid})`}
        stroke="#7D93AA"
        strokeWidth="0.55"
      />

      {/* Primary layered muted blue-grey vintage rose at corner */}
      <g transform="translate(34, 34)">
        {/* Outer rose petals */}
        <path
          d="M0 -18 C9 -18, 15 -10, 12 -2 C6 -4, -6 -4, -12 -2 C-15 -10, -9 -18, 0 -18 Z"
          fill={`url(#roseOuter-${uid})`}
          stroke="#5F748B"
          strokeWidth="0.5"
          strokeOpacity="0.65"
        />
        <path
          d="M18 0 C18 9, 10 15, 2 12 C4 6, 4 -6, 2 -12 C10 -15, 18 -9, 18 0 Z"
          fill={`url(#roseOuter-${uid})`}
          stroke="#5F748B"
          strokeWidth="0.5"
          strokeOpacity="0.65"
        />
        <path
          d="M0 18 C-9 18, -15 10, -12 2 C-6 4, 6 4, 12 2 C15 10, 9 18, 0 18 Z"
          fill={`url(#roseOuter-${uid})`}
          stroke="#5F748B"
          strokeWidth="0.5"
          strokeOpacity="0.65"
        />
        <path
          d="M-18 0 C-18 -9, -10 -15, -2 -12 C-4 -6, -4 6, -2 12 C-10 15, -18 9, -18 0 Z"
          fill={`url(#roseOuter-${uid})`}
          stroke="#5F748B"
          strokeWidth="0.5"
          strokeOpacity="0.65"
        />

        {/* Mid layered petals rotated */}
        <g transform="rotate(45)">
          <path
            d="M0 -13.5 C6.5 -13.5, 11 -7.5, 8.5 -1 C4 -2.5, -4 -2.5, -8.5 -1 C-11 -7.5, -6.5 -13.5, 0 -13.5 Z"
            fill={`url(#roseInner-${uid})`}
            stroke="#6C8197"
            strokeWidth="0.45"
            strokeOpacity="0.6"
          />
          <path
            d="M13.5 0 C13.5 6.5, 7.5 11, 1 8.5 C2.5 4, 2.5 -4, 1 -8.5 C7.5 -11, 13.5 -6.5, 13.5 0 Z"
            fill={`url(#roseInner-${uid})`}
            stroke="#6C8197"
            strokeWidth="0.45"
            strokeOpacity="0.6"
          />
          <path
            d="M0 13.5 C-6.5 13.5, -11 7.5, -8.5 1 C-4 2.5, 4 2.5, 8.5 1 C11 7.5, 6.5 13.5, 0 13.5 Z"
            fill={`url(#roseInner-${uid})`}
            stroke="#6C8197"
            strokeWidth="0.45"
            strokeOpacity="0.6"
          />
          <path
            d="M-13.5 0 C-13.5 -6.5, -7.5 -11, -1 -8.5 C-2.5 -4, -2.5 4, -1 8.5 C-7.5 11, -13.5 6.5, -13.5 0 Z"
            fill={`url(#roseInner-${uid})`}
            stroke="#6C8197"
            strokeWidth="0.45"
            strokeOpacity="0.6"
          />
        </g>

        {/* Inner rose swirl cup */}
        <circle cx="0" cy="0" r="6.4" fill="#A2B6CA" stroke="#5D7288" strokeWidth="0.45" />
        <path
          d="M-4.2 1.2 C-4.2 -3, 1.5 -4.8, 4 -1.6 C5.2 0, 3.6 4.2, -0.4 4.2 C-3 4.2, -3.5 0.5, -1 -0.8 C1.2 -1.8, 2.5 0.5, 0.8 1.8"
          fill="none"
          stroke="#FAF7F0"
          strokeWidth="0.75"
          strokeLinecap="round"
        />
        <circle cx="0" cy="0" r="1.4" fill="#4B6077" fillOpacity="0.82" />
      </g>

      {/* Companion blue-grey rosebuds along branches */}
      <g transform="translate(76, 36) rotate(18)">
        <ellipse cx="0" cy="0" rx="6.2" ry="4.8" fill={`url(#roseInner-${uid})`} stroke="#6B8096" strokeWidth="0.5" />
        <path d="M-4 -1 C-1 -3.5, 2.5 -2.5, 4 0.5" stroke="#FAF7F0" strokeWidth="0.6" strokeLinecap="round" />
        <path d="M-6 2 L-9 4 L-5 5" fill="#8FA4B9" fillOpacity="0.7" />
      </g>
      <g transform="translate(36, 76) rotate(-72)">
        <ellipse cx="0" cy="0" rx="5.5" ry="4.2" fill={`url(#roseInner-${uid})`} stroke="#6B8096" strokeWidth="0.5" />
        <path d="M-3.5 -0.8 C-1 -3, 2 -2, 3.5 0.5" stroke="#FAF7F0" strokeWidth="0.55" strokeLinecap="round" />
      </g>

      {/* Delicate baby's-breath silver pearl accents */}
      <circle cx="114" cy="21" r="2.2" fill="#E4E7EC" stroke="#8E96A3" strokeWidth="0.5" />
      <circle cx="124" cy="18" r="1.3" fill="#B7C8D8" />
      <circle cx="21" cy="116" r="2.2" fill="#E4E7EC" stroke="#8E96A3" strokeWidth="0.5" />
      <circle cx="18" cy="126" r="1.3" fill="#B7C8D8" />
      <circle cx="91" cy="49" r="1.5" fill="#C5CAD2" />
      <circle cx="51" cy="89" r="1.5" fill="#C5CAD2" />
    </svg>
  );
}

/**
 * Intricate 8-Pointed Islamic Geometric & Floral Medallion (Khatam Rosette)
 */
export function IslamicMedallion({ size = 54, className = '', opacity = 0.92 }) {
  const uid = useId().replace(/:/g, '');
  const angles = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      style={{ opacity }}
    >
      <defs>
        <radialGradient id={`medGlow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="70%" stopColor="#F5EFE3" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#E4E7EC" stopOpacity="0.45" />
        </radialGradient>
        <linearGradient id={`medSilver-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9FA7B4" />
          <stop offset="50%" stopColor="#D7DCE3" />
          <stop offset="100%" stopColor="#858E9B" />
        </linearGradient>
      </defs>

      {/* Soft ivory & silver medallion backing */}
      <circle cx="60" cy="60" r="52" fill={`url(#medGlow-${uid})`} />

      {/* Outer beaded & scalloped silver rings */}
      <circle
        cx="60"
        cy="60"
        r="53"
        stroke={`url(#medSilver-${uid})`}
        strokeWidth="0.9"
        strokeDasharray="1.8 3.2"
      />
      <circle cx="60" cy="60" r="47.5" stroke="#B7C8D8" strokeWidth="0.85" />
      <circle cx="60" cy="60" r="44" stroke="#8E96A3" strokeWidth="0.6" strokeOpacity="0.65" />

      {/* 8 Botanical floral petals around the geometric frame */}
      {angles.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 60 60)`}>
          <path
            d="M60 11 C64.2 17, 64.2 24.5, 60 28 C55.8 24.5, 55.8 17, 60 11 Z"
            fill="#B7C8D8"
            fillOpacity="0.42"
            stroke="#6F869E"
            strokeWidth="0.65"
          />
          <circle cx="60" cy="9" r="1.35" fill="#C5CAD2" stroke="#6F869E" strokeWidth="0.45" />
        </g>
      ))}

      {/* Interlaced 8-pointed Islamic Khatam star (two rotated squares) */}
      <rect
        x="31"
        y="31"
        width="58"
        height="58"
        stroke="#24364A"
        strokeWidth="0.85"
        strokeOpacity="0.58"
        fill="#E8DEC9"
        fillOpacity="0.22"
      />
      <rect
        x="31"
        y="31"
        width="58"
        height="58"
        transform="rotate(45 60 60)"
        stroke="#24364A"
        strokeWidth="0.85"
        strokeOpacity="0.58"
        fill="#B7C8D8"
        fillOpacity="0.2"
      />

      {/* Inner 8-petal floral rosette */}
      <circle cx="60" cy="60" r="21" fill="#FAF7F0" stroke="#9EA6B3" strokeWidth="0.8" />
      {angles.map((deg) => (
        <path
          key={`in-${deg}`}
          transform={`rotate(${deg} 60 60)`}
          d="M60 41 C63.2 46, 63.2 52.5, 60 56 C56.8 52.5, 56.8 46, 60 41 Z"
          fill="#9DB0C4"
          fillOpacity="0.48"
          stroke="#43576E"
          strokeWidth="0.5"
        />
      ))}

      {/* Center pearl-silver & dusty blue jewel */}
      <circle cx="60" cy="60" r="9.5" fill="#FAF7F0" stroke="#8E96A3" strokeWidth="0.85" />
      <circle cx="60" cy="60" r="5.2" fill="#9DB0C4" stroke="#24364A" strokeWidth="0.6" strokeOpacity="0.65" />
      <circle cx="60" cy="60" r="2" fill="#FAF7F0" />
    </svg>
  );
}

/**
 * Islamic Geometric Floral Medallion flanked by delicate horizontal ornamental lines on both sides
 */
export function MedallionCrest({
  medallionSize = 54,
  className = '',
  maxWidth = 340,
  opacity = 0.94,
}) {
  const uid = useId().replace(/:/g, '');

  return (
    <div
      className={className}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.55rem',
        width: '100%',
        maxWidth,
        margin: '0 auto',
      }}
      aria-hidden="true"
    >
      {/* Left delicate horizontal ornamental line */}
      <svg
        viewBox="0 0 110 20"
        style={{ flex: 1, height: 18, minWidth: 36 }}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`crestL-${uid}`} x1="0" y1="10" x2="104" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C5CAD2" stopOpacity="0" />
            <stop offset="45%" stopColor="#9DB0C4" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#8E96A3" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <line x1="2" y1="10" x2="102" y2="10" stroke={`url(#crestL-${uid})`} strokeWidth="0.9" />
        <line x1="28" y1="7" x2="94" y2="7" stroke={`url(#crestL-${uid})`} strokeWidth="0.45" strokeOpacity="0.55" />
        <line x1="28" y1="13" x2="94" y2="13" stroke={`url(#crestL-${uid})`} strokeWidth="0.45" strokeOpacity="0.55" />
        <path d="M98 6.5 L103 10 L98 13.5 L93 10 Z" fill="#B7C8D8" fillOpacity="0.55" stroke="#8E96A3" strokeWidth="0.65" />
        <circle cx="83" cy="10" r="1.6" fill="#C5CAD2" />
        <circle cx="62" cy="10" r="1.2" fill="#9DB0C4" />
      </svg>

      <IslamicMedallion size={medallionSize} opacity={opacity} />

      {/* Right delicate horizontal ornamental line */}
      <svg
        viewBox="0 0 110 20"
        style={{ flex: 1, height: 18, minWidth: 36 }}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`crestR-${uid}`} x1="6" y1="10" x2="108" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8E96A3" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#9DB0C4" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#C5CAD2" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="8" y1="10" x2="108" y2="10" stroke={`url(#crestR-${uid})`} strokeWidth="0.9" />
        <line x1="16" y1="7" x2="82" y2="7" stroke={`url(#crestR-${uid})`} strokeWidth="0.45" strokeOpacity="0.55" />
        <line x1="16" y1="13" x2="82" y2="13" stroke={`url(#crestR-${uid})`} strokeWidth="0.45" strokeOpacity="0.55" />
        <path d="M12 6.5 L17 10 L12 13.5 L7 10 Z" fill="#B7C8D8" fillOpacity="0.55" stroke="#8E96A3" strokeWidth="0.65" />
        <circle cx="27" cy="10" r="1.6" fill="#C5CAD2" />
        <circle cx="48" cy="10" r="1.2" fill="#9DB0C4" />
      </svg>
    </div>
  );
}

/**
 * Symmetrical Muted Blue-Grey Rose & Silver Garland Crest (for top/bottom invitation framing)
 */
export function SymmetricalRoseSwag({ className = '', maxWidth = 340, flipped = false }) {
  const uid = useId().replace(/:/g, '');

  return (
    <div
      className={className}
      style={{
        display: 'flex',
        justifyContent: 'center',
        width: '100%',
        maxWidth,
        margin: '0 auto',
        transform: flipped ? 'scaleY(-1)' : 'none',
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 360 66" width="100%" height="66" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id={`swagRose-${uid}`} cx="38%" cy="34%" r="66%">
            <stop offset="0%" stopColor="#E4ECF4" />
            <stop offset="55%" stopColor="#A6BACF" />
            <stop offset="100%" stopColor="#778FA6" />
          </radialGradient>
          <linearGradient id={`swagLineL-${uid}`} x1="8" y1="36" x2="145" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C5CAD2" stopOpacity="0" />
            <stop offset="100%" stopColor="#8E96A3" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id={`swagLineR-${uid}`} x1="215" y1="36" x2="352" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8E96A3" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#C5CAD2" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Symmetrical silver filigree lines */}
        <path d="M12 36 Q84 36 146 28" stroke={`url(#swagLineL-${uid})`} strokeWidth="0.9" />
        <path d="M348 36 Q276 36 214 28" stroke={`url(#swagLineR-${uid})`} strokeWidth="0.9" />
        <path d="M44 41 Q102 42 152 33" stroke="#B7C8D8" strokeWidth="0.65" strokeOpacity="0.8" />
        <path d="M316 41 Q258 42 208 33" stroke="#B7C8D8" strokeWidth="0.65" strokeOpacity="0.8" />

        {/* Symmetrical leaves left & right */}
        {[-1, 1].map((dir) => (
          <g key={dir} transform={`translate(180, 32) scale(${dir}, 1)`}>
            <path
              d="M16 -2 C28 -14, 44 -14, 52 -3 C40 4, 26 4, 16 -2 Z"
              fill="#B7C8D8"
              fillOpacity="0.58"
              stroke="#6F869E"
              strokeWidth="0.6"
            />
            <path
              d="M22 4 C34 14, 48 13, 55 4 C43 -1, 30 -1, 22 4 Z"
              fill="#D9DEE6"
              fillOpacity="0.65"
              stroke="#8E96A3"
              strokeWidth="0.55"
            />
            <path
              d="M54 -1 C66 -10, 78 -8, 84 0 C74 5, 62 4, 54 -1 Z"
              fill="#B7C8D8"
              fillOpacity="0.45"
              stroke="#7D93AA"
              strokeWidth="0.55"
            />
            {/* Flanking rosebud */}
            <g transform="translate(46, -10) rotate(-14)">
              <ellipse cx="0" cy="0" rx="6.5" ry="4.8" fill={`url(#swagRose-${uid})`} stroke="#60768C" strokeWidth="0.5" />
              <path d="M-4 -1 C-1 -3.5, 2.5 -2.5, 4 0.5" stroke="#FAF7F0" strokeWidth="0.6" strokeLinecap="round" />
            </g>
            {/* Pearl buds */}
            <circle cx="94" cy="2" r="2.2" fill="#E4E7EC" stroke="#8E96A3" strokeWidth="0.5" />
            <circle cx="106" cy="4" r="1.4" fill="#B7C8D8" />
            <circle cx="70" cy="7" r="1.4" fill="#C5CAD2" />
          </g>
        ))}

        {/* Center muted blue-grey full rose */}
        <g transform="translate(180, 31)">
          <circle cx="0" cy="0" r="14.5" fill="#FAF7F0" fillOpacity="0.65" />
          <path
            d="M0 -15 C7.5 -15, 12.5 -8.5, 10 -1.5 C5 -3.5, -5 -3.5, -10 -1.5 C-12.5 -8.5, -7.5 -15, 0 -15 Z"
            fill={`url(#swagRose-${uid})`}
            stroke="#5D7288"
            strokeWidth="0.5"
          />
          <path
            d="M15 0 C15 7.5, 8.5 12.5, 1.5 10 C3.5 5, 3.5 -5, 1.5 -10 C8.5 -12.5, 15 -7.5, 15 0 Z"
            fill={`url(#swagRose-${uid})`}
            stroke="#5D7288"
            strokeWidth="0.5"
          />
          <path
            d="M0 15 C-7.5 15, -12.5 8.5, -10 1.5 C-5 3.5, 5 3.5, 10 1.5 C12.5 8.5, 7.5 15, 0 15 Z"
            fill={`url(#swagRose-${uid})`}
            stroke="#5D7288"
            strokeWidth="0.5"
          />
          <path
            d="M-15 0 C-15 -7.5, -8.5 -12.5, -1.5 -10 C-3.5 -5, -3.5 5, -1.5 10 C-8.5 12.5, -15 7.5, -15 0 Z"
            fill={`url(#swagRose-${uid})`}
            stroke="#5D7288"
            strokeWidth="0.5"
          />
          <circle cx="0" cy="0" r="6" fill="#9BB0C5" stroke="#5D7288" strokeWidth="0.45" />
          <path
            d="M-3.8 1 C-3.8 -2.6, 1.4 -4.2, 3.5 -1.4 C4.6 0, 3.2 3.8, -0.3 3.8 C-2.6 3.8, -3 0.4, -0.8 -0.7"
            fill="none"
            stroke="#FAF7F0"
            strokeWidth="0.7"
            strokeLinecap="round"
          />
          <circle cx="0" cy="0" r="1.4" fill="#24364A" fillOpacity="0.72" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Symmetrical Vertical Muted Blue-Grey Rose Garland for Main Invitation Backdrop
 */
export function SideRoseGarland({ side = 'left', className = '' }) {
  const uid = useId().replace(/:/g, '');
  const isRight = side === 'right';

  return (
    <svg
      viewBox="0 0 140 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      style={{
        transform: isRight ? 'scaleX(-1)' : 'none',
        pointerEvents: 'none',
      }}
    >
      <defs>
        <radialGradient id={`sideRose-${uid}`} cx="36%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#E1EAF3" />
          <stop offset="56%" stopColor="#9FB4C9" />
          <stop offset="100%" stopColor="#7289A0" />
        </radialGradient>
      </defs>

      {/* Delicate vertical silver vine */}
      <path
        d="M28 24 C48 92, 18 164, 38 244 C56 320, 20 398, 36 492"
        stroke="#9AA3B0"
        strokeWidth="0.9"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      <path
        d="M16 40 L16 480"
        stroke="#C5CAD2"
        strokeWidth="0.6"
        strokeOpacity="0.55"
        strokeDasharray="3 4"
      />

      {/* Leaves along vine */}
      {[74, 156, 240, 330, 418].map((cy, idx) => (
        <g key={cy} transform={`translate(${idx % 2 === 0 ? 34 : 28}, ${cy})`}>
          <path
            d="M0 0 C16 -12, 34 -8, 40 4 C26 12, 10 10, 0 0 Z"
            fill={idx % 2 === 0 ? '#B7C8D8' : '#D9DEE6'}
            fillOpacity="0.5"
            stroke="#7D93AA"
            strokeWidth="0.6"
          />
          <path
            d="M-2 10 C12 22, 28 24, 36 14 C24 8, 8 6, -2 10 Z"
            fill="#B7C8D8"
            fillOpacity="0.38"
            stroke="#8E96A3"
            strokeWidth="0.55"
          />
        </g>
      ))}

      {/* Three muted blue-grey roses symmetrically placed */}
      {[110, 260, 410].map((cy, idx) => (
        <g key={`r-${cy}`} transform={`translate(${idx === 1 ? 42 : 34}, ${cy}) scale(${idx === 1 ? 1.05 : 0.88})`}>
          <path
            d="M0 -16 C8 -16, 13 -9, 10.5 -1.5 C5 -3.5, -5 -3.5, -10.5 -1.5 C-13 -9, -8 -16, 0 -16 Z"
            fill={`url(#sideRose-${uid})`}
            stroke="#5E7389"
            strokeWidth="0.5"
            strokeOpacity="0.6"
          />
          <path
            d="M16 0 C16 8, 9 13, 1.5 10.5 C3.5 5, 3.5 -5, 1.5 -10.5 C9 -13, 16 -8, 16 0 Z"
            fill={`url(#sideRose-${uid})`}
            stroke="#5E7389"
            strokeWidth="0.5"
            strokeOpacity="0.6"
          />
          <path
            d="M0 16 C-8 16, -13 9, -10.5 1.5 C-5 3.5, 5 3.5, 10.5 1.5 C13 9, 8 16, 0 16 Z"
            fill={`url(#sideRose-${uid})`}
            stroke="#5E7389"
            strokeWidth="0.5"
            strokeOpacity="0.6"
          />
          <path
            d="M-16 0 C-16 -8, -9 -13, -1.5 -10.5 C-3.5 -5, -3.5 5, -1.5 10.5 C-9 13, -16 8, -16 0 Z"
            fill={`url(#sideRose-${uid})`}
            stroke="#5E7389"
            strokeWidth="0.5"
            strokeOpacity="0.6"
          />
          <circle cx="0" cy="0" r="6" fill="#A2B6CA" stroke="#5E7389" strokeWidth="0.45" />
          <path
            d="M-3.6 1 C-3.6 -2.4, 1.2 -4, 3.3 -1.2 C4.3 0, 3 3.5, -0.4 3.5"
            fill="none"
            stroke="#FAF7F0"
            strokeWidth="0.7"
            strokeLinecap="round"
          />
          <circle cx="0" cy="0" r="1.3" fill="#24364A" fillOpacity="0.68" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Refined Ornamental Line Divider
 */
export function OrnamentalDivider({ className = '', width = '100%', maxWidth = 260 }) {
  const uid = useId().replace(/:/g, '');

  return (
    <div
      className={className}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width,
        maxWidth,
        margin: '0 auto',
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 280 24" width="100%" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={`divLeft-${uid}`} x1="8" y1="12" x2="112" y2="12" gradientUnits="userSpaceOnUse">
            <stop stopColor="#C5CAD2" stopOpacity="0" />
            <stop offset="1" stopColor="#8E96A3" stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id={`divRight-${uid}`} x1="168" y1="12" x2="272" y2="12" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8E96A3" stopOpacity="0.92" />
            <stop offset="1" stopColor="#C5CAD2" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="8" y1="12" x2="112" y2="12" stroke={`url(#divLeft-${uid})`} strokeWidth="0.9" />
        <line x1="168" y1="12" x2="272" y2="12" stroke={`url(#divRight-${uid})`} strokeWidth="0.9" />
        <path
          d="M140 4 L147 12 L140 20 L133 12 Z"
          fill="#B7C8D8"
          fillOpacity="0.42"
          stroke="#8E96A3"
          strokeWidth="0.85"
        />
        <circle cx="123" cy="12" r="2" fill="#C5CAD2" />
        <circle cx="157" cy="12" r="2" fill="#C5CAD2" />
        <circle cx="140" cy="12" r="1.6" fill="#24364A" fillOpacity="0.75" />
      </svg>
    </div>
  );
}

/**
 * Embossed Metallic Wax Seal with Monogram "S & Z"
 */
export function WaxSealSvg({ size = 86, className = '' }) {
  const uid = useId().replace(/:/g, '');

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 110 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Wax seal S and Z"
    >
      <defs>
        <radialGradient id={`waxOuter-${uid}`} cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#F5F1E8" />
          <stop offset="38%" stopColor="#D6DCE5" />
          <stop offset="76%" stopColor="#AEB9C6" />
          <stop offset="100%" stopColor="#7F8A98" />
        </radialGradient>
        <radialGradient id={`waxInner-${uid}`} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#E8ECF2" />
          <stop offset="65%" stopColor="#BCC5D0" />
          <stop offset="100%" stopColor="#8D98A6" />
        </radialGradient>
        <filter id={`sealShadow-${uid}`} x="-15%" y="-15%" width="130%" height="135%">
          <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#24364A" floodOpacity="0.28" />
        </filter>
      </defs>

      <path
        d="M55 7 C62 6.5, 67 9.5, 73 11 C79.5 12.5, 86 15, 90 21 C94 26.5, 98 31, 100 38 C102 45, 103 52, 101 59 C99.5 66, 98 73, 93 79.5 C88 86, 82 91, 75 95 C68 99, 61 102, 53.5 101.5 C46 101, 39 99.5, 32.5 96 C26 92.5, 20 87.5, 15.5 81 C11 74.5, 8.5 67, 8 59.5 C7.5 52, 9 44.5, 11.5 37.5 C14 30.5, 17 24, 23 19 C29 14, 35.5 10.5, 42.5 9 C47 8, 51 7.2, 55 7 Z"
        fill={`url(#waxOuter-${uid})`}
        filter={`url(#sealShadow-${uid})`}
        stroke="#7D8794"
        strokeWidth="0.7"
      />
      <circle cx="55" cy="54" r="36" fill={`url(#waxInner-${uid})`} stroke="#FAF7F0" strokeOpacity="0.68" strokeWidth="1" />
      <circle cx="55" cy="54" r="32" stroke="#24364A" strokeOpacity="0.32" strokeWidth="0.9" strokeDasharray="1.8 1.8" />

      <text
        x="55"
        y="60"
        textAnchor="middle"
        fill="#24364A"
        fillOpacity="0.88"
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: '23px',
          fontWeight: 600,
          letterSpacing: '0.06em',
        }}
      >
        S &amp; Z
      </text>
      <circle cx="55" cy="31" r="1.4" fill="#24364A" fillOpacity="0.4" />
      <circle cx="55" cy="77" r="1.4" fill="#24364A" fillOpacity="0.4" />
    </svg>
  );
}

/**
 * Islamic Arch Frame Top Crest (for Main Invitation & Urdu Card)
 */
export function ArchCrest({ className = '' }) {
  return (
    <svg
      viewBox="0 0 320 58"
      width="248"
      height="45"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 48 C68 48, 108 39, 160 10 C212 39, 252 48, 304 48"
        stroke="#BFC5CF"
        strokeWidth="1"
      />
      <path
        d="M42 48 C84 48, 118 41, 160 18 C202 41, 236 48, 278 48"
        stroke="#9DB0C4"
        strokeWidth="0.85"
      />
      <path
        d="M160 3 L166.5 11 L160 19 L153.5 11 Z"
        fill="#B7C8D8"
        fillOpacity="0.6"
        stroke="#24364A"
        strokeOpacity="0.48"
        strokeWidth="0.7"
      />
      <circle cx="160" cy="11" r="1.5" fill="#FAF7F0" />
      <circle cx="132" cy="29" r="1.9" fill="#C5CAD2" />
      <circle cx="188" cy="29" r="1.9" fill="#C5CAD2" />
      <circle cx="96" cy="41" r="1.5" fill="#9DB0C4" />
      <circle cx="224" cy="41" r="1.5" fill="#9DB0C4" />
    </svg>
  );
}
