'use client';

import { useMemo, useState } from 'react';
import type { Artwork } from '@/data/artworks';
import type { Medium } from '@/data/printOptions';
import GalleryGrid from './GalleryGrid';

interface WallArtCategoryGridProps {
  artworks: Artwork[];
}

const CATEGORY_LABELS: Record<Medium, string> = {
  canvas: 'Canvas Prints',
  paper: 'Fine Art Paper Prints',
  acrylic: 'Acrylic Prints',
  metal: 'Metal Prints',
};

// Fixed display order, per Brad: Acrylic, Canvas, Paper, Metal. No "All" tab —
// a piece with no real FinerWorks SKU belongs to none of these and simply
// doesn't appear, rather than showing users a blank/unavailable thumbnail.
const CATEGORY_ORDER: Medium[] = ['acrylic', 'canvas', 'paper', 'metal'];

export default function WallArtCategoryGrid({ artworks }: WallArtCategoryGridProps) {
  // Only show category tabs for mediums that at least one piece actually offers.
  const availableCategories = useMemo(() => {
    const mediums = new Set<Medium>();
    for (const artwork of artworks) {
      for (const variant of artwork.variants) {
        mediums.add(variant.medium);
      }
    }
    return CATEGORY_ORDER.filter((m) => mediums.has(m));
  }, [artworks]);

  const [active, setActive] = useState<Medium | null>(null);
  const activeMedium = active ?? availableCategories[0] ?? null;

  const filtered = useMemo(() => {
    if (!activeMedium) return [];
    return artworks.filter((artwork) => artwork.variants.some((v) => v.medium === activeMedium));
  }, [artworks, activeMedium]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {availableCategories.map((medium) => (
          <button
            key={medium}
            type="button"
            onClick={() => setActive(medium)}
            className={`rounded-full border px-4 py-1.5 text-xs uppercase tracking-[0.1em] transition-colors ${
              activeMedium === medium
                ? 'border-neutral-100 bg-neutral-100 text-neutral-950'
                : 'border-neutral-700 text-neutral-300 hover:border-neutral-500'
            }`}
          >
            {CATEGORY_LABELS[medium]}
          </button>
        ))}
      </div>

      {/* key=activeMedium: forces a fresh GalleryGrid (page 0) each time the
          tab changes, so switching back to Acrylic doesn't reopen on
          whatever page you'd scrolled to before. */}
      <GalleryGrid
        key={activeMedium}
        artworks={filtered}
        pageSize={activeMedium === 'acrylic' ? 12 : undefined}
        paginationStyle="numbered"
      />
    </div>
  );
}
