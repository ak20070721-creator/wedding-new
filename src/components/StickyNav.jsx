import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Menu, X } from 'lucide-react';
import { weddingConfig } from '../data/wedding';
import { MonogramAH } from './illustrations/MonogramAH';
import { ShareButton } from './ShareButton';
import { MusicToggle } from './MusicToggle';

const NAV_ITEMS = [
  { href: '#countdown', label: 'Countdown' },
  { href: '#schedule', label: 'Schedule' },
  { href: '#style-secret', label: 'Style' },
  { href: '#venue', label: 'Venue' },
  { href: '#family', label: 'Family' },
  { href: '#rsvp', label: 'RSVP' },
];

export function StickyNav({ isMusicPlaying, onToggleMusic }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef(null);
  const openBtnRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Focus trap & Escape key for mobile drawer
  useEffect(() => {
    if (!drawerOpen) return;

    const drawerEl = drawerRef.current;
    const focusables = drawerEl
      ? drawerEl.querySelectorAll('a, button, [tabindex]:not([tabindex="-1"])')
      : [];
    const firstEl = focusables[0];
    const lastEl = focusables[focusables.length - 1];

    firstEl?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        openBtnRef.current?.focus();
        return;
      }
      if (e.key === 'Tab' && focusables.length > 0) {
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl?.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl?.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-gold/35 bg-parchment-50/95 shadow-card backdrop-blur-md'
          : 'border-b border-gold/20 bg-parchment-100/85 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 sm:px-6">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 rounded-full pr-2 focus-royal"
          aria-label="Anjali and Hitesh wedding home"
        >
          <MonogramAH className="h-9 w-9 shrink-0" idSuffix="nav" />
          <div className="leading-tight">
            <span className="block font-script text-xl text-burgundy sm:text-2xl">
              {weddingConfig.couple.bride} &amp; {weddingConfig.couple.groom}
            </span>
            <span className="block font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-gold-dark">
              {weddingConfig.meta.datesDisplay}
            </span>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-5 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-serif text-base font-semibold text-ink transition hover:text-burgundy focus-royal"
            >
              {item.label}
            </a>
          ))}
          <MusicToggle isPlaying={isMusicPlaying} onToggle={onToggleMusic} />
          <ShareButton variant="compact" />
        </nav>

        {/* Mobile quick actions & menu button */}
        <div className="flex items-center gap-1.5 md:hidden">
          <MusicToggle
            isPlaying={isMusicPlaying}
            onToggle={onToggleMusic}
            className="!px-2.5 !py-2"
          />
          <a
            href="#rsvp"
            className="rounded-full bg-burgundy px-3 py-1.5 font-sans text-xs font-medium text-parchment-50 shadow-sm transition hover:bg-burgundy-dark focus-royal"
          >
            RSVP
          </a>
          <button
            ref={openBtnRef}
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Open navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 bg-ivory text-burgundy transition hover:bg-parchment-50 focus-royal"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile slide-over drawer rendered in portal outside backdrop-blur header */}
      {drawerOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex justify-end bg-burgundy-deep/65 backdrop-blur-sm md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            id="mobile-nav-drawer"
          >
            <div
              className="fixed inset-0"
              onClick={() => setDrawerOpen(false)}
              aria-hidden="true"
            />
            <div
              ref={drawerRef}
              className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col justify-between border-l border-gold/50 bg-parchment-50 p-6 shadow-royal"
            >
              <div>
                <div className="flex items-center justify-between border-b border-gold/30 pb-4">
                  <span className="font-script text-2xl text-burgundy">
                    {weddingConfig.couple.bride} &amp; {weddingConfig.couple.groom}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setDrawerOpen(false);
                      openBtnRef.current?.focus();
                    }}
                    aria-label="Close navigation menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 bg-ivory text-burgundy focus-royal"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Mobile navigation links" className="mt-6 flex flex-col gap-2">
                  {NAV_ITEMS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className="rounded-lg px-3 py-2.5 font-serif text-xl font-semibold text-ink transition hover:bg-parchment-100 hover:text-burgundy focus-royal"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="border-t border-gold/30 pt-4 text-center">
                <p className="mb-3 font-sans text-xs text-ink-muted">
                  {weddingConfig.venue.shortName}
                </p>
                <ShareButton variant="compact" />
              </div>
            </div>
          </div>,
          document.body
        )}
    </header>
  );
}
