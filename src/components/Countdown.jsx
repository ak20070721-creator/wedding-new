import React, { useEffect, useState } from 'react';
import { weddingConfig } from '../data/wedding';
import { LotusDivider } from './illustrations/GaneshaMotif';

function computeTimeRemaining(startIso, endIso) {
  const now = Date.now();
  const start = new Date(startIso).getTime();
  const end = new Date(endIso).getTime();

  if (now >= end) {
    return { phase: 'ended', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  if (now >= start) {
    return { phase: 'started', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const diff = Math.max(0, start - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { phase: 'counting', days, hours, minutes, seconds };
}

export function Countdown() {
  const [mounted, setMounted] = useState(false);
  const [timeState, setTimeState] = useState({
    phase: 'counting',
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    setMounted(true);
    const update = () =>
      setTimeState(
        computeTimeRemaining(
          weddingConfig.countdown.startIso,
          weddingConfig.countdown.endIso
        )
      );

    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: 'Days', value: timeState.days },
    { label: 'Hours', value: timeState.hours },
    { label: 'Minutes', value: timeState.minutes },
    { label: 'Seconds', value: timeState.seconds },
  ];

  return (
    <section
      id="countdown"
      aria-label="Countdown to the Wedding Celebrations"
      className="relative py-12 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="royal-border-frame rounded-3xl bg-parchment-50/95 px-5 py-8 text-center sm:px-10 sm:py-10">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
            Counting Down To Forever
          </p>
          <h2 className="mt-1.5 font-serif text-3xl font-semibold text-burgundy sm:text-4xl">
            Tilak &amp; Royal Festivities Begin
          </h2>
          <p className="mt-1 font-body text-sm text-ink-muted">
            Sunday, 17 January 2027 • 10:30 AM IST
          </p>

          <LotusDivider className="mx-auto my-4 h-6 w-52" />

          {!mounted ? (
            <div className="grid grid-cols-4 gap-2.5 sm:gap-4" aria-hidden="true">
              {['Days', 'Hours', 'Minutes', 'Seconds'].map((u) => (
                <div
                  key={u}
                  className="rounded-2xl border border-gold/40 bg-ivory px-2 py-4 shadow-sm sm:py-5"
                >
                  <div className="font-serif text-3xl font-bold text-burgundy sm:text-5xl">
                    --
                  </div>
                  <div className="mt-1 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                    {u}
                  </div>
                </div>
              ))}
            </div>
          ) : timeState.phase === 'started' ? (
            <div className="rounded-2xl border border-gold/50 bg-ivory px-6 py-7 shadow-card">
              <p className="font-serif text-2xl font-bold text-burgundy sm:text-3xl">
                {weddingConfig.countdown.startedHeading}
              </p>
              <p className="mt-2 font-body text-sm text-ink-muted sm:text-base">
                {weddingConfig.countdown.startedSubtext}
              </p>
            </div>
          ) : timeState.phase === 'ended' ? (
            <div className="rounded-2xl border border-gold/50 bg-ivory px-6 py-7 shadow-card">
              <p className="font-serif text-2xl font-bold text-burgundy sm:text-3xl">
                {weddingConfig.countdown.endedHeading}
              </p>
              <p className="mt-2 font-body text-sm text-ink-muted sm:text-base">
                {weddingConfig.countdown.endedSubtext}
              </p>
            </div>
          ) : (
            <div
              className="mx-auto grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
              aria-live="off"
            >
              {units.map((unit) => (
                <div
                  key={unit.label}
                  className="rounded-2xl border border-gold/45 bg-ivory px-3 py-4 shadow-card sm:py-5"
                >
                  <div className="font-serif text-4xl font-bold tabular-nums text-burgundy sm:text-5xl">
                    {String(unit.value).padStart(2, '0')}
                  </div>
                  <div className="mt-1 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
