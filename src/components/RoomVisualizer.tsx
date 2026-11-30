'use client';

import { useMemo, useState } from 'react';
import {
  ROOM_BACKGROUNDS,
  buildRoomPreviewUrl,
  type RoomArtworkOption,
} from '@/data/rooms';

interface RoomVisualizerProps {
  artworkOptions: RoomArtworkOption[];
  /** Preselects a piece — e.g. arriving from a product page's "Rooms" link.
   *  Falls back to the first option if the slug isn't in artworkOptions. */
  initialArtworkSlug?: string;
}

export default function RoomVisualizer({ artworkOptions, initialArtworkSlug }: RoomVisualizerProps) {
  const [roomId, setRoomId] = useState(ROOM_BACKGROUNDS[0].id);
  const [artworkSlug, setArtworkSlug] = useState(
    (initialArtworkSlug && artworkOptions.some((a) => a.slug === initialArtworkSlug)
      ? initialArtworkSlug
      : artworkOptions[0]?.slug) ?? ''
  );

  const room = useMemo(
    () => ROOM_BACKGROUNDS.find((r) => r.id === roomId) ?? ROOM_BACKGROUNDS[0],
    [roomId]
  );
  const artwork = useMemo(
    () => artworkOptions.find((a) => a.slug === artworkSlug) ?? artworkOptions[0],
    [artworkOptions, artworkSlug]
  );

  const previewUrl = artwork ? buildRoomPreviewUrl(room, artwork.cloudinaryPublicId) : null;

  if (!artwork) return null;

  return (
    <div className="mx-auto max-w-4xl">
      {/* The container's aspect ratio must match the room photo's own ratio
          exactly (see the comment on RoomBackground.aspectRatio) — otherwise
          object-fit crops a different amount at different screen widths and
          the art drifts off the wall. object-contain is the second
          safety net: even a 1px rounding difference just letterboxes instead
          of cropping into the placed artwork. */}
      <div
        className="relative w-full overflow-hidden bg-neutral-900"
        style={{ aspectRatio: room.aspectRatio }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- fully
            dynamic Cloudinary transformation URL built at render time, not a
            static local asset next/image can optimize */}
        <img
          key={previewUrl}
          src={previewUrl ?? undefined}
          alt={`${artwork.title} previewed in a ${room.label.toLowerCase()}`}
          className="h-full w-full object-contain"
        />
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.15em] text-neutral-500">Room</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {ROOM_BACKGROUNDS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRoomId(r.id)}
                className={`rounded-full border px-4 py-1.5 text-xs uppercase tracking-wide transition-colors ${
                  r.id === roomId
                    ? 'border-neutral-100 bg-neutral-100 text-neutral-950'
                    : 'border-neutral-700 text-neutral-300 hover:border-neutral-500'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.15em] text-neutral-500">Artwork</p>
          <select
            value={artworkSlug}
            onChange={(e) => setArtworkSlug(e.target.value)}
            className="mt-2 w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-sm text-neutral-100"
          >
            {artworkOptions.map((a) => (
              <option key={a.slug} value={a.slug}>
                {a.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-6 text-xs italic text-neutral-500">
        A size-and-placement preview, not an exact measurement — walk off your own wall before
        committing to a size.
      </p>
    </div>
  );
}
