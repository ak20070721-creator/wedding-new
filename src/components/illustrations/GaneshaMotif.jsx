import React from 'react';

export function GaneshaEmblem({ className = 'w-14 h-16' }) {
  return (
    <svg
      viewBox="0 0 80 90"
      className={className}
      role="img"
      aria-label="Sacred Ganesha Emblem"
    >
      <defs>
        <linearGradient id="ganesha-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9A7426" />
          <stop offset="50%" stopColor="#D7B25E" />
          <stop offset="100%" stopColor="#7A5714" />
        </linearGradient>
      </defs>
      <g
        fill="none"
        stroke="url(#ganesha-gold)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Mukut (crown) */}
        <path d="M32 22 C35 12 45 12 48 22" />
        <path d="M35 16 C38 8 42 8 45 16" />
        <circle cx="40" cy="8.5" r="2" fill="url(#ganesha-gold)" />
        {/* Sacred forehead mark */}
        <path d="M38 25 V31 M42 25 V31 M37 31 Q40 34 43 31" strokeWidth="1.5" />
        {/* Forehead & ears */}
        <path d="M27 28 C18 25 14 35 18 45 C22 52 28 50 30 45" />
        <path d="M53 28 C62 25 66 35 62 45 C58 52 52 50 50 45" />
        {/* Eyes */}
        <path d="M31 35 Q34 33 36 35" strokeWidth="1.6" />
        <path d="M44 35 Q46 33 49 35" strokeWidth="1.6" />
        {/* Trunk curving gracefully left */}
        <path d="M36 40 C36 49 35 58 29 63 C25 66 21 63 23 58 C24 55 28 56 28 58" />
        <path d="M44 40 C45 48 44 57 38 64 C33 70 23 70 19 64" />
        {/* Modak / blessing dot & tusks */}
        <path d="M31 45 L28 48" strokeWidth="1.6" />
        <path d="M48 45 L51 48" strokeWidth="1.6" />
        {/* Sacred lotus base */}
        <path d="M24 76 Q40 72 56 76" strokeWidth="1.5" />
        <path d="M31 76 Q40 83 49 76" strokeWidth="1.4" />
      </g>
    </svg>
  );
}

export function LotusDivider({ className = 'w-64 h-7', tone = 'gold' }) {
  const stroke = tone === 'light' ? '#E8CD82' : '#C9A24B';
  return (
    <svg
      viewBox="0 0 280 28"
      className={className}
      aria-hidden="true"
    >
      <line x1="12" y1="14" x2="112" y2="14" stroke={stroke} strokeWidth="1" opacity="0.7" />
      <line x1="168" y1="14" x2="268" y2="14" stroke={stroke} strokeWidth="1" opacity="0.7" />
      <circle cx="118" cy="14" r="2" fill={stroke} />
      <circle cx="162" cy="14" r="2" fill={stroke} />
      {/* Center lotus */}
      <g transform="translate(140 16)" fill={stroke}>
        <path d="M0 -11 C3 -6 3 -1 0 3 C-3 -1 -3 -6 0 -11 Z" />
        <path d="M2 -1 C7 -7 12 -4 11 2 C7 3 4 2 2 -1 Z" opacity="0.85" />
        <path d="M-2 -1 C-7 -7 -12 -4 -11 2 C-7 3 -4 2 -2 -1 Z" opacity="0.85" />
        <path d="M4 2 C10 -1 14 2 12 6 C8 6 5 5 4 2 Z" opacity="0.65" />
        <path d="M-4 2 C-10 -1 -14 2 -12 6 C-8 6 -5 5 -4 2 Z" opacity="0.65" />
      </g>
    </svg>
  );
}
