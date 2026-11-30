/**
 * "Rooms" preview feature: composites one of Brad's artworks onto a photo of a
 * real room using Cloudinary's layer-overlay transformations (no AR SDK, no
 * monthly fee — see the Nov 2026 conversation about ArtPlacer/Nvzn vs. a
 * Cloudinary overlay; Brad picked the Cloudinary route).
 *
 * How it works: both the room photo and every artwork image live in
 * Cloudinary (cloud name below). A room photo is referenced by its
 * `cloudinaryPublicId`; an artwork is overlaid with Cloudinary's `l_<public_id>`
 * layer syntax, framed with a white border + drop shadow, and positioned with
 * `g_center` + pixel offsets tuned by eye against each room photo at a fixed
 * delivered width of 1600px (see ROOM_BASE_WIDTH below — every offset/size here
 * assumes that width, so don't change ROOM_BASE_WIDTH without re-tuning).
 *
 * Room photos are stock photos (Unsplash License — free for commercial use,
 * no attribution required): not Brad's own space. If he later wants his own
 * walls in here, re-upload to Cloudinary under the `rooms/` folder and add an
 * entry below with new tuned offsets.
 */

export const CLOUDINARY_CLOUD_NAME =
  process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || 'dgz8wscjl';

/** Every placement offset below was tuned against the room photo delivered at
 *  this width — changing it would shift every piece of art off its wall. */
export const ROOM_BASE_WIDTH = 1600;

export interface RoomOverlayPlacement {
  /** Overlay width in px, at ROOM_BASE_WIDTH. Height follows the artwork's own
   *  aspect ratio. */
  width: number;
  /** Pixel offset from the room photo's center (g_center): positive x is
   *  right, positive y is down. */
  offsetX: number;
  offsetY: number;
}

export interface RoomBackground {
  id: string;
  label: string;
  /** Cloudinary public_id under the `rooms/` folder. */
  cloudinaryPublicId: string;
  placement: RoomOverlayPlacement;
}

export const ROOM_BACKGROUNDS: RoomBackground[] = [
  {
    id: 'living-room',
    label: 'Living Room',
    cloudinaryPublicId: 'rooms/room-living-room-2',
    placement: { width: 300, offsetX: -60, offsetY: -260 },
  },
  {
    id: 'loft-wall',
    label: 'Loft Wall',
    cloudinaryPublicId: 'rooms/room-bedroom-1',
    placement: { width: 380, offsetX: -260, offsetY: 80 },
  },
  {
    id: 'home-office',
    label: 'Home Office',
    cloudinaryPublicId: 'rooms/room-office-2',
    placement: { width: 340, offsetX: 0, offsetY: -280 },
  },
];

/** Artworks available in the Rooms preview, keyed by the same slug used in
 *  ARTWORKS / ORIGINAL_WORKS, mapped to their Cloudinary public_id under the
 *  `artworks/` folder. Only pieces with a real local image are included —
 *  the FinerWorks-hotlinked placeholder entries are left out on purpose. */
export const ROOM_ARTWORK_CLOUDINARY_IDS: Record<string, string> = {
  'red-sea-dance': 'artworks/red-sea-dance',
  'pond-at-the-landing': 'artworks/pond-at-the-landing',
  'charles-town-landing': 'artworks/charles-town-landing',
  'charleston-cobblestone-alley': 'artworks/charleston-cobblestone-alley',
  'lowcountry-marsh': 'artworks/lowcountry-marsh',
  'boat-harbor': 'artworks/boat-harbor',
  'horse-carriage': 'artworks/horse-carriage',
  'three-horses': 'artworks/three-horses',
  'dune-path-view-1': 'artworks/dune-path-view-1',
  'historic-cabin-meadow': 'artworks/historic-cabin-meadow',
  'aerial-city-grid': 'artworks/aerial-city-grid',
  'basket-weaver': 'artworks/basket-weaver',
  'bent-to-the-harvest': 'artworks/bent-to-the-harvest',
  'breaking-the-surface': 'artworks/breaking-the-surface',
  'through-the-rain': 'artworks/through-the-rain',
  reverence: 'artworks/reverence',
  'morning-weave': 'artworks/morning-weave',
  'first-marks': 'artworks/first-marks',
  'side-by-side': 'artworks/side-by-side',
};

export interface RoomArtworkOption {
  slug: string;
  title: string;
  cloudinaryPublicId: string;
}

/** Builds the composited "art on a wall" Cloudinary delivery URL. */
export function buildRoomPreviewUrl(
  room: RoomBackground,
  artworkCloudinaryId: string
): string {
  const { width, offsetX, offsetY } = room.placement;
  const layer = `l_${artworkCloudinaryId.replace(/\//g, ':')}`;
  return (
    `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/` +
    `f_auto,q_auto,w_${ROOM_BASE_WIDTH}/` +
    `${layer},w_${width},bo_16px_solid_white/` +
    `e_shadow:65/` +
    `fl_layer_apply,g_center,x_${offsetX},y_${offsetY}/` +
    `${room.cloudinaryPublicId}.jpg`
  );
}
