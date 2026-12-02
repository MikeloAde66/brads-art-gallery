'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import type { Artwork } from '@/data/artworks';

interface OriginalWorksSlideshowProps {
  artworks: Artwork[];
}

// Comfortable, not fast: hold each slide for a while, cross-fade slowly.
const HOLD_MS = 6500;
const FADE_MS = 1400;

export default function OriginalWorksSlideshow({ artworks }: OriginalWorksSlideshowProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goTo = useCallback(
    (next: number) => {
      setIndex(((next % artworks.length) + artworks.length) % artworks.length);
    },
    [artworks.length]
  );

  useEffect(() => {
    if (paused || artworks.length <= 1) return undefined;
    timerRef.current = setTimeout(() => goTo(index + 1), HOLD_MS);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [index, paused, goTo, artworks.length]);

  if (artworks.length === 0) return null;

  return (
    <div
      className="relative mx-auto max-w-3xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden border border-neutral-800 bg-neutral-900 sm:aspect-[16/10]">
        {artworks.map((artwork, i) => (
          <div
            key={artwork.id}
            className="absolute inset-0"
            style={{
              opacity: i === index ? 1 : 0,
              transition: `opacity ${FADE_MS}ms ease-in-out`,
            }}
            aria-hidden={i !== index}
          >
            <Image
              src={artwork.image}
              alt={artwork.title || 'Original painting'}
              fill
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-contain"
              priority={i === 0}
            />
          </div>
        ))}

        {artworks.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Previous piece"
              className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center border border-neutral-700 bg-black/50 text-neutral-200 transition-colors hover:bg-black/80"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Next piece"
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center border border-neutral-700 bg-black/50 text-neutral-200 transition-colors hover:bg-black/80"
            >
              ›
            </button>
          </>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <p className="font-serif text-lg text-neutral-100">{artworks[index].title}</p>
        {artworks.length > 1 && (
          <div className="flex gap-2">
            {artworks.map((artwork, i) => (
              <button
                key={artwork.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show ${artwork.title || `piece ${i + 1}`}`}
                className={`h-1.5 w-5 transition-colors ${
                  i === index ? 'bg-neutral-200' : 'bg-neutral-700 hover:bg-neutral-500'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
