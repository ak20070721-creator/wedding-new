import React from 'react';

/**
 * Pale royal palace domes silhouette & grand central palace steps with floating diyas.
 */
export function PalaceSkyline({ className = 'w-full h-auto' }) {
  return (
    <svg
      viewBox="0 0 1200 220"
      className={className}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="palace-fade" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#DFBE6F" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#C9A24B" stopOpacity="0.06" />
        </linearGradient>
      </defs>

      {/* Left Palace Wing */}
      <g fill="url(#palace-fade)" stroke="#C9A24B" strokeWidth="0.8" strokeOpacity="0.35">
        <rect x="40" y="130" width="210" height="90" />
        <path d="M70 130 Q95 85 120 130 Z" />
        <path d="M135 130 Q165 72 195 130 Z" />
        <path d="M200 130 Q220 92 240 130 Z" />
        <line x1="165" y1="72" x2="165" y2="58" strokeWidth="1.4" />
        {/* Jharokha windows */}
        <path d="M78 165 Q90 148 102 165 V195 H78 Z" fill="#F6E7C8" fillOpacity="0.45" />
        <path d="M126 165 Q138 148 150 165 V195 H126 Z" fill="#F6E7C8" fillOpacity="0.45" />
        <path d="M174 165 Q186 148 198 165 V195 H174 Z" fill="#F6E7C8" fillOpacity="0.45" />
      </g>

      {/* Right Palace Wing */}
      <g fill="url(#palace-fade)" stroke="#C9A24B" strokeWidth="0.8" strokeOpacity="0.35">
        <rect x="950" y="130" width="210" height="90" />
        <path d="M960 130 Q980 92 1000 130 Z" />
        <path d="M1005 130 Q1035 72 1065 130 Z" />
        <path d="M1080 130 Q1105 85 1130 130 Z" />
        <line x1="1035" y1="72" x2="1035" y2="58" strokeWidth="1.4" />
        <path d="M1002 165 Q1014 148 1026 165 V195 H1002 Z" fill="#F6E7C8" fillOpacity="0.45" />
        <path d="M1050 165 Q1062 148 1074 165 V195 H1050 Z" fill="#F6E7C8" fillOpacity="0.45" />
        <path d="M1098 165 Q1110 148 1122 165 V195 H1098 Z" fill="#F6E7C8" fillOpacity="0.45" />
      </g>

      {/* Distant Central Royal Dome */}
      <g fill="url(#palace-fade)" stroke="#C9A24B" strokeWidth="0.9" strokeOpacity="0.4">
        <rect x="465" y="122" width="270" height="98" />
        <path d="M530 122 Q600 45 670 122 Z" />
        <path d="M480 122 Q502 88 524 122 Z" />
        <path d="M676 122 Q698 88 720 122 Z" />
        <line x1="600" y1="45" x2="600" y2="28" strokeWidth="1.5" />
        <circle cx="600" cy="26" r="3" fill="#C9A24B" fillOpacity="0.5" />
      </g>
    </svg>
  );
}

/**
 * Central illuminated palace doorway with steps & floating diyas on serene water
 * (placed between Day 1 & Day 2 panels on desktop, or as a decorative divider).
 */
export function PalaceStepsDiyas({ className = 'w-44 h-full' }) {
  return (
    <svg
      viewBox="0 0 180 560"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="steps-gold" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E8CD82" />
          <stop offset="50%" stopColor="#C9A24B" />
          <stop offset="100%" stopColor="#9A7426" />
        </linearGradient>
        <radialGradient id="door-glow" cx="50%" cy="60%" r="55%">
          <stop offset="0%" stopColor="#FFF8DF" />
          <stop offset="65%" stopColor="#F2C86B" />
          <stop offset="100%" stopColor="#C98A2C" />
        </radialGradient>
        <linearGradient id="water-pond" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#263B32" />
          <stop offset="50%" stopColor="#162922" />
          <stop offset="100%" stopColor="#0E1C17" />
        </linearGradient>
      </defs>

      {/* Top Chhatri Dome */}
      <line x1="90" y1="16" x2="90" y2="38" stroke="#9A7426" strokeWidth="2" />
      <circle cx="90" cy="14" r="3.5" fill="#C9A24B" />
      <path d="M40 94 Q90 22 140 94 Z" fill="url(#steps-gold)" stroke="#8C681B" strokeWidth="1.5" />
      <rect x="34" y="94" width="112" height="8" rx="3" fill="#9A7426" />

      {/* Ornate Palace Pavilion Pillars & Glowing Portal */}
      <rect x="42" y="102" width="12" height="145" fill="url(#steps-gold)" />
      <rect x="126" y="102" width="12" height="145" fill="url(#steps-gold)" />
      <path d="M54 247 V150 Q90 105 126 150 V247 Z" fill="url(#door-glow)" stroke="#8C681B" strokeWidth="1.6" />
      {/* Double wooden palace doors */}
      <rect x="74" y="176" width="15" height="71" fill="#7A3A1E" stroke="#C9A24B" strokeWidth="1" />
      <rect x="91" y="176" width="15" height="71" fill="#7A3A1E" stroke="#C9A24B" strokeWidth="1" />

      {/* Royal Steps */}
      {[0, 1, 2, 3, 4, 5].map((step) => (
        <rect
          key={step}
          x={40 - step * 4}
          y={248 + step * 11}
          width={100 + step * 8}
          height="9"
          rx="2"
          fill={step % 2 === 0 ? '#E8CD82' : '#D5B05A'}
          stroke="#9A7426"
          strokeWidth="0.7"
        />
      ))}

      {/* Reflecting Water Pool with Floating Diyas & Lotuses */}
      <rect x="16" y="315" width="148" height="232" rx="10" fill="url(#water-pond)" stroke="#C9A24B" strokeWidth="1.5" />
      {/* Golden shimmer ripples */}
      <ellipse cx="90" cy="360" rx="45" ry="6" fill="#F2C86B" opacity="0.16" />
      <ellipse cx="90" cy="425" rx="52" ry="7" fill="#F2C86B" opacity="0.14" />
      <ellipse cx="90" cy="495" rx="42" ry="6" fill="#F2C86B" opacity="0.16" />

      {/* Floating Lotuses */}
      {[
        { x: 46, y: 392 },
        { x: 134, y: 452 },
      ].map((lotus, idx) => (
        <g key={idx} transform={`translate(${lotus.x} ${lotus.y})`}>
          <ellipse cx="0" cy="6" rx="16" ry="5" fill="#1F5C40" />
          <path d="M0 -8 C4 -2 4 3 0 6 C-4 3 -4 -2 0 -8 Z" fill="#E96B88" />
          <path d="M2 0 C8 -4 12 -1 10 4 C6 5 3 4 2 0 Z" fill="#D24767" />
          <path d="M-2 0 C-8 -4 -12 -1 -10 4 C-6 5 -3 4 -2 0 Z" fill="#D24767" />
        </g>
      ))}

      {/* Floating Diyas */}
      {[
        { x: 90, y: 345, s: 0.9 },
        { x: 64, y: 425, s: 1 },
        { x: 118, y: 400, s: 0.85 },
        { x: 90, y: 488, s: 1.15 },
        { x: 52, y: 518, s: 0.85 },
        { x: 132, y: 518, s: 0.85 },
      ].map((d, idx) => (
        <g key={idx} transform={`translate(${d.x} ${d.y}) scale(${d.s})`}>
          <ellipse cx="0" cy="10" rx="14" ry="4" fill="#F5C663" opacity="0.24" />
          <path d="M-11 2 Q0 11 11 2 Q5 4 0 4 Q-5 4 -11 2 Z" fill="#C9732A" stroke="#E8CD82" strokeWidth="0.7" />
          <path
            d="M0 -11 C3.5 -6 3.5 0 0 2 C-3.5 0 -3.5 -6 0 -11 Z"
            fill="#FFE680"
            className="animate-diya"
          />
          <circle cx="0" cy="-2" r="2" fill="#FFFDF7" />
        </g>
      ))}
    </svg>
  );
}
