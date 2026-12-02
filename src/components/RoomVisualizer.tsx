'use client';

import { useMemo, useState } from 'react';
import {
  ROOM_BACKGROUNDS,
  ROOM_CATEGORY_LABELS,
  ROOM_CATEGORY_ORDER,
  buildCloudinaryDeliveryUrl,
  type RoomCategory,
} from '@/data/rooms';

export default function RoomVisualizer() {
  // Only show a tab for a category that actually has at least one photo —
  // no blank, dead-end filters.
  const availableCategories = useMemo(() => {
    const present = new Set<RoomCategory>(ROOM_BACKGROUNDS.map((r) => r.category));
    return ROOM_CATEGORY_ORDER.filter((c) => present.has(c));
  }, []);

  const [active, setActive] = useState<RoomCategory | null>(null);
  const activeCategory = active ?? availableCategories[0] ?? null;

  const photos = useMemo(
    () => ROOM_BACKGROUNDS.filter((r) => r.category === activeCategory),
    [activeCategory]
  );

  const [photoIndex, setPhotoIndex] = useState(0);
  const photo = photos[photoIndex] ?? photos[0];

  const handleSelectCategory = (category: RoomCategory) => {
    setActive(category);
    setPhotoIndex(0);
  };

  if (!activeCategory || !photo) return null;

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-8 flex flex-wrap gap-2">
        {availableCategories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => handleSelectCategory(category)}
            className={`rounded-full border px-4 py-1.5 text-xs uppercase tracking-[0.1em] transition-colors ${
              activeCategory === category
                ? 'border-neutral-100 bg-neutral-100 text-neutral-950'
                : 'border-neutral-700 text-neutral-300 hover:border-neutral-500'
            }`}
          >
            {ROOM_CATEGORY_LABELS[category]}
          </button>
        ))}
      </div>

      <div className="relative flex min-h-[420px] w-full items-center justify-center overflow-hidden bg-neutral-900">
        {/* Plain room photo — a static Cloudinary delivery URL, not a render. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={buildCloudinaryDeliveryUrl(photo.cloudinaryPublicId)}
          alt={`${ROOM_CATEGORY_LABELS[activeCategory]} setting`}
          className="h-full w-full object-contain"
        />
      </div>

      {photos.length > 1 && (
        <div className="mt-4 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => setPhotoIndex((i) => Math.max(0, i - 1))}
            disabled={photoIndex === 0}
            aria-label="Previous photo"
            className="rounded-full border border-neutral-700 p-1.5 text-neutral-300 transition-colors hover:border-neutral-500 disabled:opacity-30"
          >
            &lt;
          </button>
          <button
            type="button"
            onClick={() => setPhotoIndex((i) => Math.min(photos.length - 1, i + 1))}
            disabled={photoIndex >= photos.length - 1}
            aria-label="Next photo"
            className="rounded-full border border-neutral-700 p-1.5 text-neutral-300 transition-colors hover:border-neutral-500 disabled:opacity-30"
          >
            &gt;
          </button>
        </div>
      )}
    </div>
  );
}
