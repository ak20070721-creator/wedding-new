import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { weddingConfig } from '../data/wedding';
import { EventIcon } from './illustrations/EventIcons';
import { AddToCalendar } from './AddToCalendar';

const EVENT_THEME_STYLES = {
  'haldi-yellow': {
    card: 'border-amber-400/70 bg-gradient-to-br from-amber-50/90 via-ivory to-parchment-50/95 hover:border-amber-500',
    iconBox: 'border-amber-400/55 bg-amber-100/75',
    badge: 'bg-amber-500/15 text-amber-900',
  },
  'pithi-pink': {
    card: 'border-pink-300/75 bg-gradient-to-br from-rose-50/90 via-ivory to-pink-50/75 hover:border-pink-400',
    iconBox: 'border-pink-300/65 bg-pink-100/70',
    badge: 'bg-pink-500/12 text-burgundy',
  },
  'sangeet-royal': {
    card: 'border-burgundy/35 bg-gradient-to-br from-ivory via-parchment-50/90 to-burgundy/5 hover:border-gold',
    iconBox: 'border-gold/55 bg-burgundy/10',
    badge: 'bg-burgundy/12 text-burgundy',
  },
  'baraat-royal': {
    card: 'border-gold/65 bg-gradient-to-br from-parchment-50/95 via-ivory to-gold-pale/35 hover:border-gold',
    iconBox: 'border-gold/55 bg-burgundy/10',
    badge: 'bg-burgundy/12 text-burgundy',
  },
  'phere-sacred': {
    card: 'border-amber-600/45 bg-gradient-to-br from-ivory via-parchment-50/95 to-amber-50/55 hover:border-gold',
    iconBox: 'border-gold/55 bg-amber-50/85',
    badge: 'bg-burgundy/10 text-burgundy',
  },
  default: {
    card: 'border-gold/40 bg-ivory/95 hover:border-gold',
    iconBox: 'border-gold/35 bg-parchment-50',
    badge: 'bg-burgundy/10 text-burgundy',
  },
};

export function EventCard({ event, index, dayLabel }) {
  const prefersReducedMotion = useReducedMotion();
  const themeStyle = EVENT_THEME_STYLES[event.theme] || EVENT_THEME_STYLES.default;

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0.92, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.01 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.16) }}
      className={`group relative rounded-2xl border p-4 shadow-card transition duration-300 hover:shadow-gold sm:p-5 ${themeStyle.card}`}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        {/* Custom SVG Event Illustration */}
        <div
          className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border p-1.5 shadow-inner transition-transform duration-300 group-hover:scale-105 sm:h-20 sm:w-20 ${themeStyle.iconBox}`}
        >
          <EventIcon name={event.icon} className="h-full w-full" />
        </div>

        {/* Event Details */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-sans text-xs font-semibold uppercase tracking-wider ${themeStyle.badge}`}
            >
              {event.time}
            </span>
            <AddToCalendar
              eventTitle={`${event.title} — ${weddingConfig.couple.groom} & ${weddingConfig.couple.bride}`}
              description={`${event.description} Style inspiration: ${event.styleInspiration} (${dayLabel})`}
              startIso={event.startIso}
              endIso={event.endIso}
              location={weddingConfig.venue.name}
              filename={`hitesh-anjali-${event.id}.ics`}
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
