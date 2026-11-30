/**
 * "Rooms" preview feature: composites one of Brad's artworks onto a photo of
 * a real room.
 *
 * v1 of this used Cloudinary's layer-overlay transformations (a flat paste
 * of the artwork, framed with a white border + drop shadow, at a hand-tuned
 * pixel offset). Brad flagged it as looking "totally AI generated" next to a
 * Placeit mockup — because it was a flat overlay, not a real re-render of
 * the scene, so there was never going to be correct perspective or lighting
 * no matter how the offsets were tuned.
 *
 * v2 (current) sends the room photo and the artwork to Segmind's "Wall Art
 * Mock Up" workflow — an AI model that actually re-renders the artwork onto
 * the wall with real perspective, lighting, and shadow (pay-per-render, no
 * monthly subscription; see src/app/api/rooms/compose and /poll). The model
 * decides placement and scale itself, so there's no more manual offset
 * tuning here — just which room photo and which artwork.
 *
 * Room photos are stock photos (Unsplash License — free for commercial use,
 * no attribution required): not Brad's own space. If he later wants his own
 * walls in here, re-upload to Cloudinary under the `rooms/` folder and add
 * an entry below.
 */

export const CLOUDINARY_CLOUD_NAME =
  process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || 'dgz8wscjl';

/** A plain, optimized Cloudinary delivery URL for a public_id — no overlay
 *  transformations, since compositing now happens via the Segmind API. */
export function buildCloudinaryDeliveryUrl(publicId: string): string {
  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/f_auto,q_auto/${publicId}.jpg`;
}

export interface RoomBackground {
  id: string;
  label: string;
  /** Cloudinary public_id under the `rooms/` folder. */
  cloudinaryPublicId: string;
}

/**
 * Only Home Office is live for now — Brad said it's the only one that
 * looks right with the Segmind render. Living Room and Loft Wall are
 * commented out, not deleted: the Cloudinary assets are still there
 * (rooms/room-living-room-2, rooms/room-bedroom-1), so re-adding either
 * is a one-line uncomment once they're sourced/fixed.
 */
export const ROOM_BACKGROUNDS: RoomBackground[] = [
  // { id: 'living-room', label: 'Living Room', cloudinaryPublicId: 'rooms/room-living-room-2' },
  // { id: 'loft-wall', label: 'Loft Wall', cloudinaryPublicId: 'rooms/room-bedroom-1' },
  { id: 'home-office', label: 'Home Office', cloudinaryPublicId: 'rooms/room-office-2' },
];

/**
 * Artworks available in the Rooms preview, keyed by the same slug used in
 * ARTWORKS / ORIGINAL_WORKS, mapped to their Cloudinary public_id under the
 * `artworks/` folder.
 *
 * Deliberately a short, curated list, not "every piece with a local image" —
 * Brad asked for a few, picked by hand, rather than all of them dumped in.
 * Red Sea Dance is deliberately excluded — Brad said not to use it here.
 * Tell me to swap any of these for a different piece.
 */
export const ROOM_ARTWORK_CLOUDINARY_IDS: Record<string, string> = {
  'charles-town-landing': 'artworks/charles-town-landing',
  'lowcountry-marsh': 'artworks/lowcountry-marsh',
  'charleston-cobblestone-alley': 'artworks/charleston-cobblestone-alley',
  'basket-weaver': 'artworks/basket-weaver',
  'boat-harbor': 'artworks/boat-harbor',
};

export interface RoomArtworkOption {
  slug: string;
  title: string;
  cloudinaryPublicId: string;
}
