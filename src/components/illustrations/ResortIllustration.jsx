import React from 'react';

/**
 * Resort-inspired SVG illustration for Mist Paradise, Karjat, Mumbai:
 * misty Sahyadri hills, luxury palace-style pavilions, palms, glowing pool & hanging lanterns.
 */
export function ResortIllustration({ className = 'w-full h-auto' }) {
  return (
    <svg
      viewBox="0 0 720 340"
      className={className}
      role="img"
      aria-label="Illustrated view of Mist Paradise nestled in the misty hills of Karjat, Mumbai"
    >
      <defs>
        <linearGradient id="karjat-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FDF6E6" />
          <stop offset="55%" stopColor="#F5DFB5" />
          <stop offset="100%" stopColor="#EAC68E" />
        </linearGradient>
        <linearGradient id="hill-far" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#265A4B" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#14452F" stopOpacity="0.65" />
        </linearGradient>
        <linearGradient id="hill-near" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1F5C40" />
          <stop offset="100%" stopColor="#0E3021" />
        </linearGradient>
        <linearGradient id="pool-shimmer" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E7B89" />
          <stop offset="50%" stopColor="#15616D" />
          <stop offset="100%" stopColor="#0E444D" />
        </linearGradient>
        <radialGradient id="sunset-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF7D6" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#F2B441" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sky backdrop */}
      <rect width="720" height="340" rx="16" fill="url(#karjat-sky)" />

      {/* Warm golden sun / twilight glow */}
      <circle cx="360" cy="128" r="95" fill="url(#sunset-glow)" />
      <circle cx="360" cy="126" r="34" fill="#FBE19C" opacity="0.7" />

      {/* Distant Sahyadri Hills of Karjat */}
      <path
        d="M0 180 Q95 95 190 150 Q285 88 395 142 Q495 90 605 138 Q670 112 720 155 V250 H0 Z"
        fill="url(#hill-far)"
      />
      {/* Closer emerald hills */}
      <path
        d="M0 205 Q125 145 245 190 Q360 152 480 188 Q610 142 720 192 V260 H0 Z"
        fill="url(#hill-near)"
      />

      {/* Soft morning/evening Karjat mist ribbons */}
      <ellipse cx="180" cy="176" rx="135" ry="12" fill="#FFFDF7" opacity="0.45" />
      <ellipse cx="520" cy="168" rx="150" ry="13" fill="#FFFDF7" opacity="0.42" />
      <ellipse cx="360" cy="192" rx="190" ry="10" fill="#FFFDF7" opacity="0.35" />

      {/* Main Resort Pavilion */}
      <g transform="translate(175 135)">
        {/* Left & Right side wings */}
        <rect x="0" y="56" width="95" height="58" rx="3" fill="#FCF6E8" stroke="#C9A24B" strokeWidth="1.4" />
        <path d="M-4 56 L47 34 L98 56 Z" fill="#7A1230" stroke="#C9A24B" strokeWidth="1.2" />
        <rect x="275" y="56" width="95" height="58" rx="3" fill="#FCF6E8" stroke="#C9A24B" strokeWidth="1.4" />
        <path d="M272 56 L323 34 L374 56 Z" fill="#7A1230" stroke="#C9A24B" strokeWidth="1.2" />

        {/* Central Grand Pavilion */}
        <rect x="95" y="34" width="180" height="80" rx="3" fill="#FFFDF7" stroke="#C9A24B" strokeWidth="1.8" />
        {/* Royal Dome & Chhatris */}
        <path d="M140 34 Q185 -14 230 34 Z" fill="#7A1230" stroke="#C9A24B" strokeWidth="1.6" />
        <line x1="185" y1="-14" x2="185" y2="-26" stroke="#C9A24B" strokeWidth="2" />
        <circle cx="185" cy="-28" r="3" fill="#E8CD82" />
        <path d="M106 34 Q122 10 138 34 Z" fill="#9E1F44" stroke="#C9A24B" strokeWidth="1.2" />
        <path d="M232 34 Q248 10 264 34 Z" fill="#9E1F44" stroke="#C9A24B" strokeWidth="1.2" />

        {/* Glowing Resort Arches */}
        {[114, 154, 194, 234].map((ax) => (
          <path
            key={ax}
            d={`M${ax} 114 V74 Q${ax + 12} 58 ${ax + 24} 74 V114 Z`}
            fill="#F6CA6E"
            opacity="0.88"
            stroke="#9A7426"
            strokeWidth="1.1"
          />
        ))}
        {/* Wing arches */}
        {[18, 56, 294, 332].map((ax) => (
          <path
            key={ax}
            d={`M${ax} 114 V82 Q${ax + 10} 70 ${ax + 20} 82 V114 Z`}
            fill="#F6CA6E"
            opacity="0.82"
            stroke="#9A7426"
            strokeWidth="1"
          />
        ))}
      </g>

      {/* Tropical Resort Palms */}
      {[
        { x: 96, y: 245, s: 1 },
        { x: 136, y: 250, s: 0.8 },
        { x: 586, y: 250, s: 0.85 },
        { x: 626, y: 244, s: 1 },
      ].map((p, i) => (
        <g key={i} transform={`translate(${p.x} ${p.y}) scale(${p.s})`}>
          <path d="M0 0 Q4 -42 2 -78" stroke="#5D4047" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M2 -78 Q-24 -88 -36 -66 Q-14 -72 2 -78 Z" fill="#14452F" />
          <path d="M2 -78 Q-18 -102 -30 -96 Q-10 -86 2 -78 Z" fill="#1F5C40" />
          <path d="M2 -78 Q26 -90 38 -68 Q16 -73 2 -78 Z" fill="#14452F" />
          <path d="M2 -78 Q22 -102 32 -95 Q12 -85 2 -78 Z" fill="#1F5C40" />
        </g>
      ))}

      {/* Resort Courtyard Lawn & Shimmering Pool */}
      <rect x="0" y="248" width="720" height="92" fill="#184731" />
      <rect x="195" y="264" width="330" height="52" rx="22" fill="url(#pool-shimmer)" stroke="#E8CD82" strokeWidth="2" />
      {/* Pool light reflections */}
      <ellipse cx="290" cy="288" rx="44" ry="4" fill="#FFFDF7" opacity="0.25" />
      <ellipse cx="425" cy="296" rx="52" ry="4" fill="#FFFDF7" opacity="0.22" />

      {/* Festive Hanging Lantern Garlands in Foreground */}
      <path d="M0 24 Q180 62 360 32 Q540 62 720 24" fill="none" stroke="#C9A24B" strokeWidth="1.4" />
      {[85, 195, 525, 635].map((lx, idx) => (
        <g key={idx} transform={`translate(${lx} ${idx === 1 || idx === 2 ? 44 : 34})`}>
          <line x1="0" y1="0" x2="0" y2="16" stroke="#C9A24B" strokeWidth="1.2" />
          <rect x="-7" y="16" width="14" height="20" rx="4" fill="#FFE680" stroke="#9A7426" strokeWidth="1.3" />
          <circle cx="0" cy="26" r="14" fill="#F5C663" opacity="0.22" />
        </g>
      ))}
    </svg>
  );
}
