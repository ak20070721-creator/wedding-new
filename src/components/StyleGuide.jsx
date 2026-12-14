import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { weddingConfig } from '../data/wedding';
import { FloralCorner } from './illustrations/FloralCorner';
import { LotusDivider } from './illustrations/GaneshaMotif';

export function StyleGuide() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="style-secret"
      aria-label="A Little Style Secret"
      className="relative py-12 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-3xl border-2 border-gold/75 bg-gradient-to-br from-parchment-50 via-gold-pale/45 to-parchment-200/80 p-3 shadow-royal sm:p-4"
        >
          {/* Corner florals */}
          <FloralCorner
            position="top-left"
            className="pointer-events-none absolute -left-3 -top-3 h-20 w-20 opacity-85 sm:h-24 sm:w-24"
          />
          <FloralCorner
            position="top-right"
            className="pointer-events-none absolute -right-3 -top-3 h-20 w-20 opacity-85 sm:h-24 sm:w-24"
          />
          <FloralCorner
            position="bottom-left"
            className="pointer-events-none absolute -bottom-3 -left-3 h-20 w-20 opacity-75 sm:h-24 sm:w-24"
          />
          <FloralCorner
            position="bottom-right"
            className="pointer-events-none absolute -bottom-3 -right-3 h-20 w-20 opacity-75 sm:h-24 sm:w-24"
          />

          {/* Gold-bordered inner frame */}
          <div className="relative z-10 rounded-2xl border border-gold/65 bg-ivory/85 px-6 py-8 text-center backdrop-blur-[2px] sm:px-12 sm:py-10">
            <div className="inline-flex items-center gap-2 font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-dark">
              <Sparkles className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
              <span>Wardrobe Inspiration</span>
              <Sparkles className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
            </div>

            <h2 className="mt-2 font-serif text-3xl font-bold text-burgundy sm:text-4xl">
              {weddingConfig.styleSecret.heading}
            </h2>

            <LotusDivider className="mx-auto my-3 h-6 w-48" />

            <p className="mx-auto max-w-2xl font-body text-sm leading-relaxed text-ink sm:text-base">
              {weddingConfig.styleSecret.body}
            </p>

            {/* Optional palette swatches row (inspiration only) */}
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
              {weddingConfig.styleSecret.swatches.map((swatch) => (
                <div
                  key={swatch.event}
                  className="flex flex-col items-center rounded-xl border border-gold/35 bg-parchment-50/90 px-2.5 py-3 shadow-sm"
                >
                  <span
                    className="h-7 w-7 rounded-full border-2 border-ivory shadow-sm ring-1 ring-gold/50"
                    style={{ backgroundColor: swatch.hex }}
                    aria-hidden="true"
                  />
                  <span className="mt-2 font-sans text-[11px] font-semibold text-burgundy">
                    {swatch.event}
                  </span>
                  <span className="mt-0.5 font-body text-[11px] italic text-ink-muted">
                    {swatch.tone}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
