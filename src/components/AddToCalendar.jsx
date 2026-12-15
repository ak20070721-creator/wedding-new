import React, { useEffect, useRef, useState } from 'react';
import { CalendarPlus, ChevronDown, Download, ExternalLink } from 'lucide-react';
import { buildGoogleCalendarUrl, downloadIcsFile } from '../lib/calendar';

export function AddToCalendar({
  eventTitle,
  description,
  startIso,
  endIso,
  location,
  filename = 'hitesh-anjali-wedding',
  label = 'Add to calendar',
  variant = 'compact',
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const handleKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  const googleUrl = buildGoogleCalendarUrl({
    title: eventTitle,
    description,
    startIso,
    endIso,
    location,
  });

  const handleDownloadIcs = () => {
    downloadIcsFile({
      filename,
      title: eventTitle,
      description,
      startIso,
      endIso,
      location,
    });
    setOpen(false);
  };

  const buttonClasses =
    variant === 'primary'
      ? 'inline-flex items-center justify-center gap-2 rounded-full border border-gold bg-parchment-50 px-5 py-2.5 font-sans text-sm font-medium text-burgundy shadow-sm transition hover:bg-gold-pale/60 focus-royal'
      : 'inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-ivory/90 px-3 py-1 font-sans text-xs font-medium text-burgundy transition hover:border-gold hover:bg-parchment-50 focus-royal';

  return (
    <div ref={containerRef} className="relative inline-block text-left">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={buttonClasses}
      >
        <CalendarPlus className="h-3.5 w-3.5 text-gold-dark shrink-0" aria-hidden="true" />
        <span>{label}</span>
        <ChevronDown
          className={`h-3 w-3 text-gold-dark transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-30 mt-2 w-52 origin-top-right rounded-xl border border-gold/50 bg-ivory p-1.5 shadow-royal"
        >
          <a
            role="menuitem"
            href={googleUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between rounded-lg px-3 py-2 font-sans text-xs font-medium text-ink transition hover:bg-parchment-100 hover:text-burgundy focus-royal"
          >
            <span>Google Calendar</span>
            <ExternalLink className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
          </a>
          <button
            type="button"
            role="menuitem"
            onClick={handleDownloadIcs}
            className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left font-sans text-xs font-medium text-ink transition hover:bg-parchment-100 hover:text-burgundy focus-royal"
          >
            <span>Apple / Outlook (.ics)</span>
            <Download className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
