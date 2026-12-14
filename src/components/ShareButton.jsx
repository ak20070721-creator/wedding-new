import React, { useState } from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { weddingConfig } from '../data/wedding';

export function ShareButton({ variant = 'pill' }) {
  const [copied, setCopied] = useState(false);

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const encodedText = encodeURIComponent(`${weddingConfig.share.whatsappText} ${shareUrl}`);
  const whatsappUrl = `https://wa.me/?text=${encodedText}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  };

  if (variant === 'compact') {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-ivory/90 px-3.5 py-1.5 font-sans text-xs font-medium text-burgundy transition hover:bg-gold-pale/50 focus-royal"
        aria-label="Share wedding invitation on WhatsApp"
      >
        <Share2 className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
        <span>Share</span>
      </a>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-gold/70 bg-emerald-royal px-5 py-2.5 font-sans text-sm font-medium text-parchment-50 shadow-sm transition hover:bg-emerald-dark focus-royal"
      >
        <Share2 className="h-4 w-4 text-gold-light" aria-hidden="true" />
        <span>Share on WhatsApp</span>
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-ivory px-4 py-2.5 font-sans text-sm font-medium text-burgundy transition hover:bg-parchment-50 focus-royal"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-emerald-royal" aria-hidden="true" />
            <span>Link Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-4 w-4 text-gold-dark" aria-hidden="true" />
            <span>Copy Link</span>
          </>
        )}
      </button>
    </div>
  );
}
