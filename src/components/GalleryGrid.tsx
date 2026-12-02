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
}

export default function GalleryGrid({ artworks, hideAmbientVideo, enlargeOnly }: GalleryGridProps) {
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);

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
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {artworks.map((artwork, index) => (
            <ArtworkCard
              key={artwork.id}
              artwork={artwork}
              index={index}
              onSelect={setSelectedArtwork}
              compact
            />
          ))}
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
