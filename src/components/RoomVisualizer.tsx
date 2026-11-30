'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ROOM_BACKGROUNDS, type RoomArtworkOption } from '@/data/rooms';

interface RoomVisualizerProps {
  artworkOptions: RoomArtworkOption[];
  /** Preselects a piece — e.g. arriving from a product page's "Rooms" link.
   *  Falls back to the first option if the slug isn't in artworkOptions. */
  initialArtworkSlug?: string;
}

type RenderState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'ready'; imageUrl: string }
  | { status: 'error' };

const POLL_INTERVAL_MS = 4000;
const MAX_POLLS = 20; // ~80s, generous for a render that's usually 15–30s

export default function RoomVisualizer({ artworkOptions, initialArtworkSlug }: RoomVisualizerProps) {
  const [roomId, setRoomId] = useState(ROOM_BACKGROUNDS[0].id);
  const [artworkSlug, setArtworkSlug] = useState(
    (initialArtworkSlug && artworkOptions.some((a) => a.slug === initialArtworkSlug)
      ? initialArtworkSlug
      : artworkOptions[0]?.slug) ?? ''
  );
  const [render, setRender] = useState<RenderState>({ status: 'idle' });
  const requestIdRef = useRef(0);

  const artwork = artworkOptions.find((a) => a.slug === artworkSlug) ?? artworkOptions[0];

  const runRender = useCallback(async (currentRoomId: string, artworkCloudinaryId: string) => {
    const requestId = ++requestIdRef.current;
    setRender({ status: 'loading' });

    try {
      const startRes = await fetch('/api/rooms/compose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomId: currentRoomId, artworkCloudinaryId }),
      });
      const startData = await startRes.json();
      if (!startRes.ok || !startData.pollUrl) throw new Error('start failed');
      if (requestId !== requestIdRef.current) return; // a newer selection superseded this one

      for (let attempt = 0; attempt < MAX_POLLS; attempt++) {
        await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS));
        if (requestId !== requestIdRef.current) return;

        const pollRes = await fetch(`/api/rooms/poll?url=${encodeURIComponent(startData.pollUrl)}`);
        const pollData = await pollRes.json();
        if (!pollRes.ok || pollData.status === 'FAILED') throw new Error('render failed');
        if (pollData.status === 'COMPLETED' && pollData.imageUrl) {
          if (requestId === requestIdRef.current) {
            setRender({ status: 'ready', imageUrl: pollData.imageUrl });
          }
          return;
        }
      }
      throw new Error('timed out');
    } catch {
      if (requestId === requestIdRef.current) setRender({ status: 'error' });
    }
  }, []);

  useEffect(() => {
    if (!artwork) return;
    // This is an imperative "kick off a fetch when the selection changes"
    // effect; the immediate setRender({status:'loading'}) inside runRender
    // is the point of the effect, not an accidental cascade.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    runRender(roomId, artwork.cloudinaryPublicId);
  }, [roomId, artwork, runRender]);

  if (!artwork) return null;

  const room = ROOM_BACKGROUNDS.find((r) => r.id === roomId) ?? ROOM_BACKGROUNDS[0];

  return (
    <div className="mx-auto max-w-4xl">
      <div className="relative flex min-h-[420px] w-full items-center justify-center overflow-hidden bg-neutral-900">
        {render.status === 'ready' && (
          // A rendered image URL from an external AI render service, not a static asset.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={render.imageUrl}
            alt={`${artwork.title} previewed in a ${room.label.toLowerCase()}`}
            className="h-full w-full object-contain"
          />
        )}

        {render.status === 'loading' && (
          <div className="flex flex-col items-center gap-3 text-neutral-400">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-neutral-600 border-t-neutral-200" />
            <p className="text-xs uppercase tracking-[0.15em]">Rendering preview…</p>
          </div>
        )}

        {render.status === 'error' && (
          <div className="flex flex-col items-center gap-3 text-center text-neutral-400">
            <p className="text-sm">Couldn&apos;t render this preview.</p>
            <button
              type="button"
              onClick={() => runRender(roomId, artwork.cloudinaryPublicId)}
              className="rounded-full border border-neutral-700 px-4 py-1.5 text-xs uppercase tracking-wide text-neutral-300 hover:border-neutral-500"
            >
              Try again
            </button>
          </div>
        )}
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.15em] text-neutral-500">Room</p>
          <select
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
            className="mt-2 w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-sm text-neutral-100"
          >
            {ROOM_BACKGROUNDS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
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
