'use client';

import { useState } from 'react';
import type { Artwork } from '@/data/artworks';
import ArtworkCard from './ArtworkCard';
import ProductModal from './ProductModal';
import ImageLightbox from './ImageLightbox';

interface GalleryGridProps {
  artworks: Artwork[];
  /** Skip the ambient looping bg-video box kept for the Shop page — the
   *  Media page's per-medium sections don't want it (it's unrelated test
   *  footage, not a piece in that medium). Defaults to showing it, so Shop
   *  is unaffected. */
  hideAmbientVideo?: boolean;
  /** Media page per-medium sections: clicking a piece just enlarges the
   *  photo (no title/price/product text) — per Brad, this page isn't a
   *  sales page. Shop page keeps the full ProductModal when this is unset. */
  enlargeOnly?: boolean;
  /** Media page per-medium sections: no title/medium/price caption under the
   *  thumbnails — just the photo, per Brad. */
  hideCaption?: boolean;
  /** Show only this many thumbnails at a time, with a next/prev arrow to
   *  page through the rest, instead of the whole set at once. Unset shows
   *  everything (current behavior — used for Acrylic for now). */
  pageSize?: number;
  /** 'arrows' (default) = the Media page's plain </> buttons. 'numbered' =
   *  Shop's Acrylic Prints tab — a Previous / 1 2 3… / Next bar, since that
   *  category has far more pieces than Canvas/Paper/Metal. */
  paginationStyle?: 'arrows' | 'numbered';
}

export default function GalleryGrid({
  artworks,
  hideAmbientVideo,
  enlargeOnly,
  hideCaption,
  pageSize,
  paginationStyle = 'arrows',
}: GalleryGridProps) {
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);
  const [page, setPage] = useState(0);

  const pageCount = pageSize ? Math.max(1, Math.ceil(artworks.length / pageSize)) : 1;
  const visibleArtworks = pageSize ? artworks.slice(page * pageSize, page * pageSize + pageSize) : artworks;

  const selectedIndex = selectedArtwork ? artworks.findIndex((a) => a.id === selectedArtwork.id) : -1;
  const handlePrev =
    selectedIndex > 0 ? () => setSelectedArtwork(artworks[selectedIndex - 1]) : undefined;
  const handleNext =
    selectedIndex >= 0 && selectedIndex < artworks.length - 1
      ? () => setSelectedArtwork(artworks[selectedIndex + 1])
      : undefined;

  return (
    <>
      {/* Temporary: no hero slot for now — keeping the top clean while we test the bg video. */}
      {artworks.length > 0 && (
        <div
          className={
            hideCaption
              ? 'grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6'
              : 'grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6'
          }
        >
          {visibleArtworks.map((artwork, index) => (
            <ArtworkCard
              key={artwork.id}
              artwork={artwork}
              index={index}
              onSelect={setSelectedArtwork}
              compact
              hideCaption={hideCaption}
            />
          ))}
        </div>
      )}

      {pageSize && pageCount > 1 && paginationStyle === 'arrows' && (
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            aria-label="Previous"
            className="rounded-full border border-neutral-700 p-1.5 text-neutral-300 transition-colors hover:border-neutral-500 disabled:opacity-30"
          >
            &lt;
          </button>
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
            disabled={page >= pageCount - 1}
            aria-label="Next"
            className="rounded-full border border-neutral-700 p-1.5 text-neutral-300 transition-colors hover:border-neutral-500 disabled:opacity-30"
          >
            &gt;
          </button>
        </div>
      )}

      {pageSize && pageCount > 1 && paginationStyle === 'numbered' && (
        <div className="mx-auto mt-10 flex w-fit items-center gap-1 rounded-full border border-neutral-700 px-2 py-2 text-sm">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="rounded-full px-3 py-1.5 text-neutral-400 transition-colors hover:text-neutral-200 disabled:opacity-30"
          >
            Previous
          </button>
          {Array.from({ length: pageCount }, (_, i) => i).map((i) => (
            <button
              key={i}
              type="button"
              onClick={() => setPage(i)}
              aria-current={i === page ? 'page' : undefined}
              className={`h-8 w-8 rounded-full transition-colors ${
                i === page
                  ? 'bg-neutral-100 text-neutral-950'
                  : 'text-neutral-300 hover:bg-neutral-800'
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
            disabled={page >= pageCount - 1}
            className="rounded-full px-3 py-1.5 text-emerald-400 transition-colors hover:text-emerald-300 disabled:opacity-30"
          >
            Next
          </button>
        </div>
      )}

      {/* Video preview box — kept per Brad; only the two static image teaser
          slots below it were removed. Box is 9:16 to match the clip's own
          portrait shape (1080x1920) instead of cropping it into a 4:3 box. */}
      {!hideAmbientVideo && (
        <div className="mt-16 max-w-xs">
          <div className="aspect-[9/16] w-full overflow-hidden bg-neutral-900">
            <video
              className="h-full w-full object-cover"
              src="https://res.cloudinary.com/dgz8wscjl/video/upload/v1769440943/F043A797-BBEB-49B7-B91C-A0F2D2DB680F_Copy_wevfi1.mov"
              autoPlay
              loop
              muted
              // No controls on purpose: this is a silent, looping ambient clip.
              // Leaving native controls in would let a visitor click the
              // volume icon and unmute it — "no sound, ever" per Brad.
              playsInline
              disablePictureInPicture
            />
          </div>
        </div>
      )}

      {enlargeOnly ? (
        <ImageLightbox
          artwork={selectedArtwork}
          onClose={() => setSelectedArtwork(null)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      ) : (
        <ProductModal
          artwork={selectedArtwork}
          onClose={() => setSelectedArtwork(null)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </>
  );
}
