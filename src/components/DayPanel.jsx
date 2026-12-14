import React from 'react';
import { EventCard } from './EventCard';

export function DayPanel({ day }) {
  return (
    <div className="flex flex-col rounded-3xl border border-gold/55 bg-parchment-50/90 p-4 shadow-royal sm:p-6">
      {/* Emerald Green Royal Ribbon Header inspired by the poster */}
      <div className="relative mx-auto mb-6 w-full max-w-md text-center">
        <div className="relative rounded-2xl border-2 border-gold/80 bg-gradient-to-b from-emerald-soft via-emerald-royal to-emerald-dark px-5 py-3.5 text-parchment-50 shadow-card">
          <div className="pointer-events-none absolute inset-1 rounded-xl border border-gold/35" aria-hidden="true" />
          <p className="font-serif text-lg font-bold uppercase tracking-[0.12em] text-gold-pale sm:text-xl">
            {day.dayLabel}
          </p>
          <p className="mt-0.5 font-body text-sm italic text-parchment-100/95">
            — {day.subtitle} —
          </p>
          <p className="mt-1 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-gold-light/85">
            {day.weekday}
          </p>
        </div>
      </div>

      {/* Events Stack */}
      <div className="flex flex-col gap-4">
        {day.events.map((event, idx) => (
          <EventCard
            key={event.id}
            event={event}
            index={idx}
            dayLabel={day.dayLabel}
          />
        ))}
      </div>
    </div>
  );
}
