import React from 'react';

/**
 * Hanging Moroccan/Rajasthani golden lantern with warm glowing inner flame.
 */
export function HangingLantern({ className = 'w-12 h-28', slow = false }) {
  return (
    <svg
      viewBox="0 0 60 150"
      className={`${className} ${slow ? 'animate-lantern-slow' : 'animate-lantern'}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="lantern-glow" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="#FFF7D6" stopOpacity="1" />
          <stop offset="55%" stopColor="#F5C663" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#D9821E" stopOpacity="0.15" />
        </radialGradient>
        <linearGradient id="lantern-brass" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8C681B" />
          <stop offset="50%" stopColor="#E8CD82" />
          <stop offset="100%" stopColor="#8C681B" />
        </linearGradient>
      </defs>

      {/* Chain */}
      <line x1="30" y1="0" x2="30" y2="54" stroke="#C9A24B" strokeWidth="1.6" strokeDasharray="3 2" />
      <circle cx="30" cy="56" r="3.5" fill="none" stroke="#C9A24B" strokeWidth="1.6" />

      {/* Dome cap */}
      <path d="M18 74 Q30 56 42 74 Z" fill="url(#lantern-brass)" />
      <rect x="15" y="74" width="30" height="4" rx="2" fill="#8C681B" />

      {/* Lantern body with warm glow */}
      <ellipse cx="30" cy="96" rx="18" ry="20" fill="url(#lantern-glow)" opacity="0.45" />
      <path
        d="M17 78 L43 78 L40 112 L20 112 Z"
        fill="url(#lantern-glow)"
        stroke="#9A7426"
        strokeWidth="1.8"
      />
      {/* Jaali filigree mullions */}
      <path
        d="M24 78 L25 112 M36 78 L35 112 M18 92 Q30 84 42 92"
        fill="none"
        stroke="#8C681B"
        strokeWidth="1.2"
      />

      {/* Base & tassel */}
      <path d="M18 112 L42 112 L34 122 L26 122 Z" fill="url(#lantern-brass)" />
      <circle cx="30" cy="126" r="2.5" fill="#C9A24B" />
      <path d="M30 128 L27 142 M30 128 L30 145 M30 128 L33 142" stroke="#C9A24B" strokeWidth="1.1" />
    </svg>
  );
}

/**
 * Carved Rajasthani/Mughal scalloped arch frame overlay for the Hero.
 */
export function MughalArchTop({ className = 'w-full h-auto' }) {
  return (
    <svg
      viewBox="0 0 900 220"
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="arch-gold" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#9A7426" />
          <stop offset="25%" stopColor="#E8CD82" />
          <stop offset="50%" stopColor="#C9A24B" />
          <stop offset="75%" stopColor="#E8CD82" />
          <stop offset="100%" stopColor="#9A7426" />
        </linearGradient>
      </defs>

      {/* Outer spandrel carved golden border */}
      <path
        d="M0 0 H900 V220 C845 135 760 95 660 88 C585 84 510 55 450 22 C390 55 315 84 240 88 C140 95 55 135 0 220 Z"
        fill="url(#arch-gold)"
        opacity="0.16"
      />

      {/* Scalloped cusped Mughal arch (mehrab) */}
      <path
        d="M16 218
           Q48 164 88 158
           Q112 120 156 118
           Q186 86 230 90
           Q268 62 314 70
           Q354 44 398 52
           Q426 24 450 18
           Q474 24 502 52
           Q546 44 586 70
           Q632 62 670 90
           Q714 86 744 118
           Q788 120 812 158
           Q852 164 884 218"
        fill="none"
        stroke="url(#arch-gold)"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Inner fine filigree arch */}
      <path
        d="M34 218
           Q64 172 100 166
           Q124 132 164 130
           Q194 98 236 102
           Q272 75 316 82
           Q356 58 398 65
           Q426 38 450 32
           Q474 38 502 65
           Q544 58 584 82
           Q628 75 664 102
           Q706 98 736 130
           Q776 132 800 166
           Q836 172 866 218"
        fill="none"
        stroke="#9A7426"
        strokeWidth="1.4"
        strokeDasharray="4 4"
        opacity="0.75"
      />

      {/* Crest Kalash / Lotus Finial at Arch Apex */}
      <g transform="translate(450 14)" fill="#C9A24B">
        <circle cx="0" cy="-6" r="4" />
        <path d="M-8 6 Q0 -4 8 6 Z" />
      </g>
    </svg>
  );
}
