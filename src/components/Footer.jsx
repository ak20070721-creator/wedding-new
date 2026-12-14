import React from 'react';
import { weddingConfig } from '../data/wedding';
import { MonogramAH } from './illustrations/MonogramAH';
import { FloralCorner } from './illustrations/FloralCorner';
import { Peacock } from './illustrations/PeacockPair';
import { LotusDivider } from './illustrations/GaneshaMotif';
import { ShareButton } from './ShareButton';

export function Footer() {
  return (
    <footer
      aria-label="Wedding Invitation Footer"
      className="relative mt-8 overflow-hidden border-t-2 border-gold/70 bg-royal-burgundy pb-20 pt-14 text-parchment-50 sm:py-16"
    >
      {/* Decorative corner florals & peacocks */}
      <FloralCorner
        position="bottom-left"
        className="pointer-events-none absolute -bottom-3 -left-3 h-24 w-24 opacity-80 sm:h-32 sm:w-32"
      />
      <FloralCorner
        position="bottom-right"
        className="pointer-events-none absolute -bottom-3 -right-3 h-24 w-24 opacity-80 sm:h-32 sm:w-32"
      />
      <div className="pointer-events-none absolute bottom-0 left-10 hidden opacity-30 md:block">
        <Peacock side="left" className="h-48 w-28" />
      </div>
      <div className="pointer-events-none absolute bottom-0 right-10 hidden opacity-30 md:block">
        <Peacock side="right" className="h-48 w-28" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-5 text-center">
        <MonogramAH
          className="h-24 w-24 sm:h-28 sm:w-28"
          tone="light"
          showNames
          idSuffix="footer"
        />

        <h2 className="mt-5 font-serif text-2xl font-bold tracking-[0.1em] text-gold-pale sm:text-4xl">
          {weddingConfig.footer.headlinePrefix}
          <span className="inline-block">
            {weddingConfig.couple.hashtagPrefix}
            <span lang="hi" className="font-devanagari">
              {weddingConfig.couple.hashtagDevanagari}
            </span>
            <span className="font-script text-3xl sm:text-5xl">
              {weddingConfig.couple.hashtagLatin}
            </span>
          </span>
          {weddingConfig.footer.headlineSuffix}
        </h2>

        <LotusDivider className="my-5 h-6 w-52" tone="light" />

        <p className="font-body text-base italic text-parchment-100/90">
          {weddingConfig.footer.signoffPrefix}
        </p>
        <p className="mt-1 font-script text-4xl text-gold-light sm:text-5xl">
          {weddingConfig.footer.familyName}
        </p>

        <p className="mt-4 max-w-lg font-body text-sm leading-relaxed text-parchment-200/85">
          {weddingConfig.footer.warmClosing}
        </p>

        <div className="mt-7">
          <ShareButton />
        </div>

        <p className="mt-8 font-sans text-[11px] uppercase tracking-[0.22em] text-gold-light/70">
          {weddingConfig.meta.datesDisplay} • {weddingConfig.venue.shortName}
        </p>
      </div>
    </footer>
  );
}
