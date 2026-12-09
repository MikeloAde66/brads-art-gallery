import type { Medium } from './printOptions';

export interface ArtworkVariant {
  id: string;
  medium: Medium;
  sizeId: string;
  /** References MAT_OPTIONS — part of this variant's identity, since FinerWorks
   *  prices mat/mounting as part of one all-in SKU, not a separate add-on. */
  matId: string;
  sku: string;
  wholesalePrice: number;
  retailPrice: number;
}

export type OriginalMedium = 'charcoal' | 'acrylic' | 'liquid-lead' | 'oil';

export interface Artwork {
  id: string;
  slug: string;
  title: string;
  theme: 'impasto' | 'monochrome' | 'coastal' | 'chiaroscuro';
  image: string;
  variants: ArtworkVariant[];
  /** The medium the ORIGINAL piece was made in (not the print substrate above).
   *  Powers the Media menu's Charcoal/Acrylic/Liquid Lead/Oil sections — unset
   *  until Brad tags each piece, since only he knows which is which. */
  originalMedium?: OriginalMedium;
  /** Curated-series tags (e.g. 'new-earth') — powers the Collections pages.
   *  A piece can belong to more than one. */
  collections?: string[];
  /** True when this piece has no real FinerWorks SKU yet — real image, not yet
   *  orderable. Site should hide Add to Cart / show 'coming soon' for these. */
  notYetOrderable?: boolean;
  /** True for an actual photograph (a real-world shot), as opposed to one of
   *  Brad's paintings. Per Brad (12/4): "add a photo prints button, all of
   *  the photo prints go in there" / "keep all the photo prints together" —
   *  powers a dedicated Photo Prints tab on the Shop page instead of these
   *  showing up mixed into the Acrylic/Canvas/Paper/Metal tabs by print
   *  medium. Only set where confirmed (real camera-shot subject, not an
   *  AI-generated or painted piece) — not guessed across the whole catalog. */
  isPhoto?: boolean;
  /** Which ink color the "MB" signature stamp (shown on photo prints only)
   *  should use over this specific photo — 'black' for a light/bright
   *  photo, 'white' for a dark one. Defaults to 'white' when unset, since
   *  most of these photos read medium-to-dark in the corner the stamp
   *  sits in. Set per-photo by checking the actual corner brightness, not
   *  guessed across the board. */
  signatureInk?: 'black' | 'white';
  /** A short curator's description, locked to this specific piece — shown
   *  with a typewriter effect on the Rooms page when this artwork is sent
   *  there. Per Brad: "lock the quote to the image" — each image gets its
   *  own small curator description, not a shared/generic one. Unset until
   *  he writes one for a given piece. */
  curatorNote?: string;
}

export const ARTWORKS: Artwork[] = [
  {
    id: 'art-1',
    slug: 'red-sea-dance',
    title: 'Red Sea Dance',
    theme: 'impasto',
    image: '/images/works/red-sea-dance.jpg',
    variants: [], // real artwork, not yet in FinerWorks virtual inventory
    notYetOrderable: true,
  },
  {
    id: 'art-2',
    slug: 'pond-at-the-landing',
    title: 'Pond at the Landing',
    theme: 'coastal',
    // Higher-res flat file Brad sent directly (12/4), replacing the smaller
    // local copy, for enlarging on the Rooms page.
    image: 'https://res.cloudinary.com/dgz8wscjl/image/upload/v1796002790/artworks/pond-at-the-landing.jpg',
    variants: [], // real artwork, not yet in FinerWorks virtual inventory
    notYetOrderable: true,
  },
  {
    id: 'art-4',
    slug: 'charles-town-landing',
    title: 'Charles Town Landing',
    theme: 'chiaroscuro',
    image: '/images/works/charles-town-landing.jpg',
    variants: [], // real artwork, not yet in FinerWorks virtual inventory
    notYetOrderable: true,
    curatorNote:
      "Beneath a cathedral of ancient live oaks and whispering Spanish moss, sunlight dances across sacred ground at Charles Town Landing. A testament to the Lowcountry's poignant beauty, where nature's timeless grace stands watch over profound history. This composition highlights the dramatic, arching silhouettes of native oaks against a sunlit clearing. The piece celebrates the Lowcountry's iconic scenery—a landscape defined by quiet dignity, rich heritage, and enduring natural elegance.",
  },
  {
    id: 'art-5',
    slug: 'charleston-cobblestone-alley',
    title: 'Charleston Cobblestone Alley',
    theme: 'chiaroscuro',
    image: '/images/works/charleston-cobblestone-alley.jpg',
    // Now live in FinerWorks (12/6) — 4 confirmed SKUs added, so this is
    // orderable. (Caught a near-duplicate: I'd briefly created a second
    // "Charleston Alley" entry for this same photo from a new-SKU
    // screenshot before noticing this one already existed — merged here
    // instead, keeping this entry's higher-resolution image.)
    isPhoto: true,
    // Real photograph — per Brad (12/4) goes in the Photo Prints tab.
    //
    // NOTE: SKU AP76672P711931 (Giclee - Fine Art Paper Prints, 36x27"
    // Hahnemühle Photo Rag, Borderless) is confirmed live but its price was
    // cut off in the screenshot — not added yet. Send the price and I'll
    // add it as var-5e.
    variants: [
      {
        id: 'var-5a',
        medium: 'metal',
        sizeId: '14x11',
        matId: 'none',
        sku: 'AP76672P711933',
        wholesalePrice: 32.5,
        retailPrice: 32.5,
      },
      {
        id: 'var-5b',
        medium: 'metal',
        sizeId: '16x12',
        matId: 'none',
        sku: 'AP76672P711932',
        wholesalePrice: 73.75,
        retailPrice: 73.75,
      },
      {
        id: 'var-5c',
        medium: 'canvas',
        sizeId: '36x27',
        matId: 'none',
        sku: 'AP76672P711930',
        wholesalePrice: 242.5,
        retailPrice: 242.5,
      },
      {
        id: 'var-5d',
        medium: 'acrylic',
        sizeId: '32x24',
        matId: 'none',
        sku: 'AP76672P711929',
        wholesalePrice: 335,
        retailPrice: 335,
      },
    ],
  },
  {
    id: 'art-6',
    slug: 'lowcountry-marsh',
    title: 'Lowcountry Marsh',
    theme: 'coastal',
    image: '/images/works/lowcountry-marsh.jpg',
    // Real photograph — per Brad (12/4) goes in the Photo Prints tab.
    isPhoto: true,
    // Bright marsh/sky corner — black ink reads better than white here.
    signatureInk: 'black',
    variants: [
      {
        id: 'var-6a',
        medium: 'canvas',
        sizeId: '24x18',
        matId: 'none',
        sku: 'AP76672P706395',
        // Re-fixed (12/6) — same SKU, FinerWorks re-priced it (was $213.50).
        wholesalePrice: 107.5,
        retailPrice: 107.5,
      },
    ],
  },
  {
    id: 'art-8',
    slug: 'boat-harbor',
    title: 'Boat Harbor',
    theme: 'coastal',
    // Higher-res flat file Brad sent directly (12/4), replacing the smaller
    // local copy, for enlarging on the Rooms page.
    image: 'https://res.cloudinary.com/dgz8wscjl/image/upload/v1796002795/artworks/boat-harbor.jpg',
    // Real photograph — per Brad (12/4) goes in the Photo Prints tab.
    isPhoto: true,
    // Re-fixed (12/6) — same pattern as Da French Quadda: Brad resized this
    // SKU's image in FinerWorks' Print Online Setup Tool for better DPI.
    // Same SKU, new size and price (was 19x14 / $105.25).
    variants: [
      {
        id: 'var-8a',
        medium: 'canvas',
        sizeId: '30x24',
        matId: 'none',
        sku: 'AP76672P706200',
        // FinerWorks total_price is the only verified figure — no markup invented.
        wholesalePrice: 180,
        retailPrice: 180,
      },
    ],
  },
  {
    id: 'art-9',
    slug: 'horse-carriage',
    title: 'Horse Carriage',
    theme: 'chiaroscuro',
    image: '/images/works/horse-carriage.jpg',
    // Now live in FinerWorks (12/6) — two new SKUs added, so this is orderable.
    isPhoto: true,
    variants: [
      {
        id: 'var-9a',
        medium: 'acrylic',
        sizeId: '20x16',
        matId: 'none',
        sku: 'AP76672P711810',
        wholesalePrice: 140,
        retailPrice: 140,
      },
      {
        id: 'var-9b',
        medium: 'canvas',
        sizeId: '24x18',
        matId: 'none',
        sku: 'AP76672P711809',
        wholesalePrice: 107.5,
        retailPrice: 107.5,
      },
    ],
  },
  {
    id: 'art-10',
    slug: 'three-horses',
    title: 'Three Horses',
    theme: 'impasto',
    image: '/images/works/three-horses.jpg',
    variants: [], // real artwork, not yet in FinerWorks virtual inventory
    notYetOrderable: true,
  },
  {
    id: 'art-11',
    slug: 'dune-path-view-1',
    title: 'Dune Path View 1',
    theme: 'coastal',
    image: '/images/works/dune-path-view-1.jpg',
    variants: [
      {
        id: 'var-11a',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 24x24 / $86.25).
        medium: 'paper',
        sizeId: '14x11',
        matId: 'none',
        sku: 'AP76672P706409',
        wholesalePrice: 22.5,
        retailPrice: 22.5,
      },
    ],
  },
  {
    id: 'art-12',
    slug: 'historic-cabin-meadow',
    title: 'Historic Cabin Meadow',
    theme: 'chiaroscuro',
    image: '/images/works/historic-cabin-meadow.jpg',
    variants: [], // real artwork, not yet in FinerWorks virtual inventory
    notYetOrderable: true,
  },
  {
    id: 'art-13',
    slug: 'aerial-city-grid',
    title: 'Aerial City Grid',
    theme: 'chiaroscuro',
    image: '/images/works/aerial-city-grid.jpg',
    variants: [], // real artwork, not yet in FinerWorks virtual inventory
    notYetOrderable: true,
  },
  {
    id: 'art-14',
    slug: 'basket-weaver',
    title: 'The Basket Weaver',
    theme: 'monochrome',
    image: '/images/works/basket-weaver.jpg',
    // Already shown in the Shop as a purchasable print — Brad doesn't want
    // it duplicated on the Media page's Charcoal grid. Untagging it from
    // 'charcoal' removes it from that grid only; it's untouched everywhere
    // else (Shop, Behind the Easel pairing still works off the slug).
    variants: [
      {
        id: 'var-14a',
        medium: 'acrylic',
        sizeId: '26x33',
        matId: 'none',
        sku: 'AP76672P706220',
        // FinerWorks total_price is the only verified figure — no markup invented.
        wholesalePrice: 375,
        retailPrice: 375,
      },
    ],
  },
  {
    id: 'art-15',
    slug: 'bent-to-the-harvest',
    title: 'Bent to the Harvest',
    theme: 'monochrome',
    image: '/images/works/bent-to-the-harvest.jpg',
    variants: [
      {
        id: 'var-15a',
        medium: 'acrylic',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 16x20 / $140).
        sizeId: '20x30',
        matId: 'none',
        sku: 'AP76672P706225',
        wholesalePrice: 262.5,
        retailPrice: 262.5,
      },
    ],
  },
  {
    id: 'art-16',
    slug: 'breaking-the-surface',
    title: 'Breaking the Surface',
    theme: 'monochrome',
    image: '/images/works/breaking-the-surface.jpg',
    variants: [], // real artwork, not yet in FinerWorks virtual inventory
    notYetOrderable: true,
  },
  {
    id: 'art-17',
    slug: 'through-the-rain',
    title: 'Through the Rain',
    theme: 'monochrome',
    image: '/images/works/through-the-rain.jpg',
    variants: [], // real artwork, not yet in FinerWorks virtual inventory
    notYetOrderable: true,
  },
  {
    id: 'art-18',
    slug: 'reverence',
    title: 'Reverence',
    theme: 'monochrome',
    image: '/images/works/reverence.jpg',
    variants: [], // real artwork, not yet in FinerWorks virtual inventory
    notYetOrderable: true,
  },
  {
    id: 'art-19',
    slug: 'morning-weave',
    title: 'Morning Weave',
    theme: 'monochrome',
    image: '/images/works/morning-weave.jpg',
    variants: [], // real artwork, not yet in FinerWorks virtual inventory
    notYetOrderable: true,
  },
  {
    id: 'art-20',
    slug: 'first-marks',
    title: 'First Marks',
    theme: 'monochrome',
    image: '/images/works/first-marks.jpg',
    variants: [], // real artwork, not yet in FinerWorks virtual inventory
    notYetOrderable: true,
  },
  {
    id: 'art-21',
    slug: 'side-by-side',
    title: 'Side by Side',
    theme: 'monochrome',
    image: '/images/works/side-by-side.jpg',
    variants: [], // real artwork, not yet in FinerWorks virtual inventory
    notYetOrderable: true,
  },
  {
    id: 'art-22',
    slug: 'the-ravenel',
    title: "The Ravenel",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://finerworks-inventory-files.s3.us-east-1.amazonaws.com/76672/50c54815-4bf7-4f75-b6a7-bad8e7277437/preview.jpg",
    curatorNote:
      "The iconic span of the Charleston harbor is reborn in a fiery, textured dreamscape. High above the marshy lowlands, the dual towers of the Ravenel Bridge reach into a sky of molten amber and bruised indigo, silhouetted against a setting sun that ignites the Southern horizon. Bradley's rich impasto strokes capture the restless energy of the coastal twilight, transforming a marvel of modern engineering into a poetic monument of journey, homecoming, and the eternal, glowing spirit of the Lowcountry.",
    variants: [
      {
        id: 'var-22a',
        medium: 'acrylic',
        sizeId: '20x16',
        matId: 'none',
        sku: 'AP76672P706251',
        // FinerWorks total_price is the only verified figure — no markup invented.
        wholesalePrice: 140,
        retailPrice: 140,
      },
    ],
  },
  {
    // New artwork (12/9) — a separate, monochrome/graphite-style rendering of
    // the Ravenel Bridge, distinct from art-22's colorful impasto piece.
    // Wrongly merged into art-22 earlier tonight on subject-match alone
    // (both "a bridge") — reverted that. Title is pending: send the
    // FinerWorks Image Details panel (Display Title field) for this GUID
    // and I'll fill it in — leaving title blank rather than guessing, same
    // as "By a nose" got wrong by guessing earlier tonight.
    id: 'art-102',
    slug: 'the-cooper-river-bridge',
    // Confirmed (12/9) from FinerWorks' own Image Details panel for this
    // piece's GUID (FB43A80C-827A-4933-9113-6B078C952E04, updated 12/9):
    // Display Title "The Cooper River Bridge", "7 ITEMS" — matches exactly
    // the 7 SKUs already listed below. Title was blank pending this.
    title: 'The Cooper River Bridge',
    theme: 'monochrome',
    // Cropped from Brad's own FinerWorks product-modal screenshot (12/9) —
    // low-res placeholder until the real source file is sent, same as other
    // not-yet-uploaded pieces.
    image: '/images/works/ravenel-sketch.jpg',
    variants: [
      {
        id: 'var-102a',
        medium: 'metal',
        sizeId: '16x12',
        matId: 'none',
        sku: 'AP76672P713189',
        wholesalePrice: 40,
        retailPrice: 40,
      },
      {
        id: 'var-102b',
        medium: 'paper',
        sizeId: '16x12',
        matId: 'none',
        sku: 'AP76672P713188',
        wholesalePrice: 28.75,
        retailPrice: 28.75,
      },
      {
        id: 'var-102c',
        medium: 'acrylic',
        sizeId: '16x12',
        matId: 'none',
        sku: 'AP76672P713186',
        wholesalePrice: 83.75,
        retailPrice: 83.75,
      },
      {
        id: 'var-102d',
        medium: 'acrylic',
        sizeId: '22x16',
        matId: 'none',
        sku: 'AP76672P713185',
        wholesalePrice: 153.75,
        retailPrice: 153.75,
      },
      {
        id: 'var-102e',
        medium: 'acrylic',
        sizeId: '20x16',
        matId: 'none',
        sku: 'AP76672P713184',
        wholesalePrice: 140,
        retailPrice: 140,
      },
      {
        id: 'var-102f',
        medium: 'paper',
        sizeId: '20x16',
        matId: 'none',
        sku: 'AP76672P713183',
        wholesalePrice: 61.25,
        retailPrice: 61.25,
      },
      {
        id: 'var-102g',
        medium: 'canvas',
        sizeId: '20x16',
        matId: 'none',
        sku: 'AP76672P713182',
        wholesalePrice: 80,
        retailPrice: 80,
      },
    ],
  },
  {
    id: 'art-23',
    slug: 'still-flowers',
    title: "Still Flowers",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://inventory.finerworks.com/e4473aae-0a52-4b20-b496-e8580694d7e3/t173828034470937177__there-are-many-flowers-that-are-painting-with-gold-generative-ai_958108-21497_Original/preview/t173828034470937177__there-are-many-flowers-that-are-painting-with-gold-generative-ai_958108-21497_Original.JPG",
    variants: [
      {
        id: 'var-23a',
        medium: 'paper',
        sizeId: '16x20',
        matId: 'none',
        sku: 'AP76672P543999',
        // Re-fixed (12/6) — same SKU, FinerWorks re-priced (was $169).
        wholesalePrice: 38,
        retailPrice: 38,
      },
      {
        id: 'var-23b',
        medium: 'paper',
        sizeId: '11x14',
        matId: 'none',
        sku: 'AP76672P544005',
        // Re-fixed (12/6) — same SKU, FinerWorks re-priced (was $120).
        wholesalePrice: 22.5,
        retailPrice: 22.5,
      },
      {
        id: 'var-23c',
        medium: 'paper',
        sizeId: '16x16',
        matId: 'none',
        sku: 'AP76672P544008',
        // Re-fixed (12/6) — same SKU, FinerWorks re-priced (was $268.62).
        wholesalePrice: 37.5,
        retailPrice: 37.5,
      },
      {
        id: 'var-23d',
        medium: 'paper',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 20x24 / $224).
        sizeId: '16x20',
        matId: 'none',
        sku: 'AP76672P544011',
        wholesalePrice: 38,
        retailPrice: 38,
      },
      {
        id: 'var-23e',
        medium: 'canvas',
        sizeId: '11x14',
        matId: 'none',
        sku: 'AP76672P544015',
        // Re-fixed (12/6) — same SKU, FinerWorks re-priced (was $82).
        wholesalePrice: 25,
        retailPrice: 25,
      },
      {
        id: 'var-23f',
        medium: 'canvas',
        sizeId: '16x20',
        matId: 'none',
        sku: 'AP76672P544016',
        // Re-fixed (12/6) — same SKU, FinerWorks re-priced (was $215).
        wholesalePrice: 51.25,
        retailPrice: 51.25,
      },
    ],
  },
  {
    id: 'art-24',
    slug: 'rusted-tide',
    title: "Rusted Tide",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://inventory.finerworks.com/e4473aae-0a52-4b20-b496-e8580694d7e3/r172098382119527749__real_thingy_abstract/preview/r172098382119527749__real_thingy_abstract.JPG",
    variants: [
      {
        id: 'var-24a',
        medium: 'paper',
        sizeId: '20x16',
        matId: 'none',
        sku: 'AP76672P497869',
        // Re-fixed (12/6) — same SKU, FinerWorks re-priced (was $215).
        wholesalePrice: 43.75,
        retailPrice: 43.75,
      },
      {
        id: 'var-24b',
        medium: 'metal',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 20x16 / $146.25).
        sizeId: '16x12',
        matId: 'none',
        sku: 'AP76672P497870',
        wholesalePrice: 96.25,
        retailPrice: 96.25,
      },
      {
        id: 'var-24c',
        medium: 'paper',
        sizeId: '14x11',
        matId: 'none',
        sku: 'AP76672P497871',
        // Re-fixed (12/6) — same SKU, FinerWorks re-priced (was $143).
        wholesalePrice: 20,
        retailPrice: 20,
      },
      {
        id: 'var-24d',
        medium: 'acrylic',
        sizeId: '20x16',
        matId: 'none',
        sku: 'AP76672P497872',
        // FinerWorks total_price is the only verified figure — no markup invented.
        wholesalePrice: 140,
        retailPrice: 140,
      },
      {
        id: 'var-24e',
        medium: 'canvas',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 19x13 / $40).
        sizeId: '16x12',
        matId: 'none',
        sku: 'AP76672P497873',
        wholesalePrice: 30,
        retailPrice: 30,
      },
      {
        id: 'var-24f',
        medium: 'canvas',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 30x20 / $97.50).
        sizeId: '16x12',
        matId: 'none',
        sku: 'AP76672P497874',
        wholesalePrice: 30,
        retailPrice: 30,
      },
      {
        id: 'var-24g',
        medium: 'canvas',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 36x24 / $140).
        sizeId: '16x12',
        matId: 'none',
        sku: 'AP76672P497875',
        wholesalePrice: 30,
        retailPrice: 30,
      },
      {
        id: 'var-24h',
        medium: 'canvas',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 32x26 / $207.50).
        sizeId: '14x11',
        matId: 'none',
        sku: 'AP76672P497878',
        wholesalePrice: 37.5,
        retailPrice: 37.5,
      },
      {
        id: 'var-24i',
        medium: 'acrylic',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 20x16 / $140).
        sizeId: '14x11',
        matId: 'none',
        sku: 'AP76672P497879',
        wholesalePrice: 66.25,
        retailPrice: 66.25,
      },
    ],
  },
  {
    id: 'art-25',
    slug: 'gilded-blooms',
    title: "Gilded Blooms",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://inventory.finerworks.com/e4473aae-0a52-4b20-b496-e8580694d7e3/p173828030467155179__painting-flowers-black-background-generative-ai_902639-74_Original/preview/p173828030467155179__painting-flowers-black-background-generative-ai_902639-74_Original.JPG",
    curatorNote:
      "A nocturnal garden awakens in a breathless dance of shadow and gold. Like a memory of autumn preserved in amber, these velvety, dark-petaled blossoms unfold with luminous resilience, their delicate forms traced in metallic filigree that catches the mind's fading light. Dripping with natural grace and gilded accents, this evocative piece feels less like a simple floral study and more like a captured fragment of a twilight dream—rich, textured, and eternally opulent.",
    variants: [
      {
        id: 'var-25a',
        medium: 'acrylic',
        sizeId: '20x30',
        matId: 'none',
        sku: 'AP76672P544118',
        // FinerWorks total_price is the only verified figure — no markup invented.
        wholesalePrice: 262.5,
        retailPrice: 262.5,
      },
    ],
  },
  // art-26 "Cubanist" removed (12/2) — duplicate of art-35 "Cubanist style",
  // same face/subject; Brad kept the other one.
  {
    id: 'art-27',
    slug: 'lion-heart',
    title: "Lion Heart",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://finerworks-inventory-files.s3.us-east-1.amazonaws.com/76672/8f40d1e0-6549-4567-9ff3-8edbe7949aea/preview.jpg",
    variants: [
      {
        id: 'var-27a',
        medium: 'acrylic',
        sizeId: '12x16',
        matId: 'none',
        sku: 'AP76672P706250',
        // FinerWorks total_price is the only verified figure — no markup invented.
        wholesalePrice: 83.75,
        retailPrice: 83.75,
      },
    ],
  },
  {
    id: 'art-103',
    slug: 'horse-race',
    // New artwork (12/9) — confirmed via FinerWorks' own Image Details panel,
    // GUID E84A4898-4097-45FB-9227-8D903637C6BD (updated 12/9): Display Title
    // "Horse Race", "5 ITEMS". These are the 5 SKUs that were originally
    // mis-merged into art-28 ("The Stakes Are High") earlier tonight, then
    // removed from it — this is where they actually belong.
    title: 'Horse Race',
    theme: 'impasto',
    // Cropped from Brad's own FinerWorks product-modal screenshot (12/9) —
    // low-res placeholder until the real source file is sent, same convention
    // as other not-yet-uploaded pieces.
    image: '/images/works/horse-race.jpg',
    variants: [
      {
        id: 'var-103a',
        medium: 'metal',
        sizeId: '16x12',
        matId: 'none',
        sku: 'AP76672P713191',
        wholesalePrice: 40,
        retailPrice: 40,
      },
      {
        id: 'var-103b',
        medium: 'paper',
        sizeId: '16x12',
        matId: 'none',
        sku: 'AP76672P713192',
        wholesalePrice: 36.25,
        retailPrice: 36.25,
      },
      {
        id: 'var-103c',
        medium: 'canvas',
        sizeId: '20x16',
        matId: 'none',
        sku: 'AP76672P713173',
        wholesalePrice: 80,
        retailPrice: 80,
      },
      {
        id: 'var-103d',
        medium: 'paper',
        sizeId: '20x16',
        matId: 'none',
        sku: 'AP76672P713174',
        wholesalePrice: 61.25,
        retailPrice: 61.25,
      },
      {
        id: 'var-103e',
        medium: 'acrylic',
        sizeId: '20x16',
        matId: 'none',
        sku: 'AP76672P713179',
        wholesalePrice: 140,
        retailPrice: 140,
      },
    ],
  },
  {
    id: 'art-28',
    slug: 'the-stakes-are-high',
    // Confirmed (12/9) from FinerWorks' own Image Details panel for this
    // piece's actual GUID (264B4767-1CB8-478C-AABC-6B181266087F, updated
    // 12/6): Display Title "The Stakes Are High". Earlier tonight this was
    // wrongly renamed to "By a nose" and given 5 extra size/medium SKUs —
    // those belong to a different GUID (E84A4898) and have been removed.
    // This piece has exactly 1 confirmed SKU per FinerWorks ("1 ITEMS").
    title: "The Stakes Are High",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://inventory.finerworks.com/e4473aae-0a52-4b20-b496-e8580694d7e3/I173486427937243450__IMG_3693/preview/I173486427937243450__IMG_3693.jpeg",
    variants: [
      {
        id: 'var-28a',
        medium: 'paper',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 18x26 / $63.75).
        sizeId: '13x19',
        matId: 'none',
        sku: 'AP76672P533667',
        wholesalePrice: 33.75,
        retailPrice: 33.75,
      },
    ],
  },
  {
    id: 'art-29',
    slug: 'done-at-work',
    title: "Done At Work",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://inventory.finerworks.com/e4473aae-0a52-4b20-b496-e8580694d7e3/I173486427937291967__IMG_2904_Copy/preview/I173486427937291967__IMG_2904_Copy.jpeg",
    variants: [
      {
        id: 'var-29a',
        medium: 'paper',
        sizeId: '12x16',
        matId: 'none',
        sku: 'AP76672P533662',
        // FinerWorks total_price is the only verified figure — no markup invented.
        wholesalePrice: 26.25,
        retailPrice: 26.25,
      },
    ],
  },
  {
    id: 'art-30',
    slug: 'abstract-figures',
    title: "Abstract Figures",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://finerworks-inventory-files.s3.us-east-1.amazonaws.com/76672/89bcbfdb-ae5d-4b2e-9b20-baf9a6bb44e3/preview.jpg",
    variants: [
      {
        id: 'var-30a',
        medium: 'canvas',
        sizeId: '16x20',
        matId: 'none',
        sku: 'AP76672P706249',
        // FinerWorks total_price is the only verified figure — no markup invented.
        wholesalePrice: 80,
        retailPrice: 80,
      },
    ],
  },
  {
    id: 'art-34',
    slug: 'kathy-dramatic',
    title: "Kathy",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://finerworks-inventory-files.s3.us-east-1.amazonaws.com/76672/70b36370-f16a-45bc-a9a1-daf2212365e2/preview.jpg",
    variants: [
      {
        id: 'var-34a',
        medium: 'acrylic',
        sizeId: '20x28',
        matId: 'none',
        sku: 'AP76672P706193',
        // FinerWorks total_price is the only verified figure — no markup invented.
        wholesalePrice: 245,
        retailPrice: 245,
      },
    ],
  },
  {
    id: 'art-35',
    slug: 'cubanist-style',
    title: "Cubanist style",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://finerworks-inventory-files.s3.us-east-1.amazonaws.com/76672/41cee8bf-4e5e-4680-bbd3-00e5477348dc/preview.jpg",
    curatorNote:
      "A kaleidoscope of human emotion, rendered in bold, fracturing planes of color and memory. This striking portrait of a woman's face is a tapestry of vivid expression, where deep teal, fiery crimson, and sunburst yellow collide in thick, sculptural brushwork. Her soulful, searching eyes anchor a chaotic mosaic of identity, capturing the complex, multi-layered strength of the human spirit. It is a powerful, visual song of resilience—passionate, fragmented, and unapologetically alive.",
    variants: [
      {
        id: 'var-35a',
        medium: 'canvas',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 18x26 / $683).
        sizeId: '9x13',
        matId: 'none',
        sku: 'AP76672P497876',
        wholesalePrice: 18.75,
        retailPrice: 18.75,
      },
      {
        id: 'var-35b',
        medium: 'acrylic',
        sizeId: '18x26',
        matId: 'none',
        sku: 'AP76672P706362',
        // FinerWorks total_price is the only verified figure — no markup invented.
        wholesalePrice: 203.75,
        retailPrice: 203.75,
      },
    ],
  },
  {
    id: 'art-36',
    slug: 'flower',
    title: "Flower",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://s3.amazonaws.com/imagestoprint.yakmonkey.com/e4473aae-0a52-4b20-b496-e8580694d7e3/f177602098848154567__flower_from_unsplash_1/preview/f177602098848154567__flower_from_unsplash_1.jpeg",
    variants: [
      {
        id: 'var-36a',
        medium: 'acrylic',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 12x16 / $83.75).
        sizeId: '12x24',
        matId: 'none',
        sku: 'AP76672P706246',
        wholesalePrice: 125,
        retailPrice: 125,
      },
    ],
  },
  {
    id: 'art-37',
    slug: 'flowers',
    title: "Flowers",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://finerworks-inventory-files.s3.us-east-1.amazonaws.com/76672/a7571655-b818-466f-84cd-d04e071ba8c5/preview.jpg",
    variants: [
      {
        id: 'var-37a',
        medium: 'metal',
        sizeId: '12x16',
        matId: 'none',
        sku: 'AP76672P706254',
        // FinerWorks total_price is the only verified figure — no markup invented.
        wholesalePrice: 96.25,
        retailPrice: 96.25,
      },
    ],
  },
  {
    id: 'art-38',
    slug: 'first-find',
    title: "First Find",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://finerworks-inventory-files.s3.us-east-1.amazonaws.com/76672/115cef0e-ad6c-48f2-885c-8f542046792d/preview.jpg",
    variants: [
      {
        id: 'var-38a',
        medium: 'acrylic',
        sizeId: '20x16',
        matId: 'none',
        sku: 'AP76672P706257',
        // FinerWorks total_price is the only verified figure — no markup invented.
        wholesalePrice: 98.75,
        retailPrice: 98.75,
      },
      {
        id: 'var-38c',
        medium: 'acrylic',
        sizeId: '20x16',
        matId: 'none',
        sku: 'AP76672P533668',
        // FinerWorks total_price is the only verified figure — no markup invented.
        wholesalePrice: 112,
        retailPrice: 112,
      },
      {
        // Merged in from the old broken "art-57" duplicate entry — same price,
        // same size/format (11x14 Framed Giclee), and Brad's own FinerWorks
        // grid shows this SKU's thumbnail as the same piece. That old entry's
        // image link was dead (404) and its title was a leftover placeholder,
        // so it's removed below rather than kept as a second broken listing.
        id: 'var-38d',
        medium: 'paper',
        sizeId: '11x14',
        matId: 'none',
        sku: 'AP76672P533670',
        wholesalePrice: 172.5,
        retailPrice: 172.5,
      },
    ],
  },
  {
    id: 'art-39',
    slug: 'abstract-painting',
    title: "Abstract Painting",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://inventory.finerworks.com/e4473aae-0a52-4b20-b496-e8580694d7e3/f172098606637225998__fantasy_thingy/preview/f172098606637225998__fantasy_thingy.JPG",
    curatorNote:
      "Electric cobalt and midnight shadows rise like a dream-built metropolis through a pastel dawn. Sharp architectural lines dissolve into mist and stray sparks of gold and magenta, capturing the restless pulse of a city caught between waking and memory.",
    variants: [
      {
        id: 'var-39a',
        medium: 'acrylic',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 16x20 / $140).
        sizeId: '10x13',
        matId: 'none',
        sku: 'AP76672P497880',
        wholesalePrice: 56.25,
        retailPrice: 56.25,
      },
    ],
  },
  {
    id: 'art-40',
    slug: 'auntie',
    title: "Auntie",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://inventory.finerworks.com/e4473aae-0a52-4b20-b496-e8580694d7e3/F173486427937203503__F32C881A-12C6-4888-B24C-1D344EF5D681/preview/F173486427937203503__F32C881A-12C6-4888-B24C-1D344EF5D681.jpeg",
    variants: [
      {
        id: 'var-40a',
        medium: 'paper',
        sizeId: '11x14',
        matId: 'none',
        sku: 'AP76672P533643',
        // FinerWorks total_price is the only verified figure — no markup invented.
        wholesalePrice: 16,
        retailPrice: 16,
      },
      {
        id: 'var-40b',
        medium: 'paper',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 12x16 / $21).
        sizeId: '13x18',
        matId: 'none',
        sku: 'AP76672P533665',
        wholesalePrice: 31.25,
        retailPrice: 31.25,
      },
    ],
  },
  {
    id: 'art-41',
    slug: 'claudia',
    title: "Claudia",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://finerworks-inventory-files.s3.us-east-1.amazonaws.com/76672/a2e92bb7-2221-49c9-808a-0d8b4439961d/preview.jpg",
    variants: [
      {
        id: 'var-41a',
        medium: 'acrylic',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 20x16 / $140).
        sizeId: '13x10',
        matId: 'none',
        sku: 'AP76672P706247',
        wholesalePrice: 56.25,
        retailPrice: 56.25,
      },
    ],
  },
  {
    id: 'art-42',
    slug: 'african-cemetery',
    title: "African Cemetery",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://finerworks-inventory-files.s3.us-east-1.amazonaws.com/76672/e0b19712-e19e-4413-aa2f-42bde12860e4/preview.jpg",
    // Real photograph — per Brad (12/4) goes in the Photo Prints tab.
    isPhoto: true,
    curatorNote:
      "Beneath a cathedral of ancient live oaks and whispering Spanish moss, sunlight dances across sacred ground at Charles Town Landing. A testament to the Lowcountry's poignant beauty, where nature's timeless grace stands watch over profound history. This composition highlights the dramatic, arching silhouettes of native oaks against a sunlit clearing. The piece celebrates the Lowcountry's iconic scenery—a landscape defined by quiet dignity, rich heritage, and enduring natural elegance.",
    variants: [
      {
        // Re-fixed (12/6) — Brad resized this SKU in FinerWorks for better
        // print DPI. Same SKU, new size/price (was 36x24 / $377.50).
        id: 'var-42a',
        medium: 'acrylic',
        sizeId: '6x6',
        matId: 'none',
        sku: 'AP76672P706398',
        // FinerWorks total_price is the only verified figure — no markup invented.
        wholesalePrice: 27.5,
        retailPrice: 27.5,
      },
    ],
  },
  {
    id: 'art-43',
    slug: 'horse-barn-at-the-landing',
    title: "horse barn at the Landing",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://finerworks-inventory-files.s3.us-east-1.amazonaws.com/76672/c361cc00-7ae8-400c-bccb-9d28bee6de59/preview.jpg",
    // Real photograph — per Brad (12/4) goes in the Photo Prints tab.
    isPhoto: true,
    variants: [
      {
        id: 'var-43a',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 24x18 / $188.75).
        medium: 'acrylic',
        sizeId: '6x6',
        matId: 'none',
        sku: 'AP76672P706399',
        wholesalePrice: 27.5,
        retailPrice: 27.5,
      },
    ],
  },
  {
    id: 'art-44',
    slug: 'brads52',
    title: "Brads52",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://finerworks-inventory-files.s3.us-east-1.amazonaws.com/76672/72488114-6204-4e78-8a89-1670a317f872/preview.jpg",
    variants: [
      {
        id: 'var-44a',
        medium: 'acrylic',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 20x16 / $140).
        sizeId: '24x16',
        matId: 'none',
        sku: 'AP76672P706214',
        wholesalePrice: 167.5,
        retailPrice: 167.5,
      },
    ],
  },
  {
    id: 'art-45',
    slug: 'water-front-park',
    title: "Water front park",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Higher-res flat file Brad sent directly (12/4) — this is the piece
    // behind the "stretch to the size of img 2" reference screenshot — for
    // enlarging on the Rooms page, replacing the smaller FinerWorks hotlink.
    image: "https://res.cloudinary.com/dgz8wscjl/image/upload/v1795747510/967653AC-0326-4505-96F1-29C884267F69_b1zssd.jpg",
    // Real photograph — per Brad (12/4) goes in the Photo Prints tab.
    isPhoto: true,
    variants: [
      {
        id: 'var-45a',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 24x18 / $188.75).
        medium: 'acrylic',
        sizeId: '6x6',
        matId: 'none',
        sku: 'AP76672P706400',
        wholesalePrice: 27.5,
        retailPrice: 27.5,
      },
    ],
  },
  {
    id: 'art-46',
    slug: 'impasto-style',
    title: "Impasto style",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://finerworks-inventory-files.s3.us-east-1.amazonaws.com/76672/c23bcb89-c80c-4184-942b-a80c215a981a/preview.png",
    variants: [
      {
        id: 'var-46a',
        medium: 'acrylic',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 27x33 / $388.75).
        sizeId: '18x24',
        matId: 'none',
        sku: 'AP76672P706222',
        wholesalePrice: 188.75,
        retailPrice: 188.75,
      },
      {
        id: 'var-46b',
        medium: 'acrylic',
        sizeId: '20x24',
        matId: 'none',
        sku: 'AP76672P706322',
        // FinerWorks total_price is the only verified figure — no markup invented.
        wholesalePrice: 210,
        retailPrice: 210,
      },
    ],
  },
  {
    id: 'art-47',
    slug: 'dad-and-son',
    title: "Dad And Son",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://finerworks-inventory-files.s3.us-east-1.amazonaws.com/76672/715f618b-b91d-4ee7-863a-3f025f829388/preview.png",
    variants: [
      {
        id: 'var-47a',
        medium: 'acrylic',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 16x24 / $167.50).
        sizeId: '10x15',
        matId: 'none',
        sku: 'AP76672P706217',
        wholesalePrice: 65,
        retailPrice: 65,
      },
    ],
  },
  {
    id: 'art-48',
    slug: 'beachfront',
    title: "Beachfront",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://finerworks-inventory-files.s3.us-east-1.amazonaws.com/76672/295e7792-a60d-4dad-bf9d-fdf2ce2653a8/preview.png",
    variants: [
      {
        id: 'var-48a',
        medium: 'acrylic',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 20x16 / $140).
        sizeId: '16x12',
        matId: 'none',
        sku: 'AP76672P706221',
        wholesalePrice: 83.75,
        retailPrice: 83.75,
      },
    ],
  },
  {
    id: 'art-49',
    slug: 'cherry-painting',
    title: "Cherry Painting",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://finerworks-inventory-files.s3.us-east-1.amazonaws.com/76672/119589c2-cd19-4453-a2fd-dec098ad988b/preview.jpg",
    variants: [
      {
        id: 'var-49a',
        medium: 'canvas',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 9x12 / $26.25).
        sizeId: '12x16',
        matId: 'none',
        sku: 'AP76672P706248',
        wholesalePrice: 47.5,
        retailPrice: 47.5,
      },
    ],
  },
  {
    id: 'art-50',
    slug: 'drum-major',
    title: "Drum Major",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://finerworks-inventory-files.s3.us-east-1.amazonaws.com/76672/5eec1735-255b-4ece-88c9-ea4f085c6447/preview.jpg",
    variants: [
      {
        id: 'var-50a',
        medium: 'acrylic',
        sizeId: '26x32',
        matId: 'none',
        sku: 'AP76672P706264',
        // FinerWorks total_price is the only verified figure — no markup invented.
        wholesalePrice: 363.75,
        retailPrice: 363.75,
      },
    ],
  },
  {
    id: 'art-51',
    slug: 'i-like-polo',
    title: "I like polo",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://inventory.finerworks.com/e4473aae-0a52-4b20-b496-e8580694d7e3/173486427937293453__88CDE8B3-FC85-4D10-8AAD-47AB5551C473/preview/173486427937293453__88CDE8B3-FC85-4D10-8AAD-47AB5551C473.jpeg",
    variants: [
      {
        id: 'var-51a',
        medium: 'paper',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 11x14 / $121).
        sizeId: '16x20',
        matId: 'none',
        sku: 'AP76672P533663',
        wholesalePrice: 43.75,
        retailPrice: 43.75,
      },
    ],
  },
  {
    id: 'art-52',
    slug: 'creek-at-the-landing',
    title: "Creek at the Landing",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://finerworks-inventory-files.s3.us-east-1.amazonaws.com/76672/3811ca1d-f9b8-4e66-8262-bbc67a2c74ee/preview.jpg",
    // Real photograph — per Brad (12/4) goes in the Photo Prints tab.
    isPhoto: true,
    variants: [
      {
        id: 'var-52a',
        medium: 'acrylic',
        sizeId: '24x18',
        matId: 'none',
        sku: 'AP76672P706396',
        // FinerWorks total_price is the only verified figure — no markup invented.
        wholesalePrice: 188.75,
        retailPrice: 188.75,
      },
    ],
  },
  {
    id: 'art-53',
    slug: 'by-a-nose1',
    title: "By A Nose1",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://inventory.finerworks.com/e4473aae-0a52-4b20-b496-e8580694d7e3/173486427937240997__62B75EA0-901B-42E7-B24B-3B7656B96717/preview/173486427937240997__62B75EA0-901B-42E7-B24B-3B7656B96717.jpeg",
    variants: [
      {
        id: 'var-53a',
        medium: 'acrylic',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 26x44 / $500).
        sizeId: '13x22',
        matId: 'none',
        sku: 'AP76672P533664',
        wholesalePrice: 125,
        retailPrice: 125,
      },
    ],
  },
  {
    id: 'art-54',
    slug: 'radiance',
    title: "Radiance",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://inventory.finerworks.com/e4473aae-0a52-4b20-b496-e8580694d7e3/173486427937227761__2A33CED1-A96E-4267-947B-D374332D15C7/preview/173486427937227761__2A33CED1-A96E-4267-947B-D374332D15C7.jpeg",
    variants: [
      {
        id: 'var-54a',
        medium: 'paper',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 14x18 / $27).
        sizeId: '12x16',
        matId: 'none',
        sku: 'AP76672P533661',
        wholesalePrice: 26.25,
        retailPrice: 26.25,
      },
      {
        id: 'var-54b',
        medium: 'paper',
        sizeId: '11x14',
        matId: 'none',
        sku: 'AP76672P533639',
        // FinerWorks total_price is the only verified figure — no markup invented.
        wholesalePrice: 16,
        retailPrice: 16,
      },
    ],
  },
  {
    id: 'art-55',
    slug: 'kathy-posing',
    title: "Kathy (Posing)",
    // Theme not yet tagged by Brad — defaulted; please correct.
    theme: 'impasto',
    // Hotlinked from FinerWorks — no local file uploaded yet for this piece.
    image: "https://s3.amazonaws.com/imagestoprint.yakmonkey.com/e4473aae-0a52-4b20-b496-e8580694d7e3/179581205054720126__0516/preview/179581205054720126__0516.jpeg",
    variants: [
      {
        id: 'var-55a',
        medium: 'acrylic',
        sizeId: '20x20',
        matId: 'none',
        sku: 'AP76672P706318',
        // FinerWorks total_price is the only verified figure — no markup invented.
        wholesalePrice: 175,
        retailPrice: 175,
      },
    ],
  },
  // --- Below: added Nov 29 2026 — these SKUs appeared in Brad's virtual
  // inventory just now and don't have a local file or a real title yet.
  // Title shown is exactly what FinerWorks has on file (its product-type
  // name), not invented. Theme defaulted to 'impasto' pending Brad's tag.
  {
    id: 'art-58',
    slug: 'acrylic-prints-706578',
    // Matched by visually comparing this image against Brad's FinerWorks asset
    // library entry "Two dolls 2" (white head wrap, basket, yellow background).
    title: "Two Dolls 2",
    theme: 'impasto',
    // Swapped the vendor's angled "buynow" mockup for the flat image Brad
    // sent directly (12/2) after the catalog thumbnail showed up crooked.
    image: "/images/works/two-dolls-2.png",
    variants: [
      {
        id: 'var-58a',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 16x22 / $153.75).
        medium: 'acrylic',
        sizeId: '8x10',
        matId: 'none',
        sku: 'AP76672P706578',
        wholesalePrice: 35,
        retailPrice: 35,
      },
    ],
  },
  {
    id: 'art-59',
    slug: 'acrylic-prints-706579',
    // Matched by visually comparing this image against Brad's FinerWorks asset
    // library entry "Two Dolls 1" (orange head wrap, basket, grey background).
    title: "Two Dolls 1",
    theme: 'impasto',
    // Swapped the vendor's angled "buynow" mockup for the flat image Brad
    // sent directly (12/2) after the catalog thumbnail showed up crooked.
    image: "/images/works/two-dolls-1.png",
    variants: [
      {
        id: 'var-59a',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 16x26 / $181.25).
        medium: 'acrylic',
        sizeId: '9x12',
        matId: 'none',
        sku: 'AP76672P706579',
        wholesalePrice: 46.25,
        retailPrice: 46.25,
      },
    ],
  },
  {
    id: 'art-60',
    slug: 'acrylic-prints-706580',
    // Visually matches the existing "Red Sea Dance" entry (art-1) exactly —
    // same dancer, pose, and palette. Brad: this looks like a duplicate of
    // art-1 that now has a real FinerWorks SKU/price attached to it — flagging
    // rather than merging them since that'd change what shows on the shop page.
    title: "Red Sea Dance",
    theme: 'impasto',
    // Swapped the vendor's angled "buynow" mockup for the flat image Brad
    // sent directly (12/2) after the catalog thumbnail showed up crooked.
    image: "/images/works/red-sea-dance.png",
    variants: [
      {
        id: 'var-60a',
        medium: 'acrylic',
        sizeId: '16x20',
        matId: 'none',
        sku: 'AP76672P706580',
        wholesalePrice: 140,
        retailPrice: 140,
      },
    ],
  },
  {
    id: 'art-61',
    slug: 'old-church',
    // Confirmed via Brad's FinerWorks asset library — Display Title "Old church".
    title: "Old Church",
    theme: 'impasto',
    // Swapped the vendor's angled "buynow" mockup for the flat image Brad
    // sent directly (12/2) after the catalog thumbnail showed up crooked.
    image: "/images/works/old-church.png",
    variants: [
      {
        id: 'var-61a',
        medium: 'acrylic',
        sizeId: '16x20',
        matId: 'none',
        sku: 'AP76672P706581',
        wholesalePrice: 140,
        retailPrice: 140,
      },
    ],
  },
  {
    id: 'art-62',
    slug: 'pineapple',
    // Confirmed via Brad's FinerWorks asset library — Display Title "pineapple".
    title: "Pineapple",
    theme: 'impasto',
    // Swapped the vendor's angled "buynow" mockup for the flat image Brad
    // sent directly (12/2) after the catalog thumbnail showed up crooked.
    image: "/images/works/pineapple-fountain.jpg",
    // Real photograph (Waterfront Park pineapple fountain), not a painting —
    // per Brad (12/4) goes in the Photo Prints tab.
    isPhoto: true,
    // Bright sky/fountain corner — black ink reads better than white.
    signatureInk: 'black',
    variants: [
      {
        id: 'var-62a',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 32x24 / $335).
        medium: 'acrylic',
        sizeId: '6x6',
        matId: 'none',
        sku: 'AP76672P706582',
        wholesalePrice: 27.5,
        retailPrice: 27.5,
      },
    ],
  },
  {
    id: 'art-63',
    slug: 'row-boat-in-the-harbor',
    // Confirmed via Brad's FinerWorks asset library — Display Title
    // "row boat in the harbor". Same painting as the old art-64 entry
    // (706587, a different print size/medium) — merged into one artwork
    // with two variants instead of two separate catalog listings.
    title: "Row Boat in the Harbor",
    theme: 'impasto',
    // Swapped the vendor's angled "buynow" mockup for the flat image Brad
    // sent directly (12/2, via Cloudinary) after the catalog thumbnail
    // showed up crooked.
    image: "https://res.cloudinary.com/dgz8wscjl/image/upload/v1796269417/IMG_0483_ephwc7.png",
    // Not a photo — Brad confirmed (12/4) this is a painted/impressionist
    // piece, not a real-world photograph. Stays out of Photo Prints.
    variants: [
      {
        id: 'var-63a',
        // Re-fixed (12/6) — Brad resized this SKU in FinerWorks for better
        // print DPI. Same SKU, new size/price (was 20x22 / $261).
        medium: 'paper',
        sizeId: '8x10',
        matId: 'none',
        sku: 'AP76672P706583',
        wholesalePrice: 10,
        retailPrice: 10,
      },
      // var-63b (acrylic, 30x32, SKU AP76672P706587, $420) pulled from sale
      // (12/4) — source photo is only 1459x1722, which works out to ~50 DPI
      // at 30x32. Too low to print well. The SKU still exists in FinerWorks;
      // don't re-add this variant until Brad gets a sharper master attached
      // to it (or a smaller-size SKU cut instead). The 20x22 size above is
      // weaker too (~75-80 DPI) but not low enough to pull outright.
    ],
  },
  {
    id: 'art-65',
    slug: 'da-french-quadda',
    // Correction: Brad's own FinerWorks asset library gives this exact image
    // (same street, same storefront signage — SERHANT, Charleston Design
    // Collective, PermCap) the Display Title "da french quadda"
    // (GUID 80429AED-68BC-4B77-8405-465BD54BAB03), not "Charleston
    // Cobblestone Alley" as previously guessed here. Left the separate,
    // not-yet-orderable "Charleston Cobblestone Alley" entry (art-5) alone
    // since that match was never confirmed.
    title: "Da French Quadda",
    theme: 'impasto',
    // Swapped the vendor's angled "buynow" mockup for the flat image Brad
    // sent directly (12/2, via Cloudinary) after the catalog thumbnail
    // showed up crooked.
    image: "https://res.cloudinary.com/dgz8wscjl/image/upload/v1796002792/artworks/charleston-cobblestone-alley.jpg",
    // Real photograph (Charleston street scene), not a painting — per Brad
    // (12/4) goes in the Photo Prints tab.
    isPhoto: true,
    // Re-fixed (12/4) — Brad swapped SKU AP76672P706588's master for the
    // sharper 20x16 print-ready file and resized the product in FinerWorks'
    // Print Online Setup Tool to 19x15 (closest offered size), confirmed at
    // 157 DPI there (was 45 DPI / ~62 DPI at the old 32x24). Same SKU,
    // new size and price.
    variants: [
      {
        id: 'var-65a',
        medium: 'acrylic',
        sizeId: '19x15',
        matId: 'none',
        sku: 'AP76672P706588',
        wholesalePrice: 123.75,
        retailPrice: 123.75,
      },
    ],
  },
  {
    id: 'art-66',
    slug: 'chillin-on-da-back-porch',
    // Confirmed via Brad's FinerWorks asset library — Display Title
    // "Chillin on da back porch" (GUID 3e061b24-3715-4dc9-a51a-82b11ae2cfbe),
    // which matches this SKU's thumbnail from the virtual-inventory grid
    // (two figures, B&W).
    title: "Chillin on da Back Porch",
    theme: 'impasto',
    image: "https://finerworks-inventory-files.s3.us-east-1.amazonaws.com/76672/3e061b24-3715-4dc9-a51a-82b11ae2cfbe/preview.jpg",
    variants: [
      {
        id: 'var-66a',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 20x27 / $189).
        medium: 'acrylic',
        sizeId: '12x16',
        matId: 'none',
        sku: 'AP76672P706613',
        wholesalePrice: 67,
        retailPrice: 67,
      },
    ],
  },
  {
    id: 'art-67',
    slug: 'in-da-field',
    // Brad's FinerWorks asset library has this Display Title "in da field"
    // (GUID b4540484-0c1d-4e2a-a0eb-b6a7a224a830). Tentatively matched to
    // SKU AP76672P706608 by head wrap + warm skin tones — Brad: please
    // confirm this is the right SKU, since the asset panel only showed a
    // close head crop against the grid's full-figure thumbnail.
    title: "In Da Field",
    theme: 'impasto',
    image: "https://finerworks-inventory-files.s3.us-east-1.amazonaws.com/76672/b4540484-0c1d-4e2a-a0eb-b6a7a224a830/preview.jpg",
    variants: [
      {
        id: 'var-67a',
        medium: 'paper',
        sizeId: '16x20',
        matId: 'none',
        sku: 'AP76672P706608',
        wholesalePrice: 47.5,
        retailPrice: 47.5,
      },
    ],
  },
  // Original paintings/drawings — slideshow only, no print SKUs yet.
  // Brad: tell me if these titles are matched to the wrong photo and I'll swap them.
  {
    id: 'art-69',
    slug: 'da-zulu',
    // Brad: the two-women-with-baskets piece is "Two Dolls", not this one — titles were swapped.
    title: 'Two Dolls',
    theme: 'impasto',
    image: '/images/works/da-zulu.jpg',
    variants: [],
    notYetOrderable: true,
  },
  {
    id: 'art-70',
    slug: 'two-dolls',
    // Brad: historical piece referencing Hannibal's, a Black-owned business in
    // downtown Charleston — inspired by a plate of shrimp and grits. Depicts a
    // mask of a Zulu warrior. (This is the abstract face piece — titles were
    // swapped with the two-women-with-baskets piece above.)
    title: 'Da Zulu',
    theme: 'chiaroscuro',
    image: '/images/works/two-dolls.jpg',
    variants: [],
    notYetOrderable: true,
  },
  {
    id: 'art-71',
    slug: 'italian-street',
    title: 'Italian Street',
    theme: 'impasto',
    image: '/images/works/italian-street.jpg',
    variants: [],
    notYetOrderable: true,
  },
  {
    id: 'art-72',
    slug: 'roma',
    title: 'Roma',
    theme: 'chiaroscuro',
    image: '/images/works/roma.jpg',
    variants: [],
    notYetOrderable: true,
  },
  {
    id: 'art-73',
    slug: 'the-model',
    title: 'The Model',
    theme: 'monochrome',
    image: '/images/works/the-model.jpg',
    variants: [],
    notYetOrderable: true,
  },
  // Second batch of 5 — no titles given yet, these are placeholder working
  // titles from what's in the photo. Brad: swap in the real names.
  {
    id: 'art-74',
    slug: 'the-embrace',
    title: 'The Embrace',
    theme: 'chiaroscuro',
    image: '/images/works/the-embrace.jpg',
    variants: [],
    notYetOrderable: true,
  },
  {
    id: 'art-75',
    slug: 'when-shadows-cry',
    title: 'When Shadows Cry',
    theme: 'monochrome',
    image: '/images/works/when-shadows-cry.jpg',
    // Confirmed charcoal & conte on paper, 11x14 — matches the Behind the
    // Easel process clip of this piece and Brad's print mockup.
    originalMedium: 'charcoal',
    variants: [],
    notYetOrderable: true,
  },
  {
    id: 'art-76',
    slug: 'the-likeness',
    // Brad: portrait of his granddaughter Izzy. Untitled — leave the title blank.
    title: '',
    theme: 'monochrome',
    image: '/images/works/the-likeness.jpg',
    variants: [],
    notYetOrderable: true,
  },
  {
    id: 'art-77',
    slug: 'church-folks',
    title: 'Church Folks',
    theme: 'impasto',
    image: '/images/works/church-folks.jpg',
    variants: [],
    notYetOrderable: true,
  },
  {
    id: 'art-78',
    slug: 'the-profile',
    title: 'The Profile',
    theme: 'impasto',
    image: '/images/works/the-profile.jpg',
    variants: [],
    notYetOrderable: true,
  },
  {
    id: 'art-68',
    slug: 'this-cup',
    // Confirmed via Brad's FinerWorks asset library — Display Title
    // "This Cup" (GUID 3db060cc-059e-4f1e-8582-ea3b2ff58724), visually
    // confirmed pixel-identical to SKU 706610's thumbnail in the virtual
    // inventory grid (bearded, anguished face looking upward, same "ADE"
    // signature). This is a different piece from "the crossing" — not the
    // same artwork in a different size, despite both being B&W reflective
    // portraits.
    title: "This Cup",
    theme: 'impasto',
    image: "https://finerworks-inventory-files.s3.us-east-1.amazonaws.com/76672/3db060cc-059e-4f1e-8582-ea3b2ff58724/preview.jpg",
    variants: [
      {
        id: 'var-68a',
        // Re-fixed (12/6) — same SKU, FinerWorks resized/re-priced (was 18x24 / $66).
        medium: 'paper',
        sizeId: '16x20',
        matId: 'none',
        sku: 'AP76672P706610',
        wholesalePrice: 49,
        retailPrice: 49,
      },
    ],
  },
  // 19 new raw photos Brad checked/selected in Cloudinary on 12/1 — not yet
  // titled or sorted by medium. Bucketed into 'acrylic' as a holding spot per
  // Brad ("acrylic task is click acrylic and everything shows, fix later") —
  // re-sort these into their real mediums and give them real titles once
  // he's identified them. No text shown on the Media page anyway (Brad: "no
  // names, no text, just add the images").
  {
    id: 'art-79',
    slug: 'img-1055',
    title: '',
    theme: 'impasto',
    image: 'https://res.cloudinary.com/dgz8wscjl/image/upload/v1796182521/IMG_1055_xlnu2p.jpg',
    originalMedium: 'acrylic',
    variants: [],
    notYetOrderable: true,
  },
  {
    id: 'art-80',
    slug: 'img-1054',
    title: '',
    theme: 'impasto',
    image: 'https://res.cloudinary.com/dgz8wscjl/image/upload/v1796182499/IMG_1054_xamq3s.jpg',
    originalMedium: 'acrylic',
    variants: [],
    notYetOrderable: true,
  },
  {
    id: 'art-81',
    slug: 'img-1051',
    title: '',
    theme: 'impasto',
    image: 'https://res.cloudinary.com/dgz8wscjl/image/upload/v1796182478/IMG_1051_t20sts.jpg',
    originalMedium: 'acrylic',
    variants: [],
    notYetOrderable: true,
  },
  {
    id: 'art-82',
    slug: 'img-1050',
    title: '',
    theme: 'impasto',
    image: 'https://res.cloudinary.com/dgz8wscjl/image/upload/v1796182462/IMG_1050_zgguth.jpg',
    originalMedium: 'acrylic',
    variants: [],
    notYetOrderable: true,
  },
  {
    id: 'art-84',
    slug: 'img-1046',
    title: '',
    theme: 'impasto',
    image: 'https://res.cloudinary.com/dgz8wscjl/image/upload/v1796182380/IMG_1046_c6zab1.jpg',
    originalMedium: 'acrylic',
    variants: [],
    notYetOrderable: true,
  },
  {
    id: 'art-85',
    slug: 'img-1043',
    title: '',
    theme: 'impasto',
    image: 'https://res.cloudinary.com/dgz8wscjl/image/upload/v1796182361/IMG_1043_upz2qq.jpg',
    originalMedium: 'acrylic',
    variants: [],
    notYetOrderable: true,
  },
  {
    id: 'art-86',
    slug: 'img-1042',
    title: '',
    theme: 'impasto',
    image: 'https://res.cloudinary.com/dgz8wscjl/image/upload/v1796182341/IMG_1042_ts6tc7.jpg',
    originalMedium: 'acrylic',
    variants: [],
    notYetOrderable: true,
  },
  {
    id: 'art-87',
    slug: 'img-1041',
    title: '',
    theme: 'impasto',
    image: 'https://res.cloudinary.com/dgz8wscjl/image/upload/v1796182286/IMG_1041_Copy_tj9ocv.jpg',
    originalMedium: 'acrylic',
    variants: [],
    notYetOrderable: true,
  },
  {
    id: 'art-88',
    slug: 'img-1039',
    title: '',
    theme: 'impasto',
    image: 'https://res.cloudinary.com/dgz8wscjl/image/upload/v1796182265/IMG_1039_yrpllw.jpg',
    originalMedium: 'acrylic',
    variants: [],
    notYetOrderable: true,
  },
  {
    id: 'art-89',
    slug: 'img-1038',
    title: '',
    theme: 'impasto',
    image: 'https://res.cloudinary.com/dgz8wscjl/image/upload/v1796182247/IMG_1038_qayofp.jpg',
    originalMedium: 'acrylic',
    variants: [],
    notYetOrderable: true,
  },
  {
    id: 'art-90',
    slug: 'img-1037',
    title: '',
    theme: 'impasto',
    image: 'https://res.cloudinary.com/dgz8wscjl/image/upload/v1796182230/IMG_1037_ybsnth.jpg',
    originalMedium: 'acrylic',
    variants: [],
    notYetOrderable: true,
  },
  {
    id: 'art-91',
    slug: 'img-1036',
    title: '',
    theme: 'impasto',
    image: 'https://res.cloudinary.com/dgz8wscjl/image/upload/v1796182209/IMG_1036_qnnlcx.jpg',
    originalMedium: 'acrylic',
    variants: [],
    notYetOrderable: true,
  },
  {
    id: 'art-92',
    slug: 'img-1034',
    title: '',
    theme: 'impasto',
    image: 'https://res.cloudinary.com/dgz8wscjl/image/upload/v1796182189/IMG_1034_f9ixnc.jpg',
    originalMedium: 'acrylic',
    variants: [],
    notYetOrderable: true,
  },
  {
    id: 'art-93',
    slug: 'img-1032',
    title: '',
    theme: 'impasto',
    image: 'https://res.cloudinary.com/dgz8wscjl/image/upload/v1796182156/IMG_1032_hd8wb1.jpg',
    originalMedium: 'acrylic',
    variants: [],
    notYetOrderable: true,
  },
  {
    id: 'art-94',
    slug: 'img-1031',
    title: '',
    theme: 'impasto',
    image: 'https://res.cloudinary.com/dgz8wscjl/image/upload/v1796182133/IMG_1031_vjwt3g.jpg',
    originalMedium: 'acrylic',
    variants: [],
    notYetOrderable: true,
  },
  {
    id: 'art-95',
    slug: 'img-1024',
    title: '',
    theme: 'impasto',
    image: 'https://res.cloudinary.com/dgz8wscjl/image/upload/v1796182112/IMG_1024_vwiisb.jpg',
    originalMedium: 'acrylic',
    variants: [],
    notYetOrderable: true,
  },
  {
    id: 'art-96',
    slug: 'img-1022',
    title: '',
    theme: 'impasto',
    image: 'https://res.cloudinary.com/dgz8wscjl/image/upload/v1796182079/IMG_1022_bzwsx4.jpg',
    originalMedium: 'acrylic',
    variants: [],
    notYetOrderable: true,
  },
  {
    id: 'art-97',
    slug: 'img-1021',
    title: '',
    theme: 'impasto',
    image: 'https://res.cloudinary.com/dgz8wscjl/image/upload/v1796182031/IMG_1021_vp6sz0.jpg',
    originalMedium: 'acrylic',
    variants: [],
    notYetOrderable: true,
  },
  {
    // New (12/6) — added straight from the live FinerWorks Virtual Inventory.
    // Distinct from 'Dune Path View 1' (art-11): same location/fence style,
    // different composition (no boardwalk steps) — not a duplicate.
    id: 'art-98',
    slug: 'dune-boardwalk',
    title: 'Dune Boardwalk',
    theme: 'coastal',
    image: '/images/works/dune-boardwalk.jpg',
    isPhoto: true,
    // Bright white sand in the corner — black ink reads better than white.
    signatureInk: 'black',
    variants: [
      {
        id: 'var-98a',
        medium: 'metal',
        sizeId: '12x12',
        matId: 'none',
        sku: 'AP76672P711821',
        wholesalePrice: 30,
        retailPrice: 30,
      },
      {
        id: 'var-98b',
        medium: 'acrylic',
        sizeId: '24x24',
        matId: 'none',
        sku: 'AP76672P711820',
        wholesalePrice: 251.25,
        retailPrice: 251.25,
      },
      {
        id: 'var-98c',
        medium: 'canvas',
        sizeId: '24x24',
        matId: 'none',
        sku: 'AP76672P711818',
        wholesalePrice: 143.75,
        retailPrice: 143.75,
      },
      {
        id: 'var-98d',
        medium: 'paper',
        sizeId: '20x16',
        matId: 'none',
        sku: 'AP76672P711817',
        wholesalePrice: 61.25,
        retailPrice: 61.25,
      },
      // New (12/6) — same photo, new size added live in FinerWorks.
      {
        id: 'var-98e',
        medium: 'acrylic',
        sizeId: '36x36',
        matId: 'none',
        sku: 'AP76672P711934',
        wholesalePrice: 566.25,
        retailPrice: 566.25,
      },
    ],
  },
  {
    // New (12/6) — added straight from the live FinerWorks Virtual Inventory.
    // Theme not yet tagged by Brad — defaulted; please correct.
    id: 'art-99',
    slug: 'autumn-canopy',
    title: 'Autumn Canopy',
    theme: 'impasto',
    image: '/images/works/autumn-canopy.jpg',
    isPhoto: true,
    variants: [
      {
        id: 'var-99a',
        medium: 'canvas',
        sizeId: '16x12',
        matId: 'none',
        sku: 'AP76672P711816',
        wholesalePrice: 47.5,
        retailPrice: 47.5,
      },
      {
        id: 'var-99b',
        medium: 'paper',
        sizeId: '20x16',
        matId: 'none',
        sku: 'AP76672P711814',
        wholesalePrice: 47.5,
        retailPrice: 47.5,
      },
      {
        id: 'var-99c',
        medium: 'paper',
        sizeId: '24x18',
        matId: 'none',
        sku: 'AP76672P711813',
        wholesalePrice: 63.75,
        retailPrice: 63.75,
      },
      {
        id: 'var-99d',
        medium: 'canvas',
        sizeId: '32x24',
        matId: 'none',
        sku: 'AP76672P711812',
        wholesalePrice: 191.25,
        retailPrice: 191.25,
      },
      // New (12/6) — same photo, new size added live in FinerWorks.
      {
        id: 'var-99e',
        medium: 'metal',
        sizeId: '32x24',
        matId: 'none',
        sku: 'AP76672P711935',
        wholesalePrice: 297.5,
        retailPrice: 297.5,
      },
    ],
  },
  {
    id: 'art-100',
    slug: 'garden-walk',
    title: 'Garden Walk',
    // Real photo (live oak allee, dappled brick path) swapped in (12/6) —
    // was a low-res placeholder crop; theme corrected off the original
    // "impasto" default now that the actual photo is visible.
    theme: 'chiaroscuro',
    image: '/images/works/garden-walk.jpg',
    isPhoto: true,
    // Bright sunlit brick path in the corner — black ink reads better.
    signatureInk: 'black',
    variants: [
      {
        id: 'var-100a',
        medium: 'acrylic',
        sizeId: '16x12',
        matId: 'none',
        sku: 'AP76672P711811',
        wholesalePrice: 67,
        retailPrice: 67,
      },
      {
        id: 'var-100b',
        medium: 'canvas',
        sizeId: '32x24',
        matId: 'none',
        sku: 'AP76672P711807',
        wholesalePrice: 153,
        retailPrice: 153,
      },
    ],
  },
];
