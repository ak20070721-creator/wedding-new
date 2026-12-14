import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { weddingConfig } from '../data/wedding';

export function MusicToggle({ isPlaying, onToggle, className = '', tone = 'light' }) {
  const isDarkSurface = tone === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? 'Mute celebration music' : 'Play celebration music'}
      title={weddingConfig.audio.label}
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 font-sans text-xs font-medium shadow-card backdrop-blur-md transition focus-royal ${
        isDarkSurface
          ? 'border-gold/60 bg-burgundy-dark/80 text-parchment-50 hover:bg-burgundy-dark'
          : 'border-gold/60 bg-ivory/90 text-burgundy hover:bg-parchment-50'
      } ${className}`}
    >
      {isPlaying ? (
        <>
          <Volume2 className="h-4 w-4 text-gold" aria-hidden="true" />
          <span className="hidden sm:inline">Music On</span>
        </>
      ) : (
        <>
          <VolumeX className="h-4 w-4 opacity-75" aria-hidden="true" />
          <span className="hidden sm:inline">Music Off</span>
        </>
      )}
    </button>
  );
}
