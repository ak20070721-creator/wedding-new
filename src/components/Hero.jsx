import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, MapPin } from 'lucide-react';
import { weddingConfig } from '../data/wedding';
import { MonogramAH } from './illustrations/MonogramAH';
import { MughalArchTop, HangingLantern } from './illustrations/MughalArchFrame';
import { Peacock } from './illustrations/PeacockPair';
import { FloralCorner } from './illustrations/FloralCorner';
import { PalaceSkyline } from './illustrations/PalaceSkyline';
import { LotusDivider } from './illustrations/GaneshaMotif';
import { ShareButton } from './ShareButton';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="top"
      aria-label="Wedding Hero Invitation"
      className="relative overflow-hidden bg-parchment-grain pb-14 pt-6 sm:pb-20 sm:pt-10"
    >
      {/* Subtle pale palace skyline behind content */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 opacity-75">
        <PalaceSkyline className="mx-auto w-full max-w-6xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-3 sm:px-6">
        {/* Royal Mughal Arch Card */}
        <div className="royal-border-frame relative overflow-hidden rounded-[2rem] bg-ivory/80 px-4 pb-12 pt-14 backdrop-blur-[2px] sm:px-10 sm:pb-16 sm:pt-20 md:px-16">
          {/* Carved Mughal Arch Header Overlay */}
          <div className="pointer-events-none absolute inset-x-0 top-0">
            <MughalArchTop className="w-full" />
          </div>

          {/* Floral Corner Clusters */}
          <FloralCorner
            position="top-left"
            className="pointer-events-none absolute -left-2 -top-2 h-24 w-24 sm:h-36 sm:w-36"
          />
          <FloralCorner
            position="top-right"
            className="pointer-events-none absolute -right-2 -top-2 h-24 w-24 sm:h-36 sm:w-36"
          />
          <FloralCorner
            position="bottom-left"
            className="pointer-events-none absolute -bottom-2 -left-2 h-20 w-20 opacity-85 sm:h-28 sm:w-28"
          />
          <FloralCorner
            position="bottom-right"
            className="pointer-events-none absolute -bottom-2 -right-2 h-20 w-20 opacity-85 sm:h-28 sm:w-28"
          />

          {/* Swinging Hanging Golden Lanterns */}
          <div className="pointer-events-none absolute left-4 top-20 hidden sm:block md:left-12 md:top-24">
            <HangingLantern className="h-28 w-12 md:h-36 md:w-14" />
          </div>
          <div className="pointer-events-none absolute right-4 top-20 hidden sm:block md:right-12 md:top-24">
            <HangingLantern className="h-28 w-12 md:h-36 md:w-14" slow />
          </div>

          {/* Symmetrical Perched Peacocks */}
          <div className="pointer-events-none absolute -left-4 top-28 hidden opacity-90 lg:block">
            <Peacock side="left" className="h-60 w-36" />
          </div>
          <div className="pointer-events-none absolute -right-4 top-28 hidden opacity-90 lg:block">
            <Peacock side="right" className="h-60 w-36" />
          </div>

          {/* Center Invitation Content */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center"
          >
            {/* AH Monogram Crest */}
            <MonogramAH className="mb-2 h-24 w-24 sm:h-28 sm:w-28" idSuffix="hero" />

            {/* Wedding Hashtag with proper Devanagari font */}
            <p className="mt-1 font-serif text-3xl font-semibold tracking-wide text-burgundy sm:text-4xl">
              <span>{weddingConfig.couple.hashtagPrefix}</span>
              <span
                lang="hi"
                className="font-devanagari font-bold text-burgundy"
              >
                {weddingConfig.couple.hashtagDevanagari}
              </span>
              <span className="font-script text-4xl text-burgundy sm:text-5xl">
                {weddingConfig.couple.hashtagLatin}
              </span>
            </p>

            {/* WEDDING divider */}
            <div className="mt-2 flex items-center gap-3">
              <span className="h-px w-10 bg-gold" aria-hidden="true" />
              <span className="font-serif text-xs font-bold uppercase tracking-[0.35em] text-gold-dark sm:text-sm">
                Wedding
              </span>
              <span className="h-px w-10 bg-gold" aria-hidden="true" />
            </div>

            {/* Tagline */}
            <p className="mt-4 font-serif text-lg font-semibold italic text-burgundy-dark sm:text-xl">
              {weddingConfig.meta.tagline}
            </p>

            {/* Invitation prose */}
            <p className="mt-4 max-w-xl font-body text-sm leading-relaxed text-ink-muted sm:text-base">
              {weddingConfig.meta.invitationMessage}
            </p>

            {/* Large Calligraphy Couple Names */}
            <h1 className="mt-6 font-script text-5xl leading-tight text-burgundy sm:text-7xl">
              {weddingConfig.couple.groom} <span className="text-gold-dark">&amp;</span>{' '}
              {weddingConfig.couple.bride}
            </h1>

            <LotusDivider className="my-3 h-7 w-56 sm:w-72" />

            {/* Dates & Venue Badge */}
            <div className="mt-1 flex flex-col items-center gap-2 rounded-2xl border border-gold/45 bg-parchment-50/90 px-6 py-4 shadow-card sm:flex-row sm:gap-6">
              <div>
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  Celebration Dates
                </p>
                <p className="font-serif text-lg font-bold text-burgundy sm:text-xl">
                  {weddingConfig.meta.datesDisplay}
                </p>
              </div>
              <span className="hidden h-8 w-px bg-gold/45 sm:block" aria-hidden="true" />
              <div className="flex items-center gap-2 text-left">
                <MapPin className="h-5 w-5 shrink-0 text-burgundy" aria-hidden="true" />
                <div>
                  <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                    Venue
                  </p>
                  <p className="font-serif text-lg font-bold text-ink sm:text-xl">
                    {weddingConfig.venue.shortName}
                  </p>
                </div>
              </div>
            </div>

            {/* Actions: View Celebrations + Share */}
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
              <a
                href="#schedule"
                className="inline-flex items-center gap-2 rounded-full bg-burgundy px-7 py-3 font-sans text-sm font-semibold uppercase tracking-[0.12em] text-parchment-50 shadow-royal transition hover:bg-burgundy-dark focus-royal"
              >
                <span>View Celebrations</span>
                <ChevronDown className="h-4 w-4 text-gold-light" aria-hidden="true" />
              </a>
              <ShareButton />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
