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

export type RoomCategory =
  | 'living-room'
  | 'dining-room'
  | 'family-room'
  | 'gallery-wall'
  | 'bedroom'
  | 'office'
  | 'kitchen';

export const ROOM_CATEGORY_LABELS: Record<RoomCategory, string> = {
  'living-room': 'Living Room',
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
  'living-room',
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
}

/** Resolves a RoomBackground to the actual <img> src. */
export function resolveRoomImage(room: RoomBackground): string {
  if (room.image) return room.image;
  if (room.cloudinaryPublicId) return buildCloudinaryDeliveryUrl(room.cloudinaryPublicId);
  return '';
}

export const ROOM_BACKGROUNDS: RoomBackground[] = [
  // Brad sent this one directly (12/2) rather than uploading to
  // Cloudinary — it's checked into the repo at public/images/rooms/ and
  // listed first so it's what shows when the page loads.
  { id: 'gallery-wall-1', category: 'gallery-wall', image: '/images/rooms/gallery-wall-1.jpg' },
  { id: 'living-room-1', category: 'living-room', cloudinaryPublicId: 'rooms/room-living-room-1' },
  { id: 'living-room-2', category: 'living-room', cloudinaryPublicId: 'rooms/room-living-room-2' },
  { id: 'office-1', category: 'office', cloudinaryPublicId: 'rooms/room-office-1' },
  { id: 'office-2', category: 'office', cloudinaryPublicId: 'rooms/room-office-2' },
  { id: 'bedroom-1', category: 'bedroom', cloudinaryPublicId: 'rooms/room-bedroom-1' },
  // Dining Room, Family Room, and Kitchen have no photos yet — their
  // tabs won't appear until at least one does.
];
