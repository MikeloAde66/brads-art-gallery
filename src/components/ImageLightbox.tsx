'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Artwork } from '@/data/artworks';

interface ImageLightboxProps {
  artwork: Artwork | null;
  onClose: () => void;
  /** Lets the lightbox step through the gallery without closing — undefined at either end. */
  onPrev?: () => void;
  onNext?: () => void;
}

/**
 * Just the photo, enlarged, full image visible (no cropping) — no title,
 * theme, price, or any other text. Per Brad: this page isn't a sales page,
 * so clicking a piece here should only ever show the picture itself.
 */
export default function ImageLightbox({ artwork, onClose, onPrev, onNext }: ImageLightboxProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev?.();
      if (e.key === 'ArrowRight') onNext?.();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {artwork && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-neutral-300 transition-colors hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>

          {onPrev && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              aria-label="Previous piece"
              className="absolute left-4 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-neutral-300 transition-colors hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}
          {onNext && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              aria-label="Next piece"
              className="absolute right-4 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-neutral-300 transition-colors hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}

          <motion.div
            className="relative h-[85vh] w-full max-w-5xl"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image src={artwork.image} alt="" fill className="object-contain" sizes="90vw" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
