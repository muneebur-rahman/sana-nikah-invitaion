import React from 'react';

/**
 * Delicate Blue & Silver Botanical Floral Corner Ornament
 * Supports: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
 */
export function FloralCorner({ position = 'top-left', className = '', size = 110 }) {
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
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      style={{
        transform: transforms[position] || 'none',
        pointerEvents: 'none',
      }}
    >
      {/* Subtle corner frame hairline */}
      <path
        d="M8 96 L8 18 C8 12.477 12.477 8 18 8 L96 8"
        stroke="#C5C7CC"
        strokeWidth="0.9"
        strokeOpacity="0.85"
      />
      <path
        d="M14 78 L14 20 C14 16.686 16.686 14 20 14 L78 14"
        stroke="#B8CADB"
        strokeWidth="0.7"
        strokeOpacity="0.7"
      />

      {/* Flowing botanical stem */}
      <path
        d="M16 112 C18 76, 30 48, 52 34 C72 20, 96 15, 118 16"
        stroke="#9398A2"
        strokeWidth="0.95"
        strokeLinecap="round"
        strokeOpacity="0.75"
      />
      <path
        d="M22 86 C34 68, 52 54, 72 46"
        stroke="#B8CADB"
        strokeWidth="0.8"
        strokeLinecap="round"
        strokeOpacity="0.8"
      />

      {/* Powder-blue leaves */}
      <path
        d="M26 70 C18 62, 18 50, 28 48 C34 56, 34 66, 26 70 Z"
        fill="#B8CADB"
        fillOpacity="0.45"
        stroke="#8FA7BE"
        strokeWidth="0.65"
      />
      <path
        d="M46 44 C40 34, 46 22, 56 26 C58 34, 54 42, 46 44 Z"
        fill="#B8CADB"
        fillOpacity="0.5"
        stroke="#8FA7BE"
        strokeWidth="0.65"
      />
      <path
        d="M72 24 C74 14, 86 12, 90 20 C84 26, 78 26, 72 24 Z"
        fill="#C5C7CC"
        fillOpacity="0.42"
        stroke="#9398A2"
        strokeWidth="0.6"
      />
      <path
        d="M36 58 C46 56, 54 62, 50 70 C42 70, 36 66, 36 58 Z"
        fill="#E8DDC9"
        fillOpacity="0.55"
        stroke="#C5C7CC"
        strokeWidth="0.6"
      />
      <path
        d="M18 92 C10 86, 10 76, 18 74 C24 80, 24 88, 18 92 Z"
        fill="#C5C7CC"
        fillOpacity="0.35"
        stroke="#9398A2"
        strokeWidth="0.6"
      />

      {/* Primary delicate rosette blossom at corner */}
      <g transform="translate(28, 28)">
        <circle cx="0" cy="0" r="10.5" fill="#FAF9F6" fillOpacity="0.85" />
        <path
          d="M0 -11 C4 -7, 4 -2, 0 0 C-4 -2, -4 -7, 0 -11 Z"
          fill="#B8CADB"
          fillOpacity="0.7"
          stroke="#26384D"
          strokeWidth="0.45"
          strokeOpacity="0.55"
        />
        <path
          d="M11 0 C7 4, 2 4, 0 0 C2 -4, 7 -4, 11 0 Z"
          fill="#B8CADB"
          fillOpacity="0.7"
          stroke="#26384D"
          strokeWidth="0.45"
          strokeOpacity="0.55"
        />
        <path
          d="M0 11 C-4 7, -4 2, 0 0 C4 2, 4 7, 0 11 Z"
          fill="#B8CADB"
          fillOpacity="0.7"
          stroke="#26384D"
          strokeWidth="0.45"
          strokeOpacity="0.55"
        />
        <path
          d="M-11 0 C-7 -4, -2 -4, 0 0 C-2 4, -7 4, -11 0 Z"
          fill="#B8CADB"
          fillOpacity="0.7"
          stroke="#26384D"
          strokeWidth="0.45"
          strokeOpacity="0.55"
        />
        {/* Diagonal petals */}
        <path
          d="M7.5 -7.5 C7 -2.5, 3 -1, 0 0 C1 -3, 2.5 -7, 7.5 -7.5 Z"
          fill="#E8DDC9"
          fillOpacity="0.85"
          stroke="#9398A2"
          strokeWidth="0.45"
        />
        <path
          d="M7.5 7.5 C2.5 7, 1 3, 0 0 C3 1, 7 2.5, 7.5 7.5 Z"
          fill="#E8DDC9"
          fillOpacity="0.85"
          stroke="#9398A2"
          strokeWidth="0.45"
        />
        <path
          d="M-7.5 7.5 C-7 2.5, -3 1, 0 0 C-1 3, -2.5 7, -7.5 7.5 Z"
          fill="#E8DDC9"
          fillOpacity="0.85"
          stroke="#9398A2"
          strokeWidth="0.45"
        />
        <path
          d="M-7.5 -7.5 C-2.5 -7, -1 -3, 0 0 C-3 -1, -7 -2.5, -7.5 -7.5 Z"
          fill="#E8DDC9"
          fillOpacity="0.85"
          stroke="#9398A2"
          strokeWidth="0.45"
        />
        <circle cx="0" cy="0" r="2.6" fill="#26384D" fillOpacity="0.78" />
        <circle cx="0" cy="0" r="1.1" fill="#E8DDC9" />
      </g>

      {/* Secondary silver bud */}
      <g transform="translate(64, 34)">
        <circle cx="0" cy="0" r="3.5" fill="#B8CADB" fillOpacity="0.6" stroke="#26384D" strokeWidth="0.45" strokeOpacity="0.5" />
        <circle cx="0" cy="0" r="1.2" fill="#FAF9F6" />
      </g>
      <circle cx="96" cy="20" r="2" fill="#C5C7CC" fillOpacity="0.8" />
      <circle cx="20" cy="100" r="2" fill="#C5C7CC" fillOpacity="0.8" />
      <circle cx="106" cy="18" r="1.1" fill="#B8CADB" />
      <circle cx="18" cy="110" r="1.1" fill="#B8CADB" />
    </svg>
  );
}

/**
 * Traditional 8-pointed Islamic Geometric Medallion (Khatam Rosette)
 */
export function IslamicMedallion({ size = 48, className = '', opacity = 0.85 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      style={{ opacity }}
    >
      <circle cx="40" cy="40" r="34" stroke="#C5C7CC" strokeWidth="0.8" strokeDasharray="2 2" />
      <circle cx="40" cy="40" r="28" stroke="#B8CADB" strokeWidth="0.8" />
      {/* Square 1 */}
      <rect
        x="21"
        y="21"
        width="38"
        height="38"
        stroke="#26384D"
        strokeWidth="0.75"
        strokeOpacity="0.55"
        fill="#E8DDC9"
        fillOpacity="0.18"
      />
      {/* Square 2 rotated 45 deg */}
      <rect
        x="21"
        y="21"
        width="38"
        height="38"
        transform="rotate(45 40 40)"
        stroke="#26384D"
        strokeWidth="0.75"
        strokeOpacity="0.55"
        fill="#B8CADB"
        fillOpacity="0.15"
      />
      <circle cx="40" cy="40" r="10" stroke="#9398A2" strokeWidth="0.8" fill="#FAF9F6" />
      <circle cx="40" cy="40" r="4" fill="#B8CADB" stroke="#26384D" strokeWidth="0.6" strokeOpacity="0.6" />
    </svg>
  );
}

/**
 * Refined Ornamental Line Divider
 */
export function OrnamentalDivider({ className = '', width = '100%', maxWidth = 260 }) {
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
        <line x1="8" y1="12" x2="112" y2="12" stroke="url(#divLeft)" strokeWidth="0.9" />
        <line x1="168" y1="12" x2="272" y2="12" stroke="url(#divRight)" strokeWidth="0.9" />
        <path
          d="M140 4 L147 12 L140 20 L133 12 Z"
          fill="#B8CADB"
          fillOpacity="0.38"
          stroke="#9398A2"
          strokeWidth="0.85"
        />
        <circle cx="123" cy="12" r="2" fill="#C5C7CC" />
        <circle cx="157" cy="12" r="2" fill="#C5C7CC" />
        <circle cx="140" cy="12" r="1.6" fill="#26384D" fillOpacity="0.75" />
        <defs>
          <linearGradient id="divLeft" x1="8" y1="12" x2="112" y2="12" gradientUnits="userSpaceOnUse">
            <stop stopColor="#C5C7CC" stopOpacity="0" />
            <stop offset="1" stopColor="#9398A2" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="divRight" x1="168" y1="12" x2="272" y2="12" gradientUnits="userSpaceOnUse">
            <stop stopColor="#9398A2" stopOpacity="0.9" />
            <stop offset="1" stopColor="#C5C7CC" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/**
 * Embossed Metallic Wax Seal with Monogram "S & Z"
 */
export function WaxSealSvg({ size = 86, className = '' }) {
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
        <radialGradient id="waxOuter" cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#F4EFE6" />
          <stop offset="38%" stopColor="#D6DCE4" />
          <stop offset="76%" stopColor="#AEB8C4" />
          <stop offset="100%" stopColor="#808A97" />
        </radialGradient>
        <radialGradient id="waxInner" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#E6EAF0" />
          <stop offset="65%" stopColor="#BCC4CF" />
          <stop offset="100%" stopColor="#8E98A6" />
        </radialGradient>
        <filter id="sealShadow" x="-15%" y="-15%" width="130%" height="135%">
          <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#26384D" floodOpacity="0.28" />
        </filter>
      </defs>

      {/* Organic scalloped wax rim */}
      <path
        d="M55 7 C62 6.5, 67 9.5, 73 11 C79.5 12.5, 86 15, 90 21 C94 26.5, 98 31, 100 38 C102 45, 103 52, 101 59 C99.5 66, 98 73, 93 79.5 C88 86, 82 91, 75 95 C68 99, 61 102, 53.5 101.5 C46 101, 39 99.5, 32.5 96 C26 92.5, 20 87.5, 15.5 81 C11 74.5, 8.5 67, 8 59.5 C7.5 52, 9 44.5, 11.5 37.5 C14 30.5, 17 24, 23 19 C29 14, 35.5 10.5, 42.5 9 C47 8, 51 7.2, 55 7 Z"
        fill="url(#waxOuter)"
        filter="url(#sealShadow)"
        stroke="#7D8794"
        strokeWidth="0.7"
      />
      {/* Pressed rim groove */}
      <circle cx="55" cy="54" r="36" fill="url(#waxInner)" stroke="#FAF9F6" strokeOpacity="0.65" strokeWidth="1" />
      <circle cx="55" cy="54" r="32" stroke="#26384D" strokeOpacity="0.32" strokeWidth="0.9" strokeDasharray="1.8 1.8" />

      {/* Monogram */}
      <text
        x="55"
        y="60"
        textAnchor="middle"
        fill="#26384D"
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
      <circle cx="55" cy="31" r="1.4" fill="#26384D" fillOpacity="0.4" />
      <circle cx="55" cy="77" r="1.4" fill="#26384D" fillOpacity="0.4" />
    </svg>
  );
}

/**
 * Islamic Arch Frame Top Crest (for Main Invitation & Urdu Card)
 */
export function ArchCrest({ className = '' }) {
  return (
    <svg
      viewBox="0 0 320 56"
      width="240"
      height="42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 46 C72 46, 108 38, 160 10 C212 38, 248 46, 300 46"
        stroke="#C5C7CC"
        strokeWidth="1"
      />
      <path
        d="M44 46 C86 46, 118 40, 160 18 C202 40, 234 46, 276 46"
        stroke="#B8CADB"
        strokeWidth="0.85"
      />
      <path
        d="M160 4 L166 11 L160 18 L154 11 Z"
        fill="#B8CADB"
        fillOpacity="0.55"
        stroke="#26384D"
        strokeOpacity="0.45"
        strokeWidth="0.7"
      />
      <circle cx="132" cy="28" r="1.8" fill="#C5C7CC" />
      <circle cx="188" cy="28" r="1.8" fill="#C5C7CC" />
      <circle cx="96" cy="40" r="1.5" fill="#B8CADB" />
      <circle cx="224" cy="40" r="1.5" fill="#B8CADB" />
    </svg>
  );
}
