'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  MORE_ROOMS,
  NAKED_WALL_ROOM_IDS,
  ROOM_BACKGROUNDS,
  ROOM_CATEGORY_LABELS,
  ROOM_CATEGORY_ORDER,
  buildCloudinaryDeliveryUrl,
  resolveRoomImage,
  type RoomCategory,
} from '@/data/rooms';
import TypewriterCaption from './TypewriterCaption';

// Where the "sent" painting sits on a given wall, and how big — per Brad
// (12/2): "you don't have to stay stuck in the middle on every print...
// use the right side to place the painting away from the text... this has
// to be loose." Default (no artPlacement on the room) leans right at a
// medium size, clear of the left-side heading/tab text.
//
// The "right" anchor is tuned to Brad's most precise ask yet (12/2): "place
// right where the p begins to spell product. there" — pointing at the "P"
// in the header's "Products" nav item. Measured live against the deployed
// header (same `mx-auto max-w-6xl px-6` container used below and in
// Header.tsx): the "P" sits ~66% across that container's content width.
// Wrapping this overlay in the identical container/padding (instead of
// raw px pulled off the viewport edge) means the image lines up with that
// same "P" at any screen width, not just the one screenshot was taken at.
const ANCHOR_CLASSES: Record<'left' | 'center' | 'right', string> = {
  left: 'justify-start',
  center: 'justify-center',
  right: 'justify-start pl-[66%]',
};
// One consistent size for the sent painting on every wall — per Brad
// (12/2): "Undo this. I rather have the size I had before this," after the
// per-wall sm/md/lg sizing read as the painting's own size changing
// between walls. Then, same night: "Too Small. Bigger keep going. you are
// way off." — pushed well past the old max-w-[38%] baseline. Followed by
// "a tad bigger. almost there keep going", then an exact value: "72 %".
// Bumped again (12/4): "stretch to the size of the square of the screenshot
// img 2... you now control the size and the size has to be bigger than what
// you have" — raised the width cap and opened up the height band it sits in
// so a landscape photo (height-bound via object-contain) has more room to
// grow, not just the width ceiling.
const SENT_ART_MAX_WIDTH = 'max-w-[88%]';

export default function RoomVisualizer() {
  const searchParams = useSearchParams();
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

  // A separate flat picker for Brad's additional room photos — not sorted
  // into a category yet. Picking one overrides the category tabs below;
  // picking a category tab clears it again.
  const [moreRoomId, setMoreRoomId] = useState<string>('');
  const moreRoom = MORE_ROOMS.find((r) => r.id === moreRoomId);

  // A painting "sent" here from a product page via ?room=<id>&art=<image
  // url>. Plain overlay only — no frame-fit, no gateway, nothing built.
  // Just shows the picked room and drops the image on top of it.
  const [sentArt, setSentArt] = useState<string | null>(null);
  // The sent painting's own curator note — locked to that specific image,
  // never a shared/generic caption. Comes through as its own query param
  // alongside the image, so it travels with that exact piece.
  const [sentCaption, setSentCaption] = useState<string | null>(null);

  useEffect(() => {
    const roomParam = searchParams.get('room');
    const artParam = searchParams.get('art');
    const captionParam = searchParams.get('caption');
    if (roomParam && MORE_ROOMS.some((r) => r.id === roomParam)) {
      setActive(null);
      setMoreRoomId(roomParam);
    }
    if (artParam) setSentArt(artParam);
    if (captionParam) setSentCaption(captionParam);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // Switching the room/wall on screen should never drop the sent painting —
  // per Brad (12/4): "you are controlling which room the user gets to view
  // a piece. They should be able to choose any room at any time... even if
  // a room is pre-selected, the user should be able to see the art in the
  // other windows." So this only swaps the background; sentArt/sentCaption
  // carry over untouched.
  const handleSelectCategory = (category: RoomCategory) => {
    setActive(category);
    setPhotoIndex(0);
    setMoreRoomId('');
  };

  if (!activeCategory || !photo) return null;

  // Office Desk and Console Nook are mockup-frame photos, not naked walls —
  // per Brad (12/4): "the office and the console are not got to be used
  // for displaying anything... they are just there for now." So the sent
  // painting only overlays on Gallery Wall or one of the actual naked
  // walls, never on those two placeholder rooms.
  const showSentArt = Boolean(sentArt) && (!moreRoom || NAKED_WALL_ROOM_IDS.includes(moreRoom.id));

  // Whichever image is actually on screen gets its own caption and its own
  // key — switching images swaps in that image's caption and restarts the
  // typewriter, rather than carrying over the previous one.
  const activeCaption = showSentArt ? sentCaption : moreRoom?.caption ?? photo.caption;
  const captionKey = showSentArt && sentArt ? sentArt : moreRoom?.id ?? photo.id;

  const backgroundImage = moreRoom
    ? moreRoom.image ?? buildCloudinaryDeliveryUrl(moreRoom.cloudinaryPublicId!)
    : resolveRoomImage(photo);

  const artAnchor = moreRoom?.artPlacement?.anchor ?? 'right';

  return (
    <>
    {/* The photo IS the page background — full-bleed, behind everything in
        this section, not a framed box inset in the page. Per Brad: "THE CSS
        FOR THE ENTIRE PAGE." */}
    <div
      className="relative flex min-h-[80vh] w-full flex-col bg-neutral-950 bg-cover bg-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      {/* Dark scrim so the heading/tabs stay readable over any photo. */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/60" />

      {/* Plain "sent" painting — just the image shown over the room photo.
       *  No frame-fit, no gateway math, nothing built — per Brad: route the
       *  painting to the room, that's it. Anchored in the upper-middle of
       *  the frame (not down near the bottom edge) so it reads as hung on
       *  the wall at eye level, clear of the floor line — per Brad: "the
       *  object for you is to get the picture position on the wall not
       *  half way on the wall... don't make my work look tacky." */}
      {showSentArt && sentArt && (
        <div className="pointer-events-none absolute inset-x-0 top-[6%] bottom-[10%] z-[5] mx-auto w-full max-w-6xl px-6">
          <div className={`flex h-full items-center ${ANCHOR_CLASSES[artAnchor]}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={sentArt}
              alt="Selected painting"
              className={`max-h-full rounded-sm object-contain shadow-2xl ${SENT_ART_MAX_WIDTH}`}
            />
          </div>
        </div>
      )}

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 pt-24 sm:pt-32">
        <p className="text-xs uppercase tracking-[0.25em] text-neutral-300">See It On Your Wall</p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-neutral-50 sm:text-5xl">Rooms</h1>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-neutral-200 sm:text-base">
          Feel free to browse. Explore our room settings for living room, dining room, family
          room, gallery wall, bedroom, office, and kitchen — get a feel for placement.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {availableCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => handleSelectCategory(category)}
              className={`rounded-full border px-4 py-1.5 text-xs uppercase tracking-[0.1em] backdrop-blur-sm transition-colors ${
                activeCategory === category
                  ? 'border-neutral-100 bg-neutral-100 text-neutral-950'
                  : 'border-neutral-300/50 text-neutral-100 hover:border-neutral-100'
              }`}
            >
              {ROOM_CATEGORY_LABELS[category]}
            </button>
          ))}

          <select
            value={moreRoomId}
            onChange={(e) => {
              // Same rule as handleSelectCategory above — picking a
              // different room keeps whatever painting is currently shown.
              setMoreRoomId(e.target.value);
            }}
            className="rounded-full border border-neutral-300/50 bg-neutral-950/60 px-4 py-1.5 text-xs uppercase tracking-[0.1em] text-neutral-100 backdrop-blur-sm transition-colors hover:border-neutral-100"
          >
            <option value="">More Rooms</option>
            {MORE_ROOMS.map((room) => (
              <option key={room.id} value={room.id}>
                {room.label}
              </option>
            ))}
          </select>
        </div>

        {!moreRoom && photos.length > 1 && (
          <div className="mt-auto flex items-center gap-3 pt-24">
            <button
              type="button"
              onClick={() => setPhotoIndex((i) => Math.max(0, i - 1))}
              disabled={photoIndex === 0}
              aria-label="Previous photo"
              className="rounded-full border border-neutral-300/50 p-1.5 text-neutral-100 backdrop-blur-sm transition-colors hover:border-neutral-100 disabled:opacity-30"
            >
              &lt;
            </button>
            <button
              type="button"
              onClick={() => setPhotoIndex((i) => Math.min(photos.length - 1, i + 1))}
              disabled={photoIndex >= photos.length - 1}
              aria-label="Next photo"
              className="rounded-full border border-neutral-300/50 p-1.5 text-neutral-100 backdrop-blur-sm transition-colors hover:border-neutral-100 disabled:opacity-30"
            >
              &gt;
            </button>
          </div>
        )}
      </div>

      {/* Small ambient clip, bottom-right — not a hero, just a quiet touch.
       *  Silent and no controls on purpose (same rule as the Media page's
       *  ambient clip): no risk of a visitor unmuting it. */}
      <div className="absolute bottom-6 left-6 z-10 w-56 overflow-hidden rounded-lg border border-neutral-300/30 shadow-lg sm:w-72">
        <video
          className="aspect-video h-full w-full object-cover"
          src="https://res.cloudinary.com/dgz8wscjl/video/upload/v1796216273/7986314-hd_1920_1080_25fps_ryzroc.mp4"
          autoPlay
          loop
          muted
          playsInline
          disablePictureInPicture
        />
      </div>
    </div>

    {/* Curator's note — kept in the plain black band below the photo (per
     *  Brad: "stay in the black so people can read it"), never over the
     *  image itself. Locked to whichever image is on screen, typed out
     *  once and left showing (no loop, no repeat). */}
    {activeCaption && (
      <div className="w-full bg-neutral-950 px-6 py-10">
        <TypewriterCaption
          key={captionKey}
          captionKey={captionKey}
          text={activeCaption}
          className="mx-auto max-w-xl text-center font-serif text-base italic leading-relaxed text-neutral-100 sm:text-lg"
        />
      </div>
    )}
    </>
  );
}
