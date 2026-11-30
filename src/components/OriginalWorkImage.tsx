'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

interface OriginalWorkImageProps {
  src: string;
  alt: string;
}

// Large, centered "hero" presentation for a single original painting, with a
// click-to-enlarge lightbox for anyone who wants a closer look at brushwork
// and detail than the inline size allows.
export default function OriginalWorkImage({ src, alt }: OriginalWorkImageProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open]);

  return (
    <>
      <div className="group relative mx-auto aspect-[4/5] w-full max-w-3xl overflow-hidden bg-neutral-900 sm:max-w-4xl">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 768px, 100vw"
          className="object-contain"
          priority
        />
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="absolute bottom-5 right-5 rounded-full border border-neutral-100/30 bg-neutral-950/70 px-5 py-2.5 text-xs uppercase tracking-wide text-neutral-100 backdrop-blur transition-opacity hover:opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
        >
          Click to enlarge
        </button>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-10"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`${alt} — enlarged view`}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute right-4 top-4 rounded-full border border-neutral-100/30 px-4 py-2 text-xs uppercase tracking-wide text-neutral-200 hover:bg-neutral-900"
            aria-label="Close enlarged view"
          >
            Close ✕
          </button>
          <div
            className="relative h-full w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image src={src} alt={alt} fill sizes="100vw" className="object-contain" />
          </div>
        </div>
      )}
    </>
  );
}
