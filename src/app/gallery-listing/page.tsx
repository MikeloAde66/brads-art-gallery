import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: "Gallery Listing — Brad's Art Gallery",
};

type SectionMedia =
  | { kind: 'image'; src: string; alt: string }
  | { kind: 'video'; src: string; poster: string; alt: string };

// Temporary placeholder media from Brad's own show photos/video, standing in
// until live entries/contests/exhibitions are wired up for real. Swap each
// `media` out (or add one for Entries, which doesn't have one yet) whenever
// real content is ready.
const SECTIONS: { title: string; description: string; media?: SectionMedia }[] = [
  {
    title: 'Entries',
    description: 'Submit your work for review and inclusion.',
    // No placeholder photo for this one yet — Brad hasn't sent one.
  },
  {
    title: 'Contests',
    description: 'Open and upcoming art competitions.',
    media: { kind: 'image', src: '/images/gallery-listing/city-market.jpg', alt: 'Charleston City Market arcade' },
  },
  {
    title: 'Workshops',
    description: 'Live and recorded sessions from working artists.',
    media: {
      kind: 'video',
      src: '/videos/gallery-listing-workshops.mp4',
      poster: '/images/gallery-listing/workshops-poster.jpg',
      alt: 'Walking through artist booths at an outdoor art show',
    },
  },
  {
    title: 'Exhibitions',
    description: 'Gallery shows and where to see work in person.',
    media: { kind: 'image', src: '/images/gallery-listing/festival-booth-jazz.jpg', alt: "Brad's framed paintings on display at an outdoor art show" },
  },
  {
    title: 'Global Connect',
    description: 'Find and connect with artists worldwide.',
    media: { kind: 'image', src: '/images/gallery-listing/mary-hoffman-tent.jpg', alt: 'Fellow artist Mary Hoffman\'s booth at an outdoor art show' },
  },
];

export default function GalleryListingPage() {
  return (
    <main className="flex-1">
      <section className="mx-auto max-w-6xl px-6 pb-8 pt-24 sm:pt-32">
        <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">For Artists</p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-neutral-50 sm:text-5xl">Gallery Listing</h1>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">
          A place to search for entries, contests, workshops, exhibitions, and connect with artists globally.
          This page is a placeholder — content is coming soon.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SECTIONS.map((section) => (
            <div key={section.title} className="overflow-hidden border border-neutral-800">
              {section.media?.kind === 'image' && (
                <div className="relative aspect-[4/3] w-full bg-neutral-900">
                  <Image
                    src={section.media.src}
                    alt={section.media.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
              {section.media?.kind === 'video' && (
                <video
                  className="aspect-[4/3] w-full bg-neutral-900 object-cover"
                  src={section.media.src}
                  poster={section.media.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label={section.media.alt}
                />
              )}
              <div className="p-6">
                <h2 className="font-serif text-xl text-neutral-100">{section.title}</h2>
                <p className="mt-2 text-sm text-neutral-500">{section.description}</p>
                <p className="mt-6 text-xs uppercase tracking-[0.15em] text-neutral-600">Coming Soon</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
