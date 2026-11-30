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
  medium: string;
  dimensions: string;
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
      'Inspired by a woman dancing on the shore of the Red Sea, this piece captures a single, ' +
      'charged moment of movement — arms raised, a surrounding crowd caught mid-motion in loose, ' +
      'expressive color. Painted in 2024, it reflects Brad’s idea of creating a "Red Sea moment" ' +
      'in the present day.',
    note: 'A previous piece from this body of work sold privately for more than $5,000 last Christmas.',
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
