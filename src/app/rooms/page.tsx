import type { Metadata } from 'next';
import { ARTWORKS } from '@/data/artworks';
import { ROOM_ARTWORK_CLOUDINARY_IDS, type RoomArtworkOption } from '@/data/rooms';
import RoomVisualizer from '@/components/RoomVisualizer';

export const metadata: Metadata = {
  title: "Rooms — Brad's Art Gallery",
};

interface RoomsPageProps {
  // Lets a product page's small "Rooms" widget link straight to that piece
  // already selected, e.g. /rooms?artwork=basket-weaver.
  searchParams: Promise<{ artwork?: string }>;
}

export default async function RoomsPage({ searchParams }: RoomsPageProps) {
  const { artwork: initialArtworkSlug } = await searchParams;

  const artworkOptions: RoomArtworkOption[] = ARTWORKS.filter(
    (a) => ROOM_ARTWORK_CLOUDINARY_IDS[a.slug]
  ).map((a) => ({
    slug: a.slug,
    title: a.title,
    cloudinaryPublicId: ROOM_ARTWORK_CLOUDINARY_IDS[a.slug],
  }));

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-6xl px-6 pb-8 pt-24 sm:pt-32">
        <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">See It On Your Wall</p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-neutral-50 sm:text-5xl">Rooms</h1>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">
          Pick a room and a piece to get a feel for scale and placement before you buy —
          useful whether you&apos;re decorating your own home, staging a listing, or designing
          a client&apos;s space.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <RoomVisualizer artworkOptions={artworkOptions} initialArtworkSlug={initialArtworkSlug} />
      </section>
    </main>
  );
}
