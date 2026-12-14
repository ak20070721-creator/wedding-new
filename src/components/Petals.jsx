import React, { useEffect, useMemo, useState } from 'react';

/**
 * Ambient floating rose petals & gentle gold shimmer.
 * - Capped to 12 petals + 8 sparkles for 60fps performance
 * - Pauses automatically when the browser tab is hidden
 * - Completely disabled when prefers-reduced-motion: reduce is active
 */
export function Petals() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMqChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMqChange);

    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      mq.removeEventListener('change', onMqChange);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const particles = useMemo(
    () => [
      { id: 1, left: '6%', delay: '0s', duration: '15s', size: 12, type: 'petal' },
      { id: 2, left: '15%', delay: '3.2s', duration: '18s', size: 10, type: 'gold' },
      { id: 3, left: '24%', delay: '6.5s', duration: '16s', size: 14, type: 'petal' },
      { id: 4, left: '34%', delay: '1.8s', duration: '19s', size: 9, type: 'gold' },
      { id: 5, left: '46%', delay: '8.4s', duration: '17s', size: 11, type: 'petal' },
      { id: 6, left: '57%', delay: '4.1s', duration: '20s', size: 8, type: 'gold' },
      { id: 7, left: '68%', delay: '2.5s', duration: '15.5s', size: 13, type: 'petal' },
      { id: 8, left: '77%', delay: '7.1s', duration: '18.5s', size: 9, type: 'gold' },
      { id: 9, left: '86%', delay: '0.9s', duration: '16.5s', size: 12, type: 'petal' },
      { id: 10, left: '93%', delay: '5.3s', duration: '17.5s', size: 10, type: 'petal' },
      { id: 11, left: '40%', delay: '10.2s', duration: '21s', size: 11, type: 'petal' },
      { id: 12, left: '62%', delay: '9.1s', duration: '19.5s', size: 8, type: 'gold' },
    ],
    []
  );

  if (reducedMotion || tabHidden) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      <style>{`
        @keyframes royal-petal-fall {
          0% {
            transform: translate3d(0, -8vh, 0) rotate(0deg);
            opacity: 0;
          }
          12% {
            opacity: 0.65;
          }
          85% {
            opacity: 0.55;
          }
          100% {
            transform: translate3d(38px, 108vh, 0) rotate(240deg);
            opacity: 0;
          }
        }
      `}</style>
      {particles.map((p) => (
        <span
          key={p.id}
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.type === 'petal' ? p.size * 1.25 : p.size}px`,
            animation: `royal-petal-fall ${p.duration} linear ${p.delay} infinite`,
          }}
          className={
            p.type === 'petal'
              ? 'absolute -top-8 rounded-tl-[70%] rounded-br-[70%] rounded-tr-[20%] rounded-bl-[20%] bg-gradient-to-br from-floral-rose/45 to-burgundy-light/30 blur-[0.3px]'
              : 'absolute -top-8 rounded-full bg-gold-light/55 shadow-[0_0_8px_rgba(232,205,130,0.65)]'
          }
        />
      ))}
    </div>
  );
}
