import React from 'react';

export function CornerFloral({ className = '', position = 'top-left' }) {
  const transforms = {
    'top-left': 'scale(1, 1)',
    'top-right': 'scale(-1, 1)',
    'bottom-left': 'scale(1, -1)',
    'bottom-right': 'scale(-1, -1)',
  };

  return (
    <svg
      viewBox="0 0 220 220"
      className={`floral-corner floral-${position} ${className}`}
      style={{ transform: transforms[position] }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="silverStem" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9fb3c8" />
          <stop offset="50%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#6b839c" />
        </linearGradient>
        <linearGradient id="bluePetalOuter" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#eef6fc" />
          <stop offset="55%" stopColor="#bdd6ea" />
          <stop offset="100%" stopColor="#7fa3c2" />
        </linearGradient>
        <linearGradient id="bluePetalInner" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#5d82a3" />
          <stop offset="60%" stopColor="#a7c7e2" />
          <stop offset="100%" stopColor="#f1f7fc" />
        </linearGradient>
        <linearGradient id="leafBlueGrey" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c7d8e6" />
          <stop offset="60%" stopColor="#8fa8be" />
          <stop offset="100%" stopColor="#5c758c" />
        </linearGradient>
      </defs>

      {/* Delicate corner border filigree */}
      <path
        d="M12 185 L12 36 Q12 12 36 12 L185 12"
        fill="none"
        stroke="url(#silverStem)"
        strokeWidth="1.4"
        opacity="0.85"
      />
      <path
        d="M20 165 L20 42 Q20 20 42 20 L165 20"
        fill="none"
        stroke="url(#silverStem)"
        strokeWidth="0.7"
        strokeDasharray="3 3"
        opacity="0.6"
      />

      {/* Sweeping silver vines */}
      <path
        d="M22 140 Q32 82 62 56 Q96 28 158 22"
        fill="none"
        stroke="url(#silverStem)"
        strokeWidth="1.5"
      />
      <path
        d="M36 112 Q42 74 74 48"
        fill="none"
        stroke="url(#silverStem)"
        strokeWidth="1"
        opacity="0.75"
      />
      <path
        d="M54 68 Q94 54 128 32"
        fill="none"
        stroke="url(#silverStem)"
        strokeWidth="1"
        opacity="0.75"
      />

      {/* Leaves along vines */}
      <path
        d="M28 118 Q10 102 18 84 Q34 94 28 118 Z"
        fill="url(#leafBlueGrey)"
        opacity="0.85"
      />
      <path
        d="M38 94 Q58 96 64 78 Q44 74 38 94 Z"
        fill="url(#leafBlueGrey)"
        opacity="0.78"
      />
      <path
        d="M84 42 Q96 22 114 26 Q104 44 84 42 Z"
        fill="url(#leafBlueGrey)"
        opacity="0.85"
      />
      <path
        d="M112 36 Q126 52 144 40 Q128 24 112 36 Z"
        fill="url(#leafBlueGrey)"
        opacity="0.72"
      />
      <path
        d="M22 142 Q38 148 34 166 Q18 156 22 142 Z"
        fill="url(#leafBlueGrey)"
        opacity="0.75"
      />
      <path
        d="M148 22 Q160 10 174 18 Q164 30 148 22 Z"
        fill="url(#leafBlueGrey)"
        opacity="0.75"
      />

      {/* Main corner rose bloom */}
      <g transform="translate(52, 52)">
        <circle cx="0" cy="0" r="24" fill="url(#bluePetalOuter)" opacity="0.35" />
        <path
          d="M0 -24 C12 -22 22 -12 18 0 C12 8 -12 8 -18 0 C-22 -12 -12 -22 0 -24 Z"
          fill="url(#bluePetalOuter)"
          stroke="#7b9ab6"
          strokeWidth="0.6"
        />
        <path
          d="M24 0 C22 12 12 22 0 18 C-8 12 -8 -12 0 -18 C12 -22 22 -12 24 0 Z"
          fill="url(#bluePetalOuter)"
          stroke="#7b9ab6"
          strokeWidth="0.6"
          opacity="0.9"
        />
        <path
          d="M0 24 C-12 22 -22 12 -18 0 C-12 -8 12 -8 18 0 C22 12 12 22 0 24 Z"
          fill="url(#bluePetalInner)"
          stroke="#6b8aa6"
          strokeWidth="0.6"
          opacity="0.9"
        />
        <path
          d="M-24 0 C-22 -12 -12 -22 0 -18 C8 -12 8 12 0 18 C-12 22 -22 12 -24 0 Z"
          fill="url(#bluePetalInner)"
          stroke="#6b8aa6"
          strokeWidth="0.6"
          opacity="0.88"
        />
        <circle cx="0" cy="0" r="9.5" fill="#d9eaf7" stroke="#5d809e" strokeWidth="0.7" />
        <path
          d="M-5 -2 Q0 -7 5 -2 Q6 4 0 5 Q-6 4 -5 -2 Z"
          fill="#6e91b0"
          opacity="0.85"
        />
        <circle cx="0" cy="0" r="2.6" fill="#f8fbff" />
      </g>

      {/* Secondary blossom top */}
      <g transform="translate(108, 30) scale(0.62)">
        <circle cx="0" cy="0" r="16" fill="url(#bluePetalOuter)" />
        <path
          d="M0 -18 Q12 -10 14 2 Q0 12 -14 2 Q-12 -10 0 -18 Z"
          fill="url(#bluePetalInner)"
          stroke="#6b8aa6"
          strokeWidth="0.8"
        />
        <circle cx="0" cy="0" r="5" fill="#e8f3fc" stroke="#5d809e" strokeWidth="0.8" />
        <circle cx="0" cy="0" r="2" fill="#7c9db9" />
      </g>

      {/* Secondary blossom side */}
      <g transform="translate(30, 108) scale(0.62)">
        <circle cx="0" cy="0" r="16" fill="url(#bluePetalOuter)" />
        <path
          d="M0 -18 Q12 -10 14 2 Q0 12 -14 2 Q-12 -10 0 -18 Z"
          fill="url(#bluePetalInner)"
          stroke="#6b8aa6"
          strokeWidth="0.8"
        />
        <circle cx="0" cy="0" r="5" fill="#e8f3fc" stroke="#5d809e" strokeWidth="0.8" />
        <circle cx="0" cy="0" r="2" fill="#7c9db9" />
      </g>

      {/* Silver dew drops & buds */}
      <circle cx="150" cy="24" r="3" fill="#cbd5e1" stroke="#64748b" strokeWidth="0.6" />
      <circle cx="24" cy="150" r="3" fill="#cbd5e1" stroke="#64748b" strokeWidth="0.6" />
      <circle cx="82" cy="70" r="2.2" fill="#e2e8f0" />
      <circle cx="70" cy="84" r="2" fill="#b8d0e6" />
    </svg>
  );
}

export function FloralDivider({ className = '' }) {
  return (
    <svg
      viewBox="0 0 360 36"
      className={`floral-divider ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="divSilver" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(148,163,184,0)" />
          <stop offset="25%" stopColor="#94a3b8" />
          <stop offset="50%" stopColor="#5c82a3" />
          <stop offset="75%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="rgba(148,163,184,0)" />
        </linearGradient>
      </defs>
      <line x1="10" y1="18" x2="148" y2="18" stroke="url(#divSilver)" strokeWidth="1.2" />
      <line x1="212" y1="18" x2="350" y2="18" stroke="url(#divSilver)" strokeWidth="1.2" />
      {/* Delicate arabesque center */}
      <path
        d="M152 18 Q166 6 180 18 Q194 6 208 18 Q194 30 180 18 Q166 30 152 18 Z"
        fill="#d6e7f5"
        stroke="#6488a8"
        strokeWidth="1.1"
      />
      <circle cx="180" cy="18" r="4.5" fill="#5b80a1" />
      <circle cx="180" cy="18" r="1.8" fill="#f8fafc" />
      <circle cx="136" cy="18" r="2" fill="#94a3b8" />
      <circle cx="224" cy="18" r="2" fill="#94a3b8" />
    </svg>
  );
}

export function IslamicArchHeader({ className = '' }) {
  return (
    <svg
      viewBox="0 0 400 72"
      className={`islamic-arch-header ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="archGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#a3bfd6" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#5d82a3" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#a3bfd6" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Scalloped Islamic arch silhouette */}
      <path
        d="M30 62 Q75 62 95 44 Q120 22 150 32 Q175 8 200 4 Q225 8 250 32 Q280 22 305 44 Q325 62 370 62"
        fill="none"
        stroke="url(#archGrad)"
        strokeWidth="1.5"
      />
      <path
        d="M54 66 Q92 64 112 48 Q134 30 160 38 Q180 16 200 12 Q220 16 240 38 Q266 30 288 48 Q308 64 346 66"
        fill="none"
        stroke="#9bb8d1"
        strokeWidth="0.9"
        strokeDasharray="3 3"
      />
      {/* Crescent & Star jewel */}
      <g transform="translate(200, 26)">
        <path
          d="M-5 -7 A8 8 0 1 0 6 5 A6.2 6.2 0 1 1 -5 -7 Z"
          fill="#5c82a3"
        />
        <polygon
          points="5,-5 6.3,-2 9.5,-2 7,0 7.8,3.2 5,1.3 2.2,3.2 3,0 0.5,-2 3.7,-2"
          fill="#7fa3c2"
        />
      </g>
    </svg>
  );
}

export function WaxSeal({ className = '', cracked = false }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={`wax-seal-svg ${cracked ? 'wax-cracked' : ''} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="waxSilverBlue" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#e5f0fa" />
          <stop offset="35%" stopColor="#9ab9d4" />
          <stop offset="72%" stopColor="#5b7d9c" />
          <stop offset="100%" stopColor="#355069" />
        </radialGradient>
        <radialGradient id="waxInner" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#c9deef" />
          <stop offset="60%" stopColor="#6c8fae" />
          <stop offset="100%" stopColor="#3b5772" />
        </radialGradient>
        <filter id="sealShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#1e3448" floodOpacity="0.4" />
        </filter>
      </defs>

      {/* Organic wax outer rim */}
      <path
        d="M60 8 C74 7 84 13 94 20 C104 28 111 40 112 54 C113 68 108 82 99 93 C90 103 77 111 62 112 C47 113 33 108 23 99 C12 89 7 76 8 61 C9 46 14 32 24 22 C33 13 46 9 60 8 Z"
        fill="url(#waxSilverBlue)"
        filter="url(#sealShadow)"
      />
      {/* Embossed inner ring */}
      <circle
        cx="60"
        cy="60"
        r="38"
        fill="url(#waxInner)"
        stroke="#dce9f5"
        strokeWidth="1.6"
        opacity="0.95"
      />
      <circle
        cx="60"
        cy="60"
        r="33"
        fill="none"
        stroke="#36516b"
        strokeWidth="1"
        strokeDasharray="2.5 2.5"
        opacity="0.7"
      />

      {/* Embossed S & Z Monogram */}
      <text
        x="60"
        y="65"
        textAnchor="middle"
        fill="#f2f7fc"
        fontFamily="'Cinzel Decorative', 'Cinzel', Georgia, serif"
        fontSize="21"
        fontWeight="700"
        letterSpacing="1.5"
        style={{ textShadow: '0 1px 2px rgba(24,42,60,0.6)' }}
      >
        S&amp;Z
      </text>
      {/* Tiny crescent above monogram */}
      <path
        d="M57 36 A4.5 4.5 0 1 0 63 42 A3.6 3.6 0 1 1 57 36 Z"
        fill="#eaf3fb"
        opacity="0.9"
      />
    </svg>
  );
}

export function EnvelopeFloralLining() {
  return (
    <svg
      viewBox="0 0 400 220"
      preserveAspectRatio="xMidYMid slice"
      className="envelope-lining-svg"
      aria-hidden="true"
    >
      <defs>
        <pattern id="damaskPattern" width="60" height="60" patternUnits="userSpaceOnUse">
          <rect width="60" height="60" fill="#dbe9f6" />
          <path
            d="M30 6 Q40 20 30 30 Q20 20 30 6 Z M30 30 Q40 40 30 54 Q20 40 30 30 Z M6 30 Q20 40 30 30 Q20 20 6 30 Z M30 30 Q40 40 54 30 Q40 20 30 30 Z"
            fill="#b8d1e7"
            opacity="0.55"
          />
          <circle cx="30" cy="30" r="3.2" fill="#89acc9" opacity="0.65" />
          <circle cx="0" cy="0" r="2" fill="#9fbcd6" opacity="0.5" />
          <circle cx="60" cy="0" r="2" fill="#9fbcd6" opacity="0.5" />
          <circle cx="0" cy="60" r="2" fill="#9fbcd6" opacity="0.5" />
          <circle cx="60" cy="60" r="2" fill="#9fbcd6" opacity="0.5" />
        </pattern>
      </defs>
      <rect width="400" height="220" fill="url(#damaskPattern)" />
    </svg>
  );
}

export function FloatingPetals() {
  const items = [
    { left: '8%', delay: '0s', duration: '14s', size: 10 },
    { left: '19%', delay: '2.5s', duration: '17s', size: 7 },
    { left: '34%', delay: '1.2s', duration: '15s', size: 9 },
    { left: '52%', delay: '4s', duration: '18s', size: 8 },
    { left: '68%', delay: '0.8s', duration: '13s', size: 11 },
    { left: '83%', delay: '3.2s', duration: '16s', size: 7 },
    { left: '92%', delay: '5s', duration: '19s', size: 9 },
  ];

  return (
    <div className="floating-petals-layer" aria-hidden="true">
      {items.map((item, idx) => (
        <span
          key={idx}
          className="floating-mote"
          style={{
            left: item.left,
            animationDelay: item.delay,
            animationDuration: item.duration,
            width: `${item.size}px`,
            height: `${item.size}px`,
          }}
        />
      ))}
    </div>
  );
}
