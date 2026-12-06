import type { Metadata } from 'next';
import DonationForm from '@/components/DonationForm';

export const metadata: Metadata = {
  title: "Donations — Brad's Art Gallery",
};

export default function DonatePage() {
  return (
    <main className="flex-1">
      <section className="mx-auto max-w-2xl px-6 pb-16 pt-24 text-center sm:pt-32">
        <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">Support the Gallery</p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-neutral-50 sm:text-5xl">Donations</h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-neutral-400 sm:text-base">
          Brad&apos;s Art Gallery is a one-person operation. If you&apos;d like to support the gallery directly —
          beyond buying a print or an original — a donation of any size helps keep it going.
        </p>

        <div className="mt-12">
          <DonationForm />
        </div>
      </section>
    </main>
  );
}
