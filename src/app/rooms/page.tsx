import type { Metadata } from 'next';
import RoomVisualizer from '@/components/RoomVisualizer';

export const metadata: Metadata = {
  title: "Rooms — Brad's Art Gallery",
};

export default function RoomsPage() {
  return (
    <main className="flex-1">
      <section className="mx-auto max-w-6xl px-6 pb-8 pt-24 sm:pt-32">
        <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">See It On Your Wall</p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-neutral-50 sm:text-5xl">Rooms</h1>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">
          Browse real room settings by type — living room, dining room, family room, gallery
          wall, bedroom, office, kitchen — to get a feel for scale and placement before you buy.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <RoomVisualizer />
      </section>
    </main>
  );
}
