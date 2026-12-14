import React from 'react';

/**
 * Symmetrical Royal Peacock illustration inspired by the poster's arch guardians.
 */
export function Peacock({ side = 'left', className = 'w-32 h-56' }) {
  const isRight = side === 'right';
  const idPrefix = `peacock-${side}`;

  return (
    <svg
      viewBox="0 0 150 260"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${idPrefix}-body`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1B7A88" />
          <stop offset="55%" stopColor="#15616D" />
          <stop offset="100%" stopColor="#0D3E47" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-feather`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1F5C40" />
          <stop offset="60%" stopColor="#14452F" />
          <stop offset="100%" stopColor="#0C2E1F" />
        </linearGradient>
      </defs>

      <g transform={isRight ? 'translate(150 0) scale(-1 1)' : ''}>
        {/* Cascading ornate tail feathers */}
        <path
          d="M68 102 C35 128 18 175 18 232 C34 244 64 248 84 236 C84 185 82 140 78 105 Z"
          fill={`url(#${idPrefix}-feather)`}
        />
        {/* Individual feather strands */}
        {[
          { x1: 68, y1: 112, cx: 40, cy: 155, x2: 28, y2: 215 },
          { x1: 72, y1: 115, cx: 52, cy: 165, x2: 44, y2: 230 },
          { x1: 76, y1: 115, cx: 66, cy: 170, x2: 62, y2: 235 },
          { x1: 78, y1: 112, cx: 76, cy: 165, x2: 78, y2: 222 },
        ].map((f, idx) => (
          <g key={idx}>
            <path
              d={`M${f.x1} ${f.y1} Q${f.cx} ${f.cy} ${f.x2} ${f.y2}`}
              fill="none"
              stroke="#C9A24B"
              strokeWidth="0.9"
              opacity="0.7"
            />
            {/* Peacock eye ocellus */}
            <g transform={`translate(${f.x2} ${f.y2})`}>
              <ellipse cx="0" cy="0" rx="7" ry="10" fill="#C9A24B" />
              <ellipse cx="0" cy="1" rx="4.5" ry="6.5" fill="#15616D" />
              <ellipse cx="0" cy="2" rx="2.5" ry="3.5" fill="#0B2239" />
            </g>
          </g>
        ))}

        {/* Mid-tail ocelli */}
        {[
          { x: 42, y: 168 },
          { x: 60, y: 176 },
          { x: 74, y: 164 },
          { x: 35, y: 196 },
          { x: 54, y: 204 },
          { x: 72, y: 194 },
        ].map((pt, idx) => (
          <g key={idx} transform={`translate(${pt.x} ${pt.y}) scale(0.82)`}>
            <ellipse cx="0" cy="0" rx="7" ry="10" fill="#DFBE6F" />
            <ellipse cx="0" cy="1" rx="4.4" ry="6.4" fill="#1B7A88" />
            <ellipse cx="0" cy="2" rx="2.3" ry="3.4" fill="#0A1E30" />
          </g>
        ))}

        {/* Golden wing */}
        <path
          d="M65 78 C52 94 52 120 68 134 C79 124 85 104 82 82 Z"
          fill="#C9A24B"
        />
        <path
          d="M66 84 C58 98 59 116 68 125 C75 117 78 102 76 86 Z"
          fill="#E8CD82"
          opacity="0.6"
        />

        {/* Elegant curved neck & torso */}
        <path
          d="M84 36 C70 42 74 62 67 80 C62 94 68 112 82 114 C94 112 96 92 92 75 C88 60 95 44 96 36 C96 28 89 26 84 36 Z"
          fill={`url(#${idPrefix}-body)`}
        />

        {/* Crown crest */}
        <g stroke="#C9A24B" strokeWidth="1.2" fill="#E8CD82">
          <line x1="88" y1="28" x2="80" y2="16" />
          <line x1="91" y1="27" x2="88" y2="14" />
          <line x1="94" y1="28" x2="96" y2="16" />
          <circle cx="80" cy="15" r="2" />
          <circle cx="88" cy="13" r="2.2" />
          <circle cx="96" cy="15" r="2" />
        </g>

        {/* Beak & eye */}
        <path d="M95 31 L107 34 L95 37 Z" fill="#C9A24B" />
        <circle cx="91" cy="32" r="2" fill="#FFFDF7" />
        <circle cx="91.5" cy="32" r="1.1" fill="#1C1917" />

        {/* Gold legs & claws perched on arch */}
        <path d="M80 112 L78 128 M87 112 L88 128" stroke="#C9A24B" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}
