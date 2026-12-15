import React from 'react';

/**
 * Custom SVG illustrations for each ceremony in the groom-side royal wedding schedule.
 * Uses cohesive antique gold, burgundy, emerald, marigold, rose pink, and sacred fire accents.
 */
export function EventIcon({ name, className = 'w-14 h-14' }) {
  switch (name) {
    case 'lagan':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Sacred Lagan Patrika Wedding Scroll */}
          <rect x="20" y="16" width="40" height="48" rx="4" fill="#FCF6E8" stroke="#C9A24B" strokeWidth="1.8" />
          <rect x="16" y="13" width="48" height="7" rx="3.5" fill="#C9A24B" stroke="#8C681B" strokeWidth="1.2" />
          <rect x="16" y="60" width="48" height="7" rx="3.5" fill="#C9A24B" stroke="#8C681B" strokeWidth="1.2" />
          {/* Auspicious Swastik & lines */}
          <path d="M36 29 H44 M40 25 V37 M36 29 V33 M44 33 V37 M36 37 H40 M40 25 H44" stroke="#981B38" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="27" y1="44" x2="53" y2="44" stroke="#8C681B" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="30" y1="50" x2="50" y2="50" stroke="#8C681B" strokeWidth="1.2" strokeLinecap="round" />
          {/* Sacred Kumkum seal & marigold */}
          <circle cx="56" cy="54" r="5" fill="#B8294A" stroke="#E8CD82" strokeWidth="1.2" />
          <circle cx="24" cy="54" r="4.5" fill="#E39B1D" />
        </svg>
      );

    case 'engagement':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Velvet royal ring pillow */}
          <path
            d="M16 52 Q40 42 64 52 L60 64 Q40 68 20 64 Z"
            fill="#7A1230"
            stroke="#C9A24B"
            strokeWidth="1.5"
          />
          {/* Intertwined royal gold engagement rings */}
          <circle cx="33" cy="40" r="13" fill="none" stroke="#C9A24B" strokeWidth="3.2" />
          <circle cx="33" cy="40" r="13" fill="none" stroke="#F5E4B2" strokeWidth="1" />
          <circle cx="47" cy="40" r="13" fill="none" stroke="#B58A2E" strokeWidth="3.2" />
          <circle cx="47" cy="40" r="13" fill="none" stroke="#F5E4B2" strokeWidth="1" />
          {/* Diamond solitaire atop right ring */}
          <polygon points="47,20 52,25 47,30 42,25" fill="#FFFDF7" stroke="#8C681B" strokeWidth="1.2" />
          {/* Sparkle accents */}
          <path d="M22 18 L23.5 21.5 L27 23 L23.5 24.5 L22 28 L20.5 24.5 L17 23 L20.5 21.5 Z" fill="#C9A24B" />
          <path d="M60 19 L61 21.5 L63.5 22.5 L61 23.5 L60 26 L59 23.5 L56.5 22.5 L59 21.5 Z" fill="#C9A24B" />
        </svg>
      );

    case 'haldi':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Vibrant yellow marigold garland base */}
          <circle cx="20" cy="58" r="7" fill="#D9821E" />
          <circle cx="60" cy="58" r="7" fill="#E89E2A" />
          <circle cx="30" cy="63" r="6" fill="#F2B441" />
          <circle cx="50" cy="63" r="6" fill="#F6C945" />
          {/* Turmeric Heap */}
          <path d="M22 40 Q40 16 58 40 Z" fill="#F2B441" stroke="#D9821E" strokeWidth="1.2" />
          {/* Brass Urli Bowl */}
          <path d="M18 40 H62 C60 56 50 61 40 61 C30 61 20 56 18 40 Z" fill="#C9A24B" stroke="#8C681B" strokeWidth="1.6" />
          <ellipse cx="40" cy="40" rx="22" ry="5" fill="#E8CD82" stroke="#8C681B" strokeWidth="1.2" />
          <path d="M24 38 Q40 22 56 38 Z" fill="#F6C945" />
          {/* Mango leaf accent */}
          <path d="M56 36 C65 28 70 33 64 42 C59 42 56 40 56 36 Z" fill="#1F5C40" />
        </svg>
      );

    case 'thambhli':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Traditional Decorated Thambhli Ceremonial Pillar & Toran */}
          <rect x="34" y="22" width="12" height="44" rx="2" fill="#9A4E1A" stroke="#C9A24B" strokeWidth="1.5" />
          <rect x="26" y="62" width="28" height="6" rx="2" fill="#7A1230" stroke="#C9A24B" strokeWidth="1.3" />
          {/* Sacred red mauli & gold bands around pillar */}
          <path d="M34 32 L46 37 M34 42 L46 47 M34 52 L46 57" stroke="#E8CD82" strokeWidth="2" strokeLinecap="round" />
          {/* Mango leaf toran arch */}
          <path d="M16 26 Q40 16 64 26" fill="none" stroke="#C9A24B" strokeWidth="1.8" />
          <path d="M20 26 C18 33 23 36 25 27 Z" fill="#14452F" />
          <path d="M55 27 C57 36 62 33 60 26 Z" fill="#1F5C40" />
          {/* Sacred Kalash atop */}
          <path d="M33 22 C33 16 47 16 47 22 Z" fill="#C9A24B" stroke="#8C681B" strokeWidth="1.2" />
          <circle cx="40" cy="14" r="4.5" fill="#7B4B2A" />
          {/* Marigold blooms */}
          <circle cx="24" cy="64" r="4.5" fill="#E39B1D" />
          <circle cx="56" cy="64" r="4.5" fill="#B8294A" />
        </svg>
      );

    case 'pithi':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Pink-themed Traditional Haldi (Pithi) Ceremonial Thali */}
          <ellipse cx="40" cy="52" rx="28" ry="12" fill="#E8CD82" stroke="#8C681B" strokeWidth="1.6" />
          <ellipse cx="40" cy="50" rx="22" ry="8.5" fill="#FFFDF7" stroke="#D24767" strokeWidth="1" />
          {/* Pink Rose & Kumkum / Pithi Bowls */}
          <circle cx="28" cy="48" r="6" fill="#F2B441" stroke="#8C681B" strokeWidth="1.2" />
          <circle cx="52" cy="48" r="6" fill="#D24767" stroke="#8C681B" strokeWidth="1.2" />
          {/* Lotus / Rose Blossom centerpiece */}
          <g transform="translate(40 31)">
            <path d="M0 -13 C5 -5 5 2 0 7 C-5 2 -5 -5 0 -13 Z" fill="#D24767" />
            <path d="M2 -2 C10 -9 16 -4 14 3 C9 5 5 3 2 -2 Z" fill="#EC688E" />
            <path d="M-2 -2 C-10 -9 -16 -4 -14 3 C-9 5 -5 3 -2 -2 Z" fill="#EC688E" />
            <circle cx="0" cy="4" r="2.5" fill="#F6C945" />
          </g>
          {/* Floating pink petals */}
          <circle cx="22" cy="59" r="3.5" fill="#EC688E" />
          <circle cx="40" cy="61" r="4" fill="#D24767" />
          <circle cx="58" cy="59" r="3.5" fill="#EC688E" />
        </svg>
      );

    case 'dhol':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Dhol drum tilted */}
          <g transform="rotate(-12 40 44)">
            <rect x="18" y="28" width="44" height="30" rx="8" fill="#8C4A1F" stroke="#5C2D0C" strokeWidth="1.6" />
            <ellipse cx="18" cy="43" rx="6" ry="15" fill="#FCF6E8" stroke="#C9A24B" strokeWidth="2" />
            <ellipse cx="62" cy="43" rx="6" ry="15" fill="#FCF6E8" stroke="#C9A24B" strokeWidth="2" />
            {/* Gold rope zigzag lacing */}
            <path
              d="M23 30 L32 56 L40 30 L48 56 L57 30"
              fill="none"
              stroke="#E8CD82"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <rect x="20" y="38" width="40" height="8" fill="#7A1230" opacity="0.55" />
          </g>
          {/* Dhol sticks */}
          <line x1="22" y1="18" x2="48" y2="30" stroke="#C9A24B" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="58" y1="16" x2="34" y2="30" stroke="#9A7426" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'rituals':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Joined ceremonial hands — zero faces */}
          {/* Left sleeve & hand (Groom ivory & gold) */}
          <path d="M10 38 L28 34 L34 48 L12 52 Z" fill="#FCF6E8" stroke="#C9A24B" strokeWidth="1.5" />
          <path d="M28 36 C36 33 44 35 46 41 C47 46 40 50 32 48 Z" fill="#D9A882" stroke="#9A6845" strokeWidth="1.2" />
          {/* Right sleeve & hand (Bride burgundy & gold bangles) */}
          <path d="M70 36 L52 34 L48 48 L68 52 Z" fill="#7A1230" stroke="#C9A24B" strokeWidth="1.5" />
          <path d="M52 36 C44 34 37 38 36 43 C35 48 42 51 50 48 Z" fill="#DFB08A" stroke="#9A6845" strokeWidth="1.2" />
          {/* Gold & red bangles */}
          <line x1="51" y1="34" x2="49" y2="49" stroke="#E8CD82" strokeWidth="3" />
          <line x1="55" y1="34" x2="53" y2="49" stroke="#B8294A" strokeWidth="2.5" />
          {/* Floral garland blessing above */}
          <path d="M26 24 Q40 32 54 24" fill="none" stroke="#D9821E" strokeWidth="2.4" strokeDasharray="3 2" />
          <circle cx="40" cy="24" r="3" fill="#B8294A" />
        </svg>
      );

    case 'baraat':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Grand Royal Chhatri (Procession Umbrella) & Groom Safa / Kalgi Crest */}
          <line x1="40" y1="18" x2="40" y2="66" stroke="#8C681B" strokeWidth="2.4" strokeLinecap="round" />
          {/* Royal Chhatri canopy */}
          <path d="M12 36 Q40 10 68 36 Z" fill="#7A1230" stroke="#E8CD82" strokeWidth="1.8" />
          <path d="M24 36 Q40 16 56 36 Z" fill="#9E1F44" stroke="#E8CD82" strokeWidth="1.2" />
          {/* Hanging golden tassels along chhatri rim */}
          {[18, 28, 40, 52, 62].map((tx) => (
            <line key={tx} x1={tx} y1="36" x2={tx} y2="43" stroke="#E8CD82" strokeWidth="1.6" strokeLinecap="round" />
          ))}
          {/* Finial spire */}
          <circle cx="40" cy="14" r="3" fill="#E8CD82" stroke="#8C681B" strokeWidth="1" />
          {/* Festive Baraat marigold & sparkle accents */}
          <circle cx="22" cy="58" r="5.5" fill="#E39B1D" />
          <circle cx="58" cy="58" r="5.5" fill="#E39B1D" />
          <path d="M18 18 L19.5 21.5 L23 23 L19.5 24.5 L18 28 L16.5 24.5 L13 23 L16.5 21.5 Z" fill="#C9A24B" />
          <path d="M62 18 L63.5 21.5 L67 23 L63.5 24.5 L62 28 L60.5 24.5 L57 23 L60.5 21.5 Z" fill="#C9A24B" />
        </svg>
      );

    case 'mandap':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Floral Wedding Mandap */}
          <rect x="16" y="24" width="6" height="44" fill="#C9A24B" />
          <rect x="58" y="24" width="6" height="44" fill="#C9A24B" />
          {/* Canopy Roof & Velvet Drapes */}
          <path d="M10 24 L40 11 L70 24 Z" fill="#7A1230" stroke="#E8CD82" strokeWidth="1.5" />
          <path d="M18 24 Q29 36 40 24 Q51 36 62 24" fill="#B8294A" stroke="#E8CD82" strokeWidth="1.2" />
          {/* Marigold garlands hanging */}
          <line x1="25" y1="27" x2="25" y2="44" stroke="#E89E2A" strokeWidth="2.5" strokeDasharray="3 2" />
          <line x1="55" y1="27" x2="55" y2="44" stroke="#E89E2A" strokeWidth="2.5" strokeDasharray="3 2" />
          {/* Two ceremonial seats */}
          <rect x="27" y="54" width="10" height="10" rx="2" fill="#981B38" stroke="#E8CD82" strokeWidth="1" />
          <rect x="43" y="54" width="10" height="10" rx="2" fill="#981B38" stroke="#E8CD82" strokeWidth="1" />
          <rect x="12" y="66" width="56" height="4" rx="2" fill="#8C681B" />
        </svg>
      );

    case 'reception':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Clinking Champagne Flutes */}
          <g transform="rotate(-12 30 40)">
            <path d="M24 18 H36 L33 42 H27 Z" fill="#F5E4B2" stroke="#8C681B" strokeWidth="1.4" />
            <line x1="30" y1="42" x2="30" y2="60" stroke="#8C681B" strokeWidth="1.8" />
            <line x1="23" y1="60" x2="37" y2="60" stroke="#8C681B" strokeWidth="2" strokeLinecap="round" />
          </g>
          <g transform="rotate(12 50 40)">
            <path d="M44 18 H56 L53 42 H47 Z" fill="#F5E4B2" stroke="#8C681B" strokeWidth="1.4" />
            <line x1="50" y1="42" x2="50" y2="60" stroke="#8C681B" strokeWidth="1.8" />
            <line x1="43" y1="60" x2="57" y2="60" stroke="#8C681B" strokeWidth="2" strokeLinecap="round" />
          </g>
          {/* Floral base & stars */}
          <circle cx="40" cy="60" r="5" fill="#B8294A" />
          <circle cx="33" cy="62" r="3.5" fill="#D9821E" />
          <circle cx="47" cy="62" r="3.5" fill="#D9821E" />
          <path d="M40 10 L41.5 14 L45.5 15.5 L41.5 17 L40 21 L38.5 17 L34.5 15.5 L38.5 14 Z" fill="#C9A24B" />
        </svg>
      );

    case 'phere':
    default:
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Elegant Mandap Arch framing Sacred Fire Ritual (Phere / Hastmilaap) */}
          <path d="M14 66 V28 Q40 8 66 28 V66" fill="none" stroke="#C9A24B" strokeWidth="2.5" />
          <path d="M14 28 Q27 34 40 24 Q53 34 66 28" fill="none" stroke="#B8294A" strokeWidth="2" />
          {/* Sacred Fire Flames */}
          <path d="M40 24 C50 35 50 47 40 50 C30 47 30 35 40 24 Z" fill="#D96B27" />
          <path d="M40 31 C46 39 46 46 40 49 C34 46 34 39 40 31 Z" fill="#F6B93B" />
          <path d="M40 38 C43 42 43 46 40 48 C37 46 37 42 40 38 Z" fill="#FFF7D6" />
          {/* Copper & Brick Havan Kund */}
          <polygon points="22,49 58,49 52,61 28,61" fill="#9A4E1A" stroke="#C9A24B" strokeWidth="1.5" />
          <rect x="18" y="61" width="44" height="5" rx="2" fill="#7A1230" stroke="#C9A24B" strokeWidth="1.2" />
          {/* Marigolds around base */}
          <circle cx="22" cy="65" r="3.8" fill="#E89E2A" />
          <circle cx="40" cy="66" r="4" fill="#B8294A" />
          <circle cx="58" cy="65" r="3.8" fill="#E89E2A" />
        </svg>
      );
  }
}
