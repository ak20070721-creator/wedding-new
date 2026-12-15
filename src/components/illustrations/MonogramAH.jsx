import React from 'react';

export function MonogramAH({
  className = 'w-28 h-28',
  showNames = false,
  tone = 'gold',
  idSuffix = 'main',
}) {
  const gradId = `ah-gold-${idSuffix}`;
  const isLightOnDark = tone === 'light';

  return (
    <svg
      viewBox="0 0 220 220"
      className={className}
      role="img"
      aria-label="Hitesh and Anjali AH Monogram"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={isLightOnDark ? '#F5E4B2' : '#B68A32'} />
          <stop offset="45%" stopColor={isLightOnDark ? '#E8CD82' : '#DFBE6F'} />
          <stop offset="100%" stopColor={isLightOnDark ? '#C9A24B' : '#8C681B'} />
        </linearGradient>
      </defs>

      {/* Outer & inner ceremonial gold rings */}
      <circle
        cx="110"
        cy="110"
        r="90"
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="1.8"
      />
      <circle
        cx="110"
        cy="110"
        r="84"
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="0.85"
        opacity="0.75"
      />

      {/* Top lotus-fleuron crest */}
      <g transform="translate(110 20)" fill={`url(#${gradId})`}>
        <path d="M0 -13 C3 -7 4 -3 0 2 C-4 -3 -3 -7 0 -13 Z" />
        <path d="M2 -2 C8 -7 12 -4 11 1 C7 2 4 1 2 -2 Z" opacity="0.88" />
        <path d="M-2 -2 C-8 -7 -12 -4 -11 1 C-7 2 -4 1 -2 -2 Z" opacity="0.88" />
        <circle cx="-16" cy="0" r="1.8" />
        <circle cx="16" cy="0" r="1.8" />
      </g>

      {/* Bottom lotus-fleuron ornament */}
      <g transform="translate(110 200) scale(1,-1)" fill={`url(#${gradId})`}>
        <path d="M0 -13 C3 -7 4 -3 0 2 C-4 -3 -3 -7 0 -13 Z" />
        <path d="M2 -2 C8 -7 12 -4 11 1 C7 2 4 1 2 -2 Z" opacity="0.88" />
        <path d="M-2 -2 C-8 -7 -12 -4 -11 1 C-7 2 -4 1 -2 -2 Z" opacity="0.88" />
        <circle cx="-16" cy="0" r="1.8" />
        <circle cx="16" cy="0" r="1.8" />
      </g>

      {/* Left botanical sprig & blossom */}
      <g fill="none" stroke={`url(#${gradId})`} strokeWidth="1.35" strokeLinecap="round">
        <path d="M47 132 C34 112 37 82 54 62" />
        <path d="M41 102 C31 99 26 92 26 86 C33 88 39 94 41 102 Z" fill={`url(#${gradId})`} opacity="0.8" />
        <path d="M45 83 C39 75 40 67 45 62 C49 69 49 77 45 83 Z" fill={`url(#${gradId})`} opacity="0.7" />
        <path d="M51 68 C53 59 58 55 63 54 C61 61 56 66 51 68 Z" fill={`url(#${gradId})`} opacity="0.7" />
        {/* Delicate flower at left */}
        <g transform="translate(38 78)">
          <circle cx="0" cy="0" r="3" fill={`url(#${gradId})`} />
          <path d="M0 -3 C-4 -10 4 -10 0 -3 M3 0 C10 -4 10 4 3 0 M0 3 C4 10 -4 10 0 3 M-3 0 C-10 4 -10 -4 -3 0" />
        </g>
      </g>

      {/* Right botanical sprig & blossom */}
      <g fill="none" stroke={`url(#${gradId})`} strokeWidth="1.35" strokeLinecap="round">
        <path d="M168 148 C184 128 183 98 172 78" />
        <path d="M177 125 C186 122 192 116 192 109 C185 111 180 117 177 125 Z" fill={`url(#${gradId})`} opacity="0.8" />
        <path d="M180 102 C188 96 189 88 185 82 C179 88 178 96 180 102 Z" fill={`url(#${gradId})`} opacity="0.7" />
        <g transform="translate(180 112)">
          <circle cx="0" cy="0" r="3" fill={`url(#${gradId})`} />
          <path d="M0 -3 C-4 -10 4 -10 0 -3 M3 0 C10 -4 10 4 3 0 M0 3 C4 10 -4 10 0 3 M-3 0 C-10 4 -10 -4 -3 0" />
        </g>
      </g>

      {/* Intertwined A and H calligraphy */}
      <g>
        <text
          x="87"
          y="112"
          textAnchor="middle"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontSize="74"
          fontWeight="600"
          fill={`url(#${gradId})`}
        >
          A
        </text>
        <text
          x="136"
          y="138"
          textAnchor="middle"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontSize="68"
          fontWeight="600"
          fill={`url(#${gradId})`}
        >
          H
        </text>
        {/* Flourish ribbon tying A and H */}
        <path
          d="M52 126 C72 124 85 104 103 87 C118 73 137 78 130 93 C124 104 97 110 101 128 C104 139 118 138 126 128"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        {/* Tiny heart */}
        <path
          d="M111 72 C111 69 107 69 107 72 C107 75 111 77.5 111 77.5 C111 77.5 115 75 115 72 C115 69 111 69 111 72 Z"
          fill={`url(#${gradId})`}
        />
      </g>

      {showNames && (
        <g fill={`url(#${gradId})`}>
          <text
            x="110"
            y="162"
            textAnchor="middle"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontSize="12"
            fontWeight="600"
            letterSpacing="4"
          >
            ANJALI
          </text>
          <line x1="78" y1="169" x2="101" y2="169" stroke={`url(#${gradId})`} strokeWidth="0.9" />
          <path d="M110 166.5 C110 164.5 107 164.5 107 166.5 C107 168.5 110 171 110 171 C110 171 113 168.5 113 166.5 C113 164.5 110 164.5 110 166.5 Z" />
          <line x1="119" y1="169" x2="142" y2="169" stroke={`url(#${gradId})`} strokeWidth="0.9" />
          <text
            x="110"
            y="184"
            textAnchor="middle"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontSize="12"
            fontWeight="600"
            letterSpacing="4"
          >
            HITESH
          </text>
        </g>
      )}
    </svg>
  );
}
