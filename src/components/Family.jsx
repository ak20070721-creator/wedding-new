import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { weddingConfig } from '../data/wedding';
import { GaneshaEmblem, LotusDivider } from './illustrations/GaneshaMotif';
import { FloralCorner } from './illustrations/FloralCorner';
import { MonogramAH } from './illustrations/MonogramAH';

export function Family() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="family"
      aria-label="Formal Family Invitation and Compliments"
      className="relative py-12 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Formal Cream Invitation Card (Left 7 cols on desktop) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="royal-border-frame relative overflow-hidden rounded-3xl bg-ivory px-6 py-9 text-center sm:px-10 sm:py-12 lg:col-span-7"
          >
            <FloralCorner
              position="top-left"
              className="pointer-events-none absolute -left-3 -top-3 h-20 w-20 opacity-75"
            />
            <FloralCorner
              position="top-right"
              className="pointer-events-none absolute -right-3 -top-3 h-20 w-20 opacity-75"
            />
            <FloralCorner
              position="bottom-left"
              className="pointer-events-none absolute -bottom-3 -left-3 h-16 w-16 opacity-65"
            />
            <FloralCorner
              position="bottom-right"
              className="pointer-events-none absolute -bottom-3 -right-3 h-16 w-16 opacity-65"
            />

            <div className="relative z-10 flex flex-col items-center">
              <GaneshaEmblem className="h-16 w-14" />

              {/* Devanagari Sacred Invocations */}
              <div className="mt-2 space-y-1 font-devanagari text-sm font-medium text-burgundy sm:text-base">
                <p lang="hi">{weddingConfig.family.invocations[0]}</p>
                <p lang="hi" className="text-xs text-gold-dark sm:text-sm">
                  {weddingConfig.family.invocations[1]} &nbsp;&nbsp;{' '}
                  {weddingConfig.family.invocations[2]}
                </p>
              </div>

              <LotusDivider className="my-4 h-5 w-48" />

              <p className="max-w-md font-body text-sm italic leading-relaxed text-ink-muted sm:text-base">
                {weddingConfig.family.formalIntro}
              </p>

              {/* Couple & Parents */}
              <div className="mt-5 space-y-1">
                <h2 className="font-serif text-4xl font-bold tracking-wide text-burgundy sm:text-5xl">
                  {weddingConfig.couple.bride.toUpperCase()}
                </h2>
                <p className="font-body text-sm italic text-ink-muted">Daughter of</p>
                <p className="font-serif text-xl font-semibold text-ink">
                  {weddingConfig.couple.brideParents}
                </p>
              </div>

              <div className="my-4 flex items-center gap-3">
                <span className="h-px w-10 bg-gold" aria-hidden="true" />
                <span className="font-script text-3xl text-gold-dark">&amp;</span>
                <span className="h-px w-10 bg-gold" aria-hidden="true" />
              </div>

              <div className="space-y-1">
                <h3 className="font-serif text-4xl font-bold tracking-wide text-burgundy sm:text-5xl">
                  {weddingConfig.couple.groom.toUpperCase()}
                </h3>
                <p className="font-body text-sm italic text-ink-muted">Son of</p>
                <p className="font-serif text-xl font-semibold text-ink">
                  {weddingConfig.couple.groomParents}
                </p>
              </div>

              <LotusDivider className="my-5 h-5 w-44" />

              <p className="max-w-md font-body text-sm italic leading-relaxed text-ink-muted">
                “{weddingConfig.meta.monogramLine}”
              </p>
              <p className="mt-3 font-serif text-base font-semibold italic text-burgundy">
                {weddingConfig.family.gratefulNote}
              </p>
            </div>
          </motion.div>

          {/* Right Column: Wedding Ceremony Formal Card + Best Compliments */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Mr. Ajay & Mrs. Anju Wedding Solicit Card */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="royal-border-frame flex flex-col items-center rounded-3xl bg-parchment-50 px-6 py-7 text-center"
            >
              <MonogramAH className="mb-2 h-16 w-16" idSuffix="family" />
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-dark">
                Wedding Ceremony
              </p>
              <p className="mt-2 font-serif text-xl font-bold italic text-burgundy">
                {weddingConfig.couple.brideParentsFormal}
              </p>
              <p className="mt-1 max-w-xs font-body text-xs italic leading-relaxed text-ink-muted sm:text-sm">
                {weddingConfig.family.formalWeddingSolicit}
              </p>
              <p className="mt-3 font-serif text-2xl font-bold text-burgundy">
                {weddingConfig.couple.bride.toUpperCase()}{' '}
                <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  weds
                </span>{' '}
                {weddingConfig.couple.groom.toUpperCase()}
              </p>
              <p className="mt-1 font-body text-xs italic text-ink-muted">
                (Son of {weddingConfig.couple.groomParentsFormal})
              </p>

              <div className="mt-4 w-full max-w-xs border-y border-gold/45 py-2.5">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  Monday
                </p>
                <p className="font-serif text-xl font-bold text-burgundy">
                  18 January 2027 • 6:00 PM
                </p>
                <p className="font-body text-xs text-ink-muted">
                  {weddingConfig.venue.shortName}
                </p>
              </div>
            </motion.div>

            {/* With Best Compliments Card */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="royal-border-frame flex-1 rounded-3xl bg-ivory px-6 py-7 text-center"
            >
              <h3 className="font-serif text-xl font-bold uppercase tracking-[0.14em] text-burgundy">
                {weddingConfig.family.complimentsHeading}
              </h3>

              <ul className="mt-3 space-y-1 font-serif text-lg font-medium text-ink">
                {weddingConfig.family.complimentsList.map((person) => (
                  <li key={person}>{person}</li>
                ))}
              </ul>

              <LotusDivider className="mx-auto my-4 h-5 w-36" />

              <h4 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                {weddingConfig.family.honouringHeading}
              </h4>
              <ul className="mt-2 space-y-0.5 font-serif text-lg font-semibold text-burgundy">
                {weddingConfig.family.honouringList.map((host) => (
                  <li key={host}>{host}</li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
