/**
 * "Rooms" page: a plain browser of real room photos, by category, so a
 * buyer can picture their own wall before ordering — no AI render, no
 * artwork compositing, no picking a piece for them.
 *
 * Per Brad: "DO NOT MATCH ARTWORK! ... The users get to pick what they
 * want to see not us deciding for them" — this page shows room
 * backgrounds only. There is no v3 render step and nothing here is
 * artwork-specific. (v1 was a flat Cloudinary overlay; v2 sent the photo
 * to a third-party AI service, Segmind, to re-render the scene — both are
 * gone. Segmind was slow (15–30s) and failed outright when the vendor
 * hiccuped — "Couldn't render this preview." This version has no render
 * step at all, so there's nothing to fail.)
 *
 * Room photos are licensed free-for-commercial-use stock (Unsplash/Pexels/
 * Pixabay licenses — no attribution required, no watermark) uploaded to
 * Cloudinary under the `rooms/` folder; tell me to swap any of these for
 * a different photo.
 */

export const CLOUDINARY_CLOUD_NAME =
  process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || 'dgz8wscjl';

/** A plain, optimized Cloudinary delivery URL for a public_id. */
export function buildCloudinaryDeliveryUrl(publicId: string): string {
  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/f_auto,q_auto/${publicId}.jpg`;
}

// Living Room removed (12/4) — per Brad: "we're using Walls because we're
// displaying Wall Art," so Gallery Wall is the only room-photo category now.
export type RoomCategory =
  | 'dining-room'
  | 'family-room'
  | 'gallery-wall'
  | 'bedroom'
  | 'office'
  | 'kitchen';

export const ROOM_CATEGORY_LABELS: Record<RoomCategory, string> = {
  'dining-room': 'Dining Room',
  'family-room': 'Family Room',
  'gallery-wall': 'Gallery Wall',
  bedroom: 'Bedroom',
  office: 'Office',
  kitchen: 'Kitchen',
};

// Fixed tab order; a category with zero photos simply doesn't get a tab
// (see RoomVisualizer) rather than showing a blank, dead-end filter.
export const ROOM_CATEGORY_ORDER: RoomCategory[] = [
  'gallery-wall',
  'dining-room',
  'family-room',
  'bedroom',
  'office',
  'kitchen',
];

export interface RoomBackground {
  id: string;
  category: RoomCategory;
  /** Either a Cloudinary public_id under the `rooms/` folder, or a local
   *  path under /public (e.g. '/images/rooms/gallery-wall-1.jpg') for a
   *  photo Brad sent directly rather than uploading to Cloudinary. */
  cloudinaryPublicId?: string;
  image?: string;
  /** A short curator's description locked to this specific room photo —
   *  typed out once on screen, not a shared caption. Unset until Brad
   *  writes one for this photo. */
  caption?: string;
}

/** Resolves a RoomBackground to the actual <img> src. */
export function resolveRoomImage(room: RoomBackground): string {
  if (room.image) return room.image;
  if (room.cloudinaryPublicId) return buildCloudinaryDeliveryUrl(room.cloudinaryPublicId);
  return '';
}

/** A flat, separate "More Rooms" picker — Brad's set of additional room
 *  photos he gave by direct Cloudinary URL on 12/2, not sorted into a
 *  category yet. Plain backgrounds only, same as everything else on this
 *  page — no artwork, no overlay. */
export interface MoreRoomOption {
  id: string;
  label: string;
  /** Either a Cloudinary public_id, or a local path under /public (for a
   *  photo Brad sent directly rather than uploading to Cloudinary) — same
   *  either/or pattern as RoomBackground above. */
  cloudinaryPublicId?: string;
  image?: string;
  /** A short curator's description locked to this specific room photo —
   *  typed out once on screen, not a shared caption. Unset until Brad
   *  writes one for this photo. */
  caption?: string;
  /** Where/how big the "sent" painting sits on this specific wall. Per
   *  Brad (12/2): "You don't have to stay stuck in the middle on every
   *  print. Go with different sizes. Use the right side to place the
   *  painting away from the text... This has to be loose." Unset falls
   *  back to RoomVisualizer's default (right side, medium). */
  artPlacement?: {
    anchor: 'left' | 'center' | 'right';
    size: 'sm' | 'md' | 'lg';
  };
}

export const MORE_ROOMS: MoreRoomOption[] = [
  // Per Brad (12/4): keep these two, but they're just place-holding for now
  // — not wired up to display anything (no painting ever gets sent here;
  // they're mockup frames, not naked walls — see NAKED_WALL_ROOM_IDS below).
  { id: 'vgkihh', label: 'Office Desk', cloudinaryPublicId: 'pexels-canvy-mockups-56805-205321_vgkihh' },
  { id: 'qq6gl1', label: 'Console Nook', cloudinaryPublicId: 'pexels-elizabeth-zernetska-86424040-9737342_qq6gl1' },
  // ts5fo3 and vrflhs removed (12/2) — both are tall portrait photos that
  // blow up too far when cover-cropped to fill a wide full-bleed section.
  // vvshjw, fzau2h, qvgn9r, and c1s83v removed (12/4) — per Brad, delete
  // these unlabeled "Room — <id>" entries.
  { id: 'hgmsf3', label: 'Room — hgmsf3', cloudinaryPublicId: 'pexels-zandatsu-18132318_hgmsf3', artPlacement: { anchor: 'right', size: 'md' } },
  // Two naked walls Brad added (12/2) — bare concrete/plaster with gallery
  // spotlights, no baked-in frame graphic. Per Brad: these are "place an
  // image and get a curator output" walls, meant to break up the pattern
  // with a different lighting atmosphere from the others. Each one gets
  // its own placement/size (12/2: "you don't have to stay stuck in the
  // middle on every print... this has to be loose") so the four panels
  // actually look different from each other, not the same box reused.
  { id: 'c2asvu', label: 'Spotlight Wall — Dark', cloudinaryPublicId: 'Gemini_Generated_Image_1otbxg1otbxg1otb_copy_c2asvu', artPlacement: { anchor: 'right', size: 'lg' } },
  { id: 'syvvv9', label: 'Spotlight Wall — Bright', cloudinaryPublicId: 'Gemini_Generated_Image_1otbxg1otbxg1otb_syvvv9', artPlacement: { anchor: 'right', size: 'sm' } },
  { id: 'u1zuus', label: 'Spotlight Wall — u1zuus', cloudinaryPublicId: 'Gemini_Generated_Image_q7czqrq7czqrq7cz_u1zuus', artPlacement: { anchor: 'right', size: 'md' } },
  // Another naked wall, sent directly (12/4) rather than uploaded to
  // Cloudinary — sunlit carved-marble wall, bright and airy next to the
  // darker Spotlight Walls above.
  { id: 'natural-light', label: 'Natural Light', image: '/images/rooms/natural-light.jpg', artPlacement: { anchor: 'right', size: 'md' } },
  // Another naked wall, sent directly (12/6) — dark wet stone/rock with
  // water running over it, high texture and contrast. Placed left/large
  // for variety against the others, which lean right.
  { id: 'tide-pool', label: 'Tide Pool', image: '/images/rooms/tide-pool.jpg', artPlacement: { anchor: 'left', size: 'lg' } },
];

/** The "place an image and get a curator output" walls — bare walls with no
 *  baked-in frame graphic, as opposed to a mockup like Office Desk where
 *  the art has to nest into a specific frame shape. Per Brad: "all of the
 *  painting can be viewed on these walls" — every painting's "See It In
 *  This Room" button should be able to land on any of these, not just one
 *  fixed room. Add a new naked wall's id here (and to MORE_ROOMS above) and
 *  every painting's button can start landing there too — including the
 *  infrared/black and UV/purple walls Brad's planning. */
export const NAKED_WALL_ROOM_IDS: string[] = ['hgmsf3', 'c2asvu', 'syvvv9', 'u1zuus', 'natural-light', 'tide-pool'];

/** Picks one of the naked walls at random, so paintings spread across all
 *  of them instead of always landing on the same one. */
export function pickRandomNakedWallRoomId(): string {
  return NAKED_WALL_ROOM_IDS[Math.floor(Math.random() * NAKED_WALL_ROOM_IDS.length)];
}

export const ROOM_BACKGROUNDS: RoomBackground[] = [
  // Brad sent this one directly (12/2) rather than uploading to
  // Cloudinary — it's checked into the repo at public/images/rooms/ and
  // listed first so it's what shows when the page loads.
  { id: 'gallery-wall-1', category: 'gallery-wall', image: '/images/rooms/gallery-wall-1.jpg' },
  // Office and Bedroom removed (12/2) — tabs and photos pulled at Brad's
  // request. Living Room removed (12/4) — per Brad: "we're using Walls
  // because we're displaying Wall Art."
  // Dining Room, Family Room, Bedroom, and Kitchen have no photos — their
  // tabs won't appear until at least one does.
];
