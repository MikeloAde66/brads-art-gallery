import type { Metadata } from 'next';
import { ARTWORKS, type OriginalMedium } from '@/data/artworks';
import GalleryGrid from '@/components/GalleryGrid';

export const metadata: Metadata = {
  title: "Media — Brad's Art Gallery",
};

const MEDIUM_SECTIONS: Array<{ id: OriginalMedium; label: string }> = [
  { id: 'charcoal', label: 'Charcoal' },
  { id: 'acrylic', label: 'Acrylic' },
  { id: 'liquid-lead', label: 'Liquid Lead' },
  { id: 'oil', label: 'Oil' },
];

// Process-video clips (Cloudinary) — raw footage of Brad working, added
// here until each clip is tagged to a specific original medium above.
const PROCESS_VIDEOS: Array<{ src: string; poster: string; alt: string }> = [
  {
    src: 'https://res.cloudinary.com/dgz8wscjl/video/upload/v1795725092/brads41_clip1_3min_fsntsq.mp4',
    poster:
      'https://res.cloudinary.com/dgz8wscjl/video/upload/c_fill,g_auto,w_800,h_1000,so_auto,f_jpg,q_auto/v1795725092/brads41_clip1_3min_fsntsq.jpg',
    alt: 'Brad at work on a piece',
  },
  {
    src: 'https://res.cloudinary.com/dgz8wscjl/video/upload/v1795724850/clip1_3min_xvtj1c.mp4',
    poster:
      'https://res.cloudinary.com/dgz8wscjl/video/upload/c_fill,g_auto,w_800,h_1000,so_auto,f_jpg,q_auto/v1795724850/clip1_3min_xvtj1c.jpg',
    alt: 'Brad at work on a piece',
  },
  {
    src: 'https://res.cloudinary.com/dgz8wscjl/video/upload/v1795714535/compressed_ykysqw.mp4',
    poster:
      'https://res.cloudinary.com/dgz8wscjl/video/upload/c_fill,g_auto,w_800,h_1000,so_auto,f_jpg,q_auto/v1795714535/compressed_ykysqw.jpg',
    alt: 'Brad at work on a piece',
  },
];

export default function MediaPage() {
  return (
    <main className="relative flex-1">
      <section className="mx-auto max-w-6xl px-6 pb-8 pt-24 text-center sm:pt-32">
        <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">Original Mediums</p>
        <h1 className="mt-4 font-serif text-3xl text-neutral-50">Charcoal · Acrylic · Liquid Lead · Oil</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-neutral-400">
          Browse originals grouped by how they were made.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-serif text-xl text-neutral-100">Behind the Easel</h2>
        <p className="mt-2 text-sm text-neutral-500">Raw clips of Brad at work — sort these into the mediums above as they&apos;re identified.</p>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {PROCESS_VIDEOS.map((video) => (
            <div key={video.src} className="overflow-hidden border border-neutral-800 bg-neutral-900">
              <video
                className="aspect-[4/5] w-full object-cover"
                src={video.src}
                poster={video.poster}
                controls
                playsInline
                aria-label={video.alt}
              />
            </div>
          ))}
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
