// One-of-a-kind original paintings — a different product line from the
// print catalog in artworks.ts. These are sold individually (not in grid
// cards), priced for collectors/investors, and each listing is removed from
// sale once it's gone.
//
// IMPORTANT — no database backs this yet: `sold` is a plain data flag. After
// a purchase, the webhook (api/webhook/route.ts) logs the sale but cannot
// flip this flag itself (static data, read-only at runtime on Vercel). Brad
// needs to manually set `sold: true` here and redeploy once a piece sells,
// or this needs real persistence (Supabase row, KV, etc.) added later.
export interface OriginalWork {
  id: string;
  slug: string;
  title: string;
  image: string;
  /** Unset until Brad gives the medium for a piece — no value invented. */
  medium?: string;
  /** Unset until Brad gives the dimensions for a piece — no value invented. */
  dimensions?: string;
  /** Optional story/description copy shown under the title on the Originals page. */
  description?: string;
  /** Optional short provenance line (prior sale, exhibition, etc.), shown below the description. */
  note?: string;
  /**
   * All-in price in cents — the only price Stripe ever sees comes from here,
   * never the client. `null` means pricing hasn't been set yet: the piece
   * shows as "price available upon request" and purchase is disabled until
   * a real number goes here.
   */
  priceCents: number | null;
  sold: boolean;
}

export const ORIGINAL_WORKS: OriginalWork[] = [
  {
    id: 'orig-1',
    slug: 'red-sea-dance-original',
    title: 'Red Sea Dance',
    image: '/images/works/red-sea-dance.jpg',
    medium: 'Oil on canvas, original',
    dimensions: '16" x 20"',
    description:
      'A scripture-inspired piece, referencing the Hebrews’ crossing of the Red Sea in the ' +
      'book of Exodus. The woman at the center is Moses’ wife, breaking into a holy dance of ' +
      'celebration — free, after 400 years of oppression. The figures behind her move with her, ' +
      'caught up in that same release.',
    priceCents: null,
    sold: false,
  },
  {
    id: 'orig-2',
    slug: 'two-dolls-original',
    title: 'Two Dolls Original Painting',
    image: '/images/works/two-dolls-original.jpg',
    description:
      'Born from an old Lowcountry island fable—an oral tale without written proof, carried ' +
      'forward through storytelling rather than history books—this piece explores the quiet, ' +
      'mysterious power of Two Dolls. In the folklore of the Sea Islands, these figures were ' +
      'never instruments of voodoo, nor symbols of chains and brutality. Instead, the legend ' +
      'speaks of deep Gullah root medicine and spiritual influence—a force capable of turning ' +
      'hearts, commanding respect, and shifting the fate of an entire community. According to ' +
      'the fable, that unseen power reshaped life on the island, sparing the people from the ' +
      'whip and shackle, and moving former masters to willingly deed hundreds—even ' +
      'thousands—of acres of coastal land out of loyalty, reverence, and love. That legacy of ' +
      'stewardship and unbroken heritage lives on in the spirit of the Gullah Nation today, led ' +
      'by Queen Quet. Rendered in heavy, sculptural impasto against a deep, atmospheric twilight ' +
      'ground, the two figures stand side by side in crisp white aprons, vivid crimson and ochre ' +
      'skirts, and traditional headwraps, cradling woven baskets heavy with harvest. Two Dolls is ' +
      'a tribute to ancestral memory, spiritual authority, and the enduring folklore that defines ' +
      'the Lowcountry soul.',
    priceCents: null,
    sold: false,
  },
];

export function getOriginalWork(id: string): OriginalWork | undefined {
  return ORIGINAL_WORKS.find((w) => w.id === id);
}

export function formatUsd(cents: number): string {
  return (cents / 100).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  });
}
