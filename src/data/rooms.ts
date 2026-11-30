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
  /**
   * The room photo's own native width/height ratio (e.g. 2400x1350 → 1.7778).
   * The preview container must be sized to exactly this ratio — not a fixed
   * ratio shared across rooms — or the browser crops the delivered image
   * differently at different screen widths and the art drifts off the wall.
   * This is exactly what went wrong before: a shared `aspect-[8/5]` box with
   * `object-cover` looked fine in one narrow test and badly wrong at a wide
   * desktop width, because object-cover crops however much is needed to fill
   * a container whose ratio doesn't match the image's — and how much that is
   * changes with viewport width. Keeping the container's ratio equal to the
   * image's ratio means there is never anything to crop, at any width.
   */
  aspectRatio: number;
}

export const ROOM_BACKGROUNDS: RoomBackground[] = [
  {
    id: 'living-room',
    label: 'Living Room',
    cloudinaryPublicId: 'rooms/room-living-room-2',
    placement: { width: 300, offsetX: -60, offsetY: -260 },
    aspectRatio: 2400 / 1350,
  },
  {
    id: 'loft-wall',
    label: 'Loft Wall',
    cloudinaryPublicId: 'rooms/room-bedroom-1',
    placement: { width: 380, offsetX: -260, offsetY: 80 },
    aspectRatio: 2400 / 3600,
  },
  {
    id: 'home-office',
    label: 'Home Office',
    cloudinaryPublicId: 'rooms/room-office-2',
    placement: { width: 340, offsetX: 0, offsetY: -280 },
    aspectRatio: 2400 / 1600,
  },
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
