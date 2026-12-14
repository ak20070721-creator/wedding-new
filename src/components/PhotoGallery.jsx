import React from 'react';
import { weddingConfig } from '../data/wedding';

/**
 * Config-gated gallery: stays completely hidden until real photo entries
 * ({ src, alt, caption }) are added to weddingConfig.gallery.images.
 */
export function PhotoGallery() {
  const images = weddingConfig.gallery?.images || [];
  if (images.length === 0) {
    return null;
  }

  return (
    <section
      id="gallery"
      aria-label={weddingConfig.gallery.heading}
      className="py-12 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="text-center font-serif text-3xl font-semibold text-burgundy sm:text-4xl">
          {weddingConfig.gallery.heading}
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((item, idx) => (
            <figure
              key={item.src || idx}
              className="overflow-hidden rounded-2xl border border-gold/45 bg-ivory p-2 shadow-card"
            >
              <img
                src={item.src}
                alt={item.alt || 'Wedding celebration moment'}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
              {item.caption && (
                <figcaption className="px-2 py-2 text-center font-body text-xs italic text-ink-muted">
                  {item.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
