import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { weddingConfig } from '../data/wedding';
import { ResortIllustration } from './illustrations/ResortIllustration';
import { LotusDivider } from './illustrations/GaneshaMotif';
import { AddToCalendar } from './AddToCalendar';

export function Venue() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="venue"
      aria-label="Wedding Venue Details"
      className="relative py-12 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="royal-border-frame rounded-3xl bg-parchment-50/95 p-5 sm:p-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
              The Royal Destination
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold text-burgundy sm:text-5xl">
              {weddingConfig.venue.sectionTitle}
            </h2>
            <p className="mt-2 inline-flex items-center justify-center gap-1.5 font-serif text-lg font-semibold text-ink sm:text-xl">
              <MapPin className="h-5 w-5 text-burgundy shrink-0" aria-hidden="true" />
              <span>{weddingConfig.venue.name}</span>
            </p>
            <LotusDivider className="mx-auto my-4 h-6 w-52" />
          </div>

          <div className="mt-6 grid items-center gap-7 lg:grid-cols-2">
            {/* Resort-inspired SVG Illustration */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="overflow-hidden rounded-2xl border border-gold/55 bg-ivory p-2 shadow-card"
            >
              <ResortIllustration className="w-full rounded-xl" />
              <div className="px-3 pb-2 pt-3 text-center">
                <p className="font-body text-xs italic text-ink-muted sm:text-sm">
                  {weddingConfig.venue.note}
                </p>
              </div>
            </motion.div>

            {/* Lazy-loaded Google Map + Actions */}
            <div className="flex flex-col gap-4">
              <div className="overflow-hidden rounded-2xl border border-gold/55 bg-ivory shadow-card">
                <iframe
                  title="Map showing Mist Paradise Resort, Karjat, Maharashtra"
                  src={weddingConfig.venue.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-64 w-full border-0 sm:h-72"
                />
                <div className="flex items-center justify-between border-t border-gold/30 bg-parchment-50 px-4 py-2 text-xs">
                  <span className="font-sans text-ink-muted">
                    Karjat, Maharashtra
                  </span>
                  <a
                    href={weddingConfig.venue.mapFallbackUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-sans font-semibold text-burgundy underline-offset-4 hover:underline focus-royal"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Venue CTAs */}
              <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                <a
                  href={weddingConfig.venue.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-2.5 font-sans text-sm font-semibold text-parchment-50 shadow-card transition hover:bg-burgundy-dark focus-royal"
                >
                  <Navigation className="h-4 w-4 text-gold-light" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>

                <AddToCalendar
                  variant="primary"
                  label="Save the Date"
                  eventTitle={weddingConfig.fullWeddingCalendar.title}
                  description={weddingConfig.fullWeddingCalendar.description}
                  startIso={weddingConfig.fullWeddingCalendar.startIso}
                  endIso={weddingConfig.fullWeddingCalendar.endIso}
                  location={weddingConfig.fullWeddingCalendar.location}
                  filename="anjali-hitesh-save-the-date.ics"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
