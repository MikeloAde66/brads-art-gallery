import type { Metadata } from 'next';
import Image from 'next/image';
import SocialRow from '@/components/SocialRow';
import LiveClock from '@/components/LiveClock';

export const metadata: Metadata = {
  title: "Gallery Listing — Brad's Art Gallery",
};

type SectionMedia =
  | { kind: 'image'; src: string; alt: string }
  | { kind: 'video'; src: string; poster: string; alt: string };

// Temporary placeholder media — mostly from Spoleto Festival in Charleston
// (one of the city's largest annual events) — standing in until real
// entries/contests/exhibitions content is wired up. Swap each `media` out
// whenever real content is ready.
const SECTIONS: {
  title: string;
  description: string;
  media?: SectionMedia;
  link?: { href: string; label: string };
}[] = [
  {
    title: 'Entries',
    description: 'Submit your work for review and inclusion.',
    media: { kind: 'image', src: '/images/gallery-listing/heron-marsh-tent.jpg', alt: 'Heron and marsh-sunset paintings at a Spoleto Festival artist booth' },
  },
  {
    title: 'Contests',
    description: 'Open and upcoming art competitions.',
    media: { kind: 'image', src: '/images/gallery-listing/pet-portraits-booth.jpg', alt: 'Colorful pet-portrait paintings at a Spoleto Festival booth' },
    // Swapped out the allevents.in link per Brad — it was mostly bars/
    // restaurants, not art. Gallery by SEWE (Southeastern Wildlife
    // Exposition) is Charleston's actual art-event tie-in.
    link: { href: 'https://www.sewe.com', label: 'See Gallery by SEWE in Charleston' },
  },
  {
    title: 'Workshops',
    description: 'Live and recorded sessions from working artists.',
    media: { kind: 'image', src: '/images/gallery-listing/festival-booth-jazz.jpg', alt: "Brad's framed paintings on display at Spoleto Festival" },
  },
  {
    title: 'Exhibitions',
    description: 'Gallery shows and where to see work in person.',
    media: {
      kind: 'video',
      src: '/videos/spoleto-festival.mp4',
      poster: '/images/gallery-listing/spoleto-poster.jpg',
      alt: 'Spoleto Festival artist row in Charleston — full video, with sound',
    },
  },
  {
    title: 'Global Connect',
    description: 'Find and connect with artists worldwide.',
    media: { kind: 'image', src: '/images/gallery-listing/mary-hoffman-tent.jpg', alt: 'Fellow artist Mary Hoffman\'s booth at Spoleto Festival' },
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
                // Full-length real event footage, sound on — not an autoplay
                // background loop, so it needs visible controls for the
                // person to press play (and hear it).
                <video
                  className="aspect-[4/3] w-full bg-neutral-900 object-cover"
                  src={section.media.src}
                  poster={section.media.poster}
                  controls
                  playsInline
                  aria-label={section.media.alt}
                />
              )}
              <div className="p-6">
                <h2 className="font-serif text-xl text-neutral-100">{section.title}</h2>
                <p className="mt-2 text-sm text-neutral-500">{section.description}</p>
                {section.link && (
                  <a
                    href={section.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block text-sm text-amber-500 underline underline-offset-4 hover:text-amber-400"
                  >
                    {section.link.label}
                  </a>
                )}
                <p className="mt-6 text-xs uppercase tracking-[0.15em] text-neutral-600">Coming Soon</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <SocialRow />
        <div className="mt-4 flex justify-center">
          <LiveClock />
        </div>
      </section>
    </main>
  );
}
