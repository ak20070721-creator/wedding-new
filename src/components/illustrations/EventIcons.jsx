import React from 'react';

/**
 * 12 custom SVG illustrations inspired by the royal wedding poster icons.
 * Every icon uses cohesive antique gold, burgundy, emerald, and festive accents.
 */
export function EventIcon({ name, className = 'w-14 h-14' }) {
  switch (name) {
    case 'tilak':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Brass Puja Thali */}
          <ellipse cx="40" cy="54" rx="30" ry="11" fill="#C9A24B" stroke="#8C681B" strokeWidth="1.6" />
          <ellipse cx="40" cy="52" rx="24" ry="8" fill="#E8CD82" />
          {/* Kumkum & Rice bowls */}
          <circle cx="26" cy="50" r="6" fill="#981B38" stroke="#8C681B" strokeWidth="1.2" />
          <circle cx="54" cy="50" r="6" fill="#F5E4B2" stroke="#8C681B" strokeWidth="1.2" />
          {/* Marigolds on thali */}
          <circle cx="33" cy="56" r="4" fill="#D9821E" />
          <circle cx="47" cy="56" r="4" fill="#E89E2A" />
          {/* Lit Diya */}
          <path d="M33 46 Q40 53 47 46 Z" fill="#9A4E1A" stroke="#8C681B" strokeWidth="1" />
          <path d="M40 31 C44 37 44 43 40 46 C36 43 36 37 40 31 Z" fill="#F6B93B" />
          <circle cx="40" cy="40" r="2.2" fill="#FFFDF7" />
        </svg>
      );

    case 'rings':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Intertwined Gold Wedding Bands */}
          <circle cx="32" cy="44" r="16" fill="none" stroke="#8C681B" strokeWidth="5.5" />
          <circle cx="32" cy="44" r="16" fill="none" stroke="#E8CD82" strokeWidth="3" />
          <circle cx="48" cy="44" r="16" fill="none" stroke="#8C681B" strokeWidth="5.5" />
          <circle cx="48" cy="44" r="16" fill="none" stroke="#E8CD82" strokeWidth="3" />
          {/* Solitaire Diamond */}
          <polygon points="32,20 38,26 32,31 26,26" fill="#FFFDF7" stroke="#8C681B" strokeWidth="1.3" />
          <polygon points="48,21 53,26 48,30 43,26" fill="#FFFDF7" stroke="#8C681B" strokeWidth="1.3" />
          {/* Sparkle */}
          <path d="M40 12 L41.5 16.5 L46 18 L41.5 19.5 L40 24 L38.5 19.5 L34 18 L38.5 16.5 Z" fill="#C9A24B" />
        </svg>
      );

    case 'haldi':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Marigold flower garland base */}
          <circle cx="20" cy="58" r="7" fill="#D9821E" />
          <circle cx="60" cy="58" r="7" fill="#E89E2A" />
          <circle cx="30" cy="63" r="6" fill="#F2B441" />
          <circle cx="50" cy="63" r="6" fill="#D9821E" />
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

    case 'mehendi':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Botanical leaves */}
          <path d="M16 56 C18 40 28 32 38 34 C34 46 26 54 16 56 Z" fill="#1F5C40" />
          <path d="M44 58 C54 50 64 52 66 62 C56 66 48 64 44 58 Z" fill="#14452F" />
          {/* Decorated Henna Cone */}
          <g transform="rotate(-35 42 40)">
            <path d="M32 14 L52 14 L42 66 Z" fill="#7A1230" stroke="#C9A24B" strokeWidth="1.5" />
            <ellipse cx="42" cy="14" rx="10" ry="3.5" fill="#C9A24B" />
            <path d="M35 28 H49 M37 38 H47 M39 48 H45" stroke="#E8CD82" strokeWidth="1.5" />
          </g>
          {/* Delicate henna drop */}
          <path d="M20 64 C22 60 26 60 26 64 C26 67 20 67 20 64 Z" fill="#14452F" />
        </svg>
      );

    case 'kalash':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Mango leaves */}
          <path d="M40 28 C26 16 18 22 26 32 Z" fill="#14452F" />
          <path d="M40 28 C54 16 62 22 54 32 Z" fill="#1F5C40" />
          <path d="M40 28 C32 12 48 12 40 28 Z" fill="#1F5C40" />
          {/* Coconut */}
          <circle cx="40" cy="25" r="8.5" fill="#7B4B2A" stroke="#532E16" strokeWidth="1.2" />
          {/* Sacred Kalash Pot */}
          <path
            d="M27 32 H53 C51 37 58 43 58 51 C58 61 50 66 40 66 C30 66 22 61 22 51 C22 43 29 37 27 32 Z"
            fill="#C9A24B"
            stroke="#8C681B"
            strokeWidth="1.6"
          />
          {/* Red Mauli ribbon & Swastik */}
          <path d="M28 36 Q40 40 52 36" fill="none" stroke="#981B38" strokeWidth="2.4" />
          <path d="M36 47 H44 M40 43 V55 M36 47 V51 M44 51 V55 M36 55 H40 M40 43 H44" stroke="#7A1230" strokeWidth="1.5" strokeLinecap="round" />
          {/* Flowers at base */}
          <circle cx="24" cy="64" r="5" fill="#B8294A" />
          <circle cx="56" cy="64" r="5" fill="#D9821E" />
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

    case 'pool':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Pool water */}
          <rect x="10" y="42" width="60" height="26" rx="10" fill="#15616D" />
          <path d="M16 54 Q28 49 40 54 Q52 59 64 54" fill="none" stroke="#8CE0EB" strokeWidth="1.6" opacity="0.7" />
          {/* Striped beach umbrella */}
          <line x1="54" y1="22" x2="54" y2="48" stroke="#8C681B" strokeWidth="2" />
          <path d="M36 26 Q54 10 70 26 Z" fill="#B8294A" />
          <path d="M44 26 Q54 12 62 26 Z" fill="#FCF6E8" />
          {/* Pink flamingo float */}
          <ellipse cx="32" cy="46" rx="14" ry="7" fill="#EC688E" stroke="#B8294A" strokeWidth="1.2" />
          <path d="M22 44 C18 32 24 22 30 26 C32 28 30 31 28 31" fill="none" stroke="#EC688E" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M30 26 L34 28 L30 29 Z" fill="#2D161C" />
          {/* Beach ball */}
          <circle cx="58" cy="56" r="6" fill="#F2B441" stroke="#FFFDF7" strokeWidth="1.2" />
        </svg>
      );

    case 'pooja':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Kalash */}
          <path d="M35 28 C27 18 22 24 28 31 Z" fill="#14452F" />
          <path d="M35 28 C43 18 48 24 42 31 Z" fill="#1F5C40" />
          <circle cx="35" cy="25" r="6.5" fill="#7B4B2A" />
          <path d="M25 31 H45 C44 36 49 41 49 48 C49 56 42 60 35 60 C28 60 21 56 21 48 C21 41 26 36 25 31 Z" fill="#C9A24B" stroke="#8C681B" strokeWidth="1.5" />
          <path d="M32 45 H38 M35 42 V50 M32 45 V47.5 M38 47.5 V50 M32 50 H35 M35 42 H38" stroke="#7A1230" strokeWidth="1.3" />
          {/* Tall Brass Diya */}
          <rect x="55" y="48" width="4" height="12" fill="#8C681B" />
          <ellipse cx="57" cy="60" rx="8" ry="3" fill="#C9A24B" />
          <path d="M49 45 Q57 52 65 45 Z" fill="#C9A24B" stroke="#8C681B" strokeWidth="1" />
          <path d="M57 32 C60 37 60 42 57 45 C54 42 54 37 57 32 Z" fill="#F6B93B" />
        </svg>
      );

    case 'rituals':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Joined ceremonial hands (Hast Milap) — zero faces */}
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
          {/* Sacred Fire Flames */}
          <path d="M40 14 C52 28 52 42 40 46 C28 42 28 28 40 14 Z" fill="#D96B27" />
          <path d="M40 22 C47 32 47 41 40 45 C33 41 33 32 40 22 Z" fill="#F6B93B" />
          <path d="M40 31 C43 36 43 41 40 44 C37 41 37 36 40 31 Z" fill="#FFF7D6" />
          {/* Copper & Brick Havan Kund */}
          <polygon points="18,45 62,45 54,60 26,60" fill="#9A4E1A" stroke="#C9A24B" strokeWidth="1.6" />
          <rect x="14" y="60" width="52" height="6" rx="2" fill="#7A1230" stroke="#C9A24B" strokeWidth="1.2" />
          {/* Marigolds around base */}
          <circle cx="20" cy="65" r="4" fill="#E89E2A" />
          <circle cx="40" cy="66" r="4.5" fill="#B8294A" />
          <circle cx="60" cy="65" r="4" fill="#E89E2A" />
        </svg>
      );
  }
}
