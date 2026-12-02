import type { Metadata } from 'next';
import { ORIGINAL_WORKS, formatUsd } from '@/data/originalWorks';
import OriginalWorkPurchase from '@/components/OriginalWorkPurchase';
import OriginalWorkImage from '@/components/OriginalWorkImage';
import TypewriterCaption from '@/components/TypewriterCaption';

export const metadata: Metadata = {
  title: "Original Works — Brad's Art Gallery",
};

export default function OriginalsPage() {
  return (
    <main className="flex-1">
      <section className="mx-auto max-w-6xl px-6 pb-8 pt-24 sm:pt-32">
        <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">Collector &amp; Investor Pieces</p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-neutral-50 sm:text-5xl">Original Works</h1>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">
          One-of-a-kind paintings, each sold once. These are not prints — when a piece sells, it&apos;s gone.
        </p>
      </section>

      <section className="mx-auto max-w-5xl space-y-28 px-6 py-16">
        {ORIGINAL_WORKS.map((work) => (
          <article
            key={work.id}
            className="border-t border-neutral-900 pt-16 text-center first:border-t-0 first:pt-0"
          >
            <OriginalWorkImage src={work.image} alt={work.title} />
            <div className="mt-10">
              <h2 className="font-serif text-2xl text-neutral-50 sm:text-3xl">{work.title}</h2>
              {work.medium && <p className="mt-2 text-sm text-neutral-400">{work.medium}</p>}
              {work.dimensions && <p className="text-sm text-neutral-500">{work.dimensions}</p>}
              {work.description && (
                <TypewriterCaption
                  key={work.id}
                  captionKey={work.id}
                  text={work.description}
                  className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-neutral-400 sm:text-base"
                />
              )}
              {work.note && (
                <p className="mx-auto mt-3 max-w-xl text-xs italic text-neutral-500">{work.note}</p>
              )}
              <p className="mt-6 font-serif text-2xl text-neutral-100">
                {work.priceCents != null ? formatUsd(work.priceCents) : 'Price available upon request'}
              </p>
              <div className="mt-6 flex justify-center">
                <OriginalWorkPurchase workId={work.id} sold={work.sold} hasPrice={work.priceCents != null} />
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
