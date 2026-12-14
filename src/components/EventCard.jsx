import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { weddingConfig } from '../data/wedding';
import { EventIcon } from './illustrations/EventIcons';
import { AddToCalendar } from './AddToCalendar';

export function EventCard({ event, index, dayLabel }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0.92, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.01 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.16) }}
      className="group relative rounded-2xl border border-gold/40 bg-ivory/95 p-4 shadow-card transition duration-300 hover:border-gold hover:shadow-gold sm:p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        {/* Custom SVG Event Illustration */}
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-gold/35 bg-parchment-50 p-1.5 shadow-inner transition-transform duration-300 group-hover:scale-105 sm:h-20 sm:w-20">
          <EventIcon name={event.icon} className="h-full w-full" />
        </div>

        {/* Event Details */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-full bg-burgundy/10 px-2.5 py-0.5 font-sans text-xs font-semibold uppercase tracking-wider text-burgundy">
              {event.time}
            </span>
            <AddToCalendar
              eventTitle={`${event.title} — ${weddingConfig.couple.bride} & ${weddingConfig.couple.groom}`}
              description={`${event.description} Style inspiration: ${event.styleInspiration} (${dayLabel})`}
              startIso={event.startIso}
              endIso={event.endIso}
              location={weddingConfig.venue.name}
              filename={`hitanjali-${event.id}.ics`}
            />
          </div>

          <h3 className="mt-2 font-serif text-xl font-bold text-burgundy sm:text-2xl">
            {event.title}
          </h3>

          <p className="mt-1 font-body text-sm leading-relaxed text-ink-muted">
            {event.description}
          </p>

          <p className="mt-2.5 inline-flex items-center gap-1.5 font-sans text-xs italic text-ink">
            <span
              className="inline-block h-2.5 w-2.5 shrink-0 rounded-full border border-gold/70"
              style={{ backgroundColor: event.swatch?.color || '#C9A24B' }}
              aria-hidden="true"
            />
            <Sparkles className="h-3 w-3 shrink-0 text-gold-dark" aria-hidden="true" />
            <span>
              <strong className="font-semibold not-italic text-gold-dark">
                Style inspiration:
              </strong>{' '}
              {event.styleInspiration}
            </span>
          </p>
        </div>
      </div>
    </motion.article>
  );
}
