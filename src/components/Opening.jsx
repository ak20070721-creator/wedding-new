import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { weddingConfig } from '../data/wedding';
import { MonogramAH } from './illustrations/MonogramAH';
import { MusicToggle } from './MusicToggle';

export function Opening({ isOpen, onOpen, onSkip, isMusicPlaying, onToggleMusic }) {
  const prefersReducedMotion = useReducedMotion();
  const [openingDoors, setOpeningDoors] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleOpenClick = () => {
    if (prefersReducedMotion) {
      onOpen();
      return;
    }
    setOpeningDoors(true);
    setTimeout(() => {
      onOpen();
      setOpeningDoors(false);
    }, 950);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="grand-opening"
          role="dialog"
          aria-modal="true"
          aria-label="Royal Wedding Invitation Cover"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: prefersReducedMotion ? 0.1 : 0.6 } }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-royal-burgundy p-4 text-parchment-50 sm:p-8"
        >
          {/* Animated Palace Double Doors */}
          <motion.div
            aria-hidden="true"
            animate={
              openingDoors && !prefersReducedMotion
                ? { x: '-100%', opacity: 0.7 }
                : { x: '0%', opacity: 1 }
            }
            transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 border-r border-gold/40 bg-gradient-to-br from-burgundy via-burgundy-dark to-burgundy-deep shadow-2xl"
          >
            {/* Subtle embossed floral jaali lines on left door */}
            <div className="h-full w-full opacity-20 jaali-pattern" />
          </motion.div>

          <motion.div
            aria-hidden="true"
            animate={
              openingDoors && !prefersReducedMotion
                ? { x: '100%', opacity: 0.7 }
                : { x: '0%', opacity: 1 }
            }
            transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
            className="pointer-events-none absolute inset-y-0 right-0 w-1/2 border-l border-gold/40 bg-gradient-to-bl from-burgundy via-burgundy-dark to-burgundy-deep shadow-2xl"
          >
            <div className="h-full w-full opacity-20 jaali-pattern" />
          </motion.div>

          {/* Outer gold ornamental frame */}
          <div className="pointer-events-none absolute inset-3 border border-gold/55 sm:inset-6" aria-hidden="true">
            <div className="absolute inset-1.5 border border-gold/30" />
          </div>

          {/* Top bar: Music toggle & Skip button */}
          <div className="absolute left-6 right-6 top-6 z-20 flex items-center justify-between sm:left-10 sm:right-10 sm:top-9">
            <MusicToggle
              isPlaying={isMusicPlaying}
              onToggle={onToggleMusic}
              tone="dark"
            />
            <button
              type="button"
              onClick={onSkip}
              className="rounded-full border border-gold/40 bg-burgundy-dark/60 px-3.5 py-1.5 font-sans text-xs font-medium text-gold-pale transition hover:border-gold hover:bg-burgundy-dark focus-royal"
            >
              Skip intro
            </button>
          </div>

          {/* Center Invitation Seal & Content */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={
              openingDoors && !prefersReducedMotion
                ? { opacity: 0, scale: 1.06 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="relative z-10 mx-auto flex max-w-lg flex-col items-center text-center"
          >
            <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-gold-light/90">
              Royal Wedding Invitation
            </p>

            {/* Wax-seal inspired gold medallion */}
            <div className="relative mb-5 flex items-center justify-center">
              <div
                className="absolute inset-0 rounded-full bg-gold/15 blur-xl"
                aria-hidden="true"
              />
              <div className="relative rounded-full border border-gold/55 bg-burgundy-dark/70 p-2.5 shadow-gold backdrop-blur-sm">
                <MonogramAH
                  className="h-28 w-28 sm:h-36 sm:w-36"
                  tone="light"
                  idSuffix="opening"
                />
              </div>
            </div>

            <h1 className="font-serif text-3xl font-semibold tracking-[0.14em] text-gold-pale sm:text-4xl">
              {weddingConfig.couple.groom.toUpperCase()} &amp; {weddingConfig.couple.bride.toUpperCase()}
            </h1>

            <p className="mt-2.5 max-w-md font-body text-sm italic text-parchment-100/90 sm:text-base">
              “{weddingConfig.meta.tagline}”
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-sans text-xs font-medium uppercase tracking-[0.18em] text-gold-light">
              <span>{weddingConfig.meta.datesDisplay}</span>
              <span aria-hidden="true">•</span>
              <span>{weddingConfig.venue.shortName}</span>
            </div>

            <button
              type="button"
              onClick={handleOpenClick}
              disabled={openingDoors}
              className="group mt-8 inline-flex items-center gap-2.5 rounded-full border border-gold-light bg-gradient-to-r from-gold-dark via-gold to-gold-dark px-8 py-3.5 font-sans text-sm font-semibold uppercase tracking-[0.16em] text-burgundy-deep shadow-royal transition duration-300 hover:scale-[1.03] hover:brightness-105 focus-royal disabled:opacity-75"
            >
              <Sparkles className="h-4 w-4 transition-transform group-hover:rotate-12" aria-hidden="true" />
              <span>Open Invitation</span>
            </button>

            <p className="mt-3 font-sans text-[11px] text-parchment-200/75">
              Tap to unseal the royal invitation &amp; start gentle celebration music
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
