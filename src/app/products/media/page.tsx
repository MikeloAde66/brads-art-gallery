import type { Metadata } from 'next';
import Image from 'next/image';
import { ARTWORKS, type OriginalMedium } from '@/data/artworks';
import GalleryGrid from '@/components/GalleryGrid';
import OriginalWorksSlideshow from '@/components/OriginalWorksSlideshow';

export const metadata: Metadata = {
  title: "Media — Brad's Art Gallery",
};

const MEDIUM_SECTIONS: Array<{ id: OriginalMedium; label: string }> = [
  { id: 'charcoal', label: 'Charcoal' },
  { id: 'acrylic', label: 'Acrylic' },
  { id: 'liquid-lead', label: 'Liquid Lead' },
  { id: 'oil', label: 'Oil' },
];

// Originals Brad has sent photos of — slideshow only, add the slug here once
// it's in ARTWORKS. All 10 are in now.
const ORIGINAL_WORKS_SLUGS = [
  'da-zulu',
  'two-dolls',
  'italian-street',
  'roma',
  'the-model',
  'the-embrace',
  'when-shadows-cry',
  'the-likeness',
  'church-folks',
  'the-profile',
];

// Process-video clips (Cloudinary) — raw footage of Brad working.
// artworkSlug links a clip to the finished piece in ARTWORKS, once confirmed —
// leave it unset for clips not yet identified.
const PROCESS_VIDEOS: Array<{ src: string; poster: string; alt: string; artworkSlug?: string }> = [
  {
    src: 'https://res.cloudinary.com/dgz8wscjl/video/upload/v1795725092/brads41_clip1_3min_fsntsq.mp4',
    poster:
      'https://res.cloudinary.com/dgz8wscjl/video/upload/c_fill,g_auto,w_800,h_1000,so_auto,f_jpg,q_auto/v1795725092/brads41_clip1_3min_fsntsq.jpg',
    alt: 'Brad at work on a piece',
    artworkSlug: 'when-shadows-cry',
  },
  {
    src: 'https://res.cloudinary.com/dgz8wscjl/video/upload/v1795724850/clip1_3min_xvtj1c.mp4',
    poster:
      'https://res.cloudinary.com/dgz8wscjl/video/upload/c_fill,g_auto,w_800,h_1000,so_auto,f_jpg,q_auto/v1795724850/clip1_3min_xvtj1c.jpg',
    alt: 'Brad at work on a piece',
    artworkSlug: 'basket-weaver',
  },
  {
    src: 'https://res.cloudinary.com/dgz8wscjl/video/upload/v1795714535/compressed_ykysqw.mp4',
    poster:
      'https://res.cloudinary.com/dgz8wscjl/video/upload/c_fill,g_auto,w_800,h_1000,so_auto,f_jpg,q_auto/v1795714535/compressed_ykysqw.jpg',
    alt: 'Brad at work on a piece',
  },
];

export default function MediaPage() {
  const originalWorks = ORIGINAL_WORKS_SLUGS.map((slug) => ARTWORKS.find((a) => a.slug === slug)).filter(
    (a): a is NonNullable<typeof a> => Boolean(a)
  );

  return (
    <main className="relative flex-1">
      <section className="mx-auto max-w-6xl px-6 pb-8 pt-24 text-center sm:pt-32">
        <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">Original Mediums</p>
        <h1 className="mt-4 font-serif text-3xl text-neutral-50">Charcoal · Acrylic · Liquid Lead · Oil</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-neutral-400">
          Browse originals grouped by how they were made.
        </p>
      </section>

      {originalWorks.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-serif text-xl text-neutral-100">Originals</h2>
          <p className="mt-2 text-sm text-neutral-500">
            One-of-a-kind paintings and drawings — the piece itself, not a print.
          </p>
          <div className="mt-6">
            <OriginalWorksSlideshow artworks={originalWorks} />
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-serif text-xl text-neutral-100">Behind the Easel</h2>
        <p className="mt-2 text-sm text-neutral-500">Raw clips of Brad at work — sort these into the mediums above as they&apos;re identified.</p>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {PROCESS_VIDEOS.map((video) => {
            const finished = video.artworkSlug ? ARTWORKS.find((a) => a.slug === video.artworkSlug) : undefined;
            return (
              <div key={video.src} className="overflow-hidden border border-neutral-800 bg-neutral-900">
                <video
                  className="aspect-[4/5] w-full object-cover"
                  src={video.src}
                  poster={video.poster}
                  controls
                  playsInline
                  aria-label={video.alt}
                />
                {finished && (
                  <div className="flex items-center gap-3 border-t border-neutral-800 p-3">
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden bg-neutral-950">
                      <Image src={finished.image} alt={finished.title} fill className="object-cover" />
                    </div>
                    <p className="text-xs text-neutral-400">
                      Became <span className="text-neutral-100">{finished.title}</span>
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {MEDIUM_SECTIONS.map(({ id, label }) => {
        const pieces = ARTWORKS.filter((a) => a.originalMedium === id);
        return (
          <section key={id} className="mx-auto max-w-6xl px-6 py-16">
            <h2 className="font-serif text-xl text-neutral-100">{label}</h2>
            {pieces.length > 0 ? (
              <div className="mt-6">
                <GalleryGrid artworks={pieces} />
              </div>
            ) : (
              <p className="mt-4 text-sm text-neutral-500">
                No pieces tagged as {label} yet — add{' '}
                <code className="rounded bg-neutral-900 px-1.5 py-0.5 text-neutral-400">
                  originalMedium: &apos;{id}&apos;
                </code>{' '}
                to a piece in <code className="text-neutral-400">src/data/artworks.ts</code> to show it here.
              </p>
            )}
          </section>
        );
      })}
    </main>
  );
}
