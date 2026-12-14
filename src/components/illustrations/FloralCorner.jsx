import React from 'react';

/**
 * Pink-red rose & golden marigold floral corner cluster inspired by the royal poster.
 */
export function FloralCorner({ position = 'top-left', className = 'w-28 h-28' }) {
  const transformMap = {
    'top-left': '',
    'top-right': 'scale(-1, 1)',
    'bottom-left': 'scale(1, -1)',
    'bottom-right': 'scale(-1, -1)',
  };

  return (
    <svg
      viewBox="0 0 160 160"
      className={className}
      aria-hidden="true"
    >
      <g transform={`translate(80 80) ${transformMap[position] || ''} translate(-80 -80)`}>
        {/* Emerald foliage leaves */}
        <path d="M18 68 C32 54 50 56 58 68 C42 74 28 74 18 68 Z" fill="#1F5C40" />
        <path d="M62 18 C54 34 58 50 70 58 C76 42 74 28 62 18 Z" fill="#14452F" />
        <path d="M44 44 C64 36 86 44 94 60 C72 64 54 58 44 44 Z" fill="#2A6D4E" opacity="0.85" />
        <path d="M36 96 C22 86 18 68 28 56 C40 68 42 84 36 96 Z" fill="#14452F" opacity="0.85" />
        <path d="M88 22 C78 14 62 14 54 24 C66 32 78 32 88 22 Z" fill="#1F5C40" opacity="0.8" />

        {/* Golden filigree vine */}
        <path
          d="M12 115 C18 90 36 74 56 64 M110 12 C86 18 70 36 60 56"
          fill="none"
          stroke="#C9A24B"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Main crimson-rose bloom */}
        <g transform="translate(36 36)">
          <circle cx="0" cy="0" r="24" fill="#981B38" />
          <circle cx="-6" cy="-5" r="14" fill="#B8294A" />
          <circle cx="7" cy="-4" r="13" fill="#C93B5B" />
          <circle cx="4" cy="7" r="13" fill="#B8294A" />
          <circle cx="-5" cy="6" r="12" fill="#A62241" />
          <circle cx="0" cy="0" r="8" fill="#DF5C78" />
          <path
            d="M-5 -2 C-2 -6 4 -5 5 -1 C5 4 -1 6 -4 3 C-6 1 -4 -3 0 -2"
            fill="none"
            stroke="#FAD4DD"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="0" cy="0" r="2.2" fill="#E8CD82" />
        </g>

        {/* Secondary pink rose */}
        <g transform="translate(76 28) scale(0.72)">
          <circle cx="0" cy="0" r="21" fill="#B8294A" />
          <circle cx="-5" cy="-4" r="12" fill="#D24767" />
          <circle cx="6" cy="2" r="11" fill="#C23556" />
          <circle cx="0" cy="0" r="6.5" fill="#EA7B95" />
          <circle cx="0" cy="0" r="2.2" fill="#E8CD82" />
        </g>

        {/* Marigold blossom */}
        <g transform="translate(26 76)">
          <circle cx="0" cy="0" r="15" fill="#D9821E" />
          <circle cx="-4" cy="-3" r="9" fill="#E89E2A" />
          <circle cx="4" cy="3" r="8.5" fill="#F2B441" />
          <circle cx="0" cy="0" r="5" fill="#F8CB62" />
          <circle cx="0" cy="0" r="2" fill="#9A7426" />
        </g>

        {/* Rosebuds & gold berry accents */}
        <circle cx="98" cy="44" r="5" fill="#D24767" />
        <circle cx="46" cy="96" r="4.5" fill="#B8294A" />
        <circle cx="62" cy="62" r="2.8" fill="#E8CD82" />
        <circle cx="108" cy="22" r="2.2" fill="#C9A24B" />
        <circle cx="20" cy="108" r="2.2" fill="#C9A24B" />
      </g>
    </svg>
  );
}
