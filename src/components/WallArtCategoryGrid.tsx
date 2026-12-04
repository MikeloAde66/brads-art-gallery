'use client';

import { useMemo, useState } from 'react';
import type { Artwork } from '@/data/artworks';
import type { Medium } from '@/data/printOptions';
import GalleryGrid from './GalleryGrid';

interface WallArtCategoryGridProps {
  artworks: Artwork[];
}

// 'photo' is a content-type category (real photographs), layered on top of
// the print-medium categories below — not itself a Medium from printOptions.
type Category = Medium | 'photo';

const CATEGORY_LABELS: Record<Category, string> = {
  photo: 'Photo Prints',
  canvas: 'Canvas Prints',
  paper: 'Fine Art Paper Prints',
  acrylic: 'Acrylic Prints',
  metal: 'Metal Prints',
};

// Fixed display order, per Brad (12/4): "add a photo prints button, all of
// the photo prints go in there" / "move from acrylic prints redirect to
// photo prints" / "keep all the photo prints together" — Photo Prints now
// takes the front/default slot Acrylic used to hold. No "All" tab — a piece
// with no real FinerWorks SKU belongs to none of these and simply doesn't
// appear, rather than showing users a blank/unavailable thumbnail.
const CATEGORY_ORDER: Category[] = ['photo', 'acrylic', 'canvas', 'paper', 'metal'];

export default function WallArtCategoryGrid({ artworks }: WallArtCategoryGridProps) {
  // Only show category tabs for categories that at least one piece actually
  // offers. A piece tagged isPhoto counts only toward Photo Prints — pulled
  // out of its medium tab so it isn't listed twice (per "keep all the photo
  // prints together").
  const availableCategories = useMemo(() => {
    const categories = new Set<Category>();
    for (const artwork of artworks) {
      if (artwork.isPhoto && artwork.variants.length > 0) {
        categories.add('photo');
        continue;
      }
      for (const variant of artwork.variants) {
        categories.add(variant.medium);
      }
    }
    return CATEGORY_ORDER.filter((c) => categories.has(c));
  }, [artworks]);

  const [active, setActive] = useState<Category | null>(null);
  const activeCategory = active ?? availableCategories[0] ?? null;

  const filtered = useMemo(() => {
    if (!activeCategory) return [];
    if (activeCategory === 'photo') {
      return artworks.filter((artwork) => artwork.isPhoto && artwork.variants.length > 0);
    }
    return artworks.filter(
      (artwork) => !artwork.isPhoto && artwork.variants.some((v) => v.medium === activeCategory)
    );
  }, [artworks, activeCategory]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {availableCategories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            className={`rounded-full border px-4 py-1.5 text-xs uppercase tracking-[0.1em] transition-colors ${
              activeCategory === category
                ? 'border-neutral-100 bg-neutral-100 text-neutral-950'
                : 'border-neutral-700 text-neutral-300 hover:border-neutral-500'
            }`}
          >
            {CATEGORY_LABELS[category]}
          </button>
        ))}
      </div>

      {/* key=activeCategory: forces a fresh GalleryGrid (page 0) each time the
          tab changes, so switching back to a tab doesn't reopen on whatever
          page you'd scrolled to before. */}
      <GalleryGrid
        key={activeCategory}
        artworks={filtered}
        pageSize={activeCategory === 'acrylic' ? 12 : undefined}
        paginationStyle="numbered"
      />
    </div>
  );
}
