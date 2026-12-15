import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { weddingConfig } from '../data/wedding';
import { DayPanel } from './DayPanel';
import { PalaceStepsDiyas } from './illustrations/PalaceSkyline';
import { LotusDivider } from './illustrations/GaneshaMotif';
import { AddToCalendar } from './AddToCalendar';

export function Schedule() {
  const [mobileDay, setMobileDay] = useState('all');

  const day1 = weddingConfig.days[0];
  const day2 = weddingConfig.days[1];

  return (
    <section
      id="schedule"
      aria-label="Two-Day Wedding Schedule"
      className="relative py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
            Two Days of Royal Traditions
          </p>
          <h2 className="mt-1.5 font-serif text-3xl font-semibold text-burgundy sm:text-5xl">
            Wedding Celebrations
          </h2>
          <p className="mt-2 font-body text-sm text-ink-muted sm:text-base">
            Every ritual, rhythm, and celebration crafted across Sunday &amp; Monday at{' '}
            {weddingConfig.venue.shortName}.
          </p>

          <LotusDivider className="mx-auto my-4 h-6 w-56" />

          <div className="mt-2 flex justify-center">
            <AddToCalendar
              variant="primary"
              label="Save Full 2-Day Wedding"
              eventTitle={weddingConfig.fullWeddingCalendar.title}
              description={weddingConfig.fullWeddingCalendar.description}
              startIso={weddingConfig.fullWeddingCalendar.startIso}
              endIso={weddingConfig.fullWeddingCalendar.endIso}
              location={weddingConfig.fullWeddingCalendar.location}
              filename="hitesh-anjali-full-wedding.ics"
            />
          </div>

          <div className="mx-auto mt-5 inline-flex max-w-xl items-center gap-2 rounded-full border border-gold/55 bg-parchment-50/95 px-4 py-2 font-body text-xs italic text-burgundy shadow-sm sm:text-sm">
            <MessageCircle className="h-4 w-4 shrink-0 text-emerald-royal" aria-hidden="true" />
            <span>{weddingConfig.venue.whatsappNotice}</span>
          </div>
        </div>

        {/* Mobile / Tablet Day Switcher */}
        <div
          role="tablist"
          aria-label="Select celebration day"
          className="mx-auto mt-8 flex max-w-md items-center justify-center gap-1.5 rounded-full border border-gold/50 bg-parchment-50 p-1 shadow-sm lg:hidden"
        >
          {[
            { id: 'all', label: 'Both Days' },
            { id: day1.id, label: 'Day 1 (17 Jan)' },
            { id: day2.id, label: 'Day 2 (18 Jan)' },
          ].map((tab) => {
            const active = mobileDay === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMobileDay(tab.id)}
                className={`flex-1 rounded-full px-3 py-2 font-sans text-xs font-semibold transition focus-royal ${
                  active
                    ? 'bg-emerald-royal text-gold-pale shadow-sm'
                    : 'text-ink-muted hover:text-burgundy'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Mobile / Tablet Stacked View */}
        <div className="mt-8 grid gap-8 lg:hidden">
          {(mobileDay === 'all' || mobileDay === day1.id) && <DayPanel day={day1} />}
          {(mobileDay === 'all' || mobileDay === day2.id) && <DayPanel day={day2} />}
        </div>

        {/* Desktop Side-by-Side Royal Layout with Central Illuminated Palace & Diyas */}
        <div className="mt-10 hidden lg:grid lg:grid-cols-[minmax(0,1fr)_165px_minmax(0,1fr)] lg:items-stretch lg:gap-5">
          <DayPanel day={day1} />

          <div className="flex flex-col items-center justify-center py-4">
            <PalaceStepsDiyas className="h-full max-h-[780px] w-full drop-shadow-md" />
          </div>

          <DayPanel day={day2} />
        </div>
      </div>
    </section>
  );
}
