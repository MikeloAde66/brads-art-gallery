'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import type { Artwork } from '@/data/artworks';

interface ArtworkCardProps {
  artwork: Artwork;
  index: number;
  onSelect: (artwork: Artwork) => void;
  compact?: boolean;
  /** Media page per-medium grids: just the photo, no title/medium/price caption. */
  hideCaption?: boolean;
}

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const MEDIUM_LABELS: Record<string, string> = {
  paper: 'Fine Art Paper',
  canvas: 'Canvas',
  acrylic: 'Acrylic',
  metal: 'Metal',
};

function uniqueInOrder<T>(values: T[]): T[] {
  return Array.from(new Set(values));
}

export default function ArtworkCard({ artwork, index, onSelect, compact = false, hideCaption = false }: ArtworkCardProps) {
  const hasPrints = artwork.variants.length > 0;
  const mediumLabel = uniqueInOrder(artwork.variants.map((v) => MEDIUM_LABELS[v.medium] ?? v.medium)).join(' & ');

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(artwork)}
      className="group text-left"
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={cardVariants}
    >
      <div
        className={
          hideCaption
            ? 'relative aspect-square w-full overflow-hidden border border-neutral-800 bg-neutral-900'
            : 'relative aspect-[4/5] w-full overflow-hidden bg-neutral-900'
        }
      >
        <Image
          src={artwork.image}
          alt={artwork.title}
          fill
          sizes={compact ? '(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw' : '(min-width: 768px) 50vw, 100vw'}
          className={hideCaption ? 'object-cover transition-opacity duration-500' : 'object-contain transition-opacity duration-500'}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>

      {!hideCaption && (
        <div className={compact ? 'mt-3' : 'mt-6 max-w-md'}>
          <h3 className={compact ? 'font-serif text-sm text-neutral-100' : 'font-serif text-xl text-neutral-100'}>
            {artwork.title}
          </h3>
          {mediumLabel && (
            <p className={compact ? 'mt-1 text-[10px] uppercase tracking-[0.1em] text-neutral-500' : 'mt-1 text-xs uppercase tracking-[0.15em] text-neutral-500'}>
              {mediumLabel}
            </p>
          )}

          {!compact && (
            <p className="mt-4 text-xs uppercase tracking-[0.1em] text-neutral-300">
              Original Work Available <span className="text-neutral-600">·</span> Inquire for Private Acquisition
            </p>
          )}

          {hasPrints && (
            <p className={compact ? 'mt-1 text-[10px] text-neutral-500' : 'mt-1 text-xs text-neutral-500'}>
              {compact ? 'Prints from $180' : 'Archival Prints Available from $180'}
            </p>
          )}
        </div>
      )}
    </motion.button>
  );
}
