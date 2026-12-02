import type { Metadata } from 'next';
import FrameFit from '@/components/FrameFit';
import { buildCloudinaryDeliveryUrl } from '@/data/rooms';

export const metadata: Metadata = {
  title: "Frame Fit Demo — Brad's Art Gallery",
};

const ARTWORK = buildCloudinaryDeliveryUrl('artworks/charles-town-landing');

export default function FrameDemoPage() {
  const canvyRoom = buildCloudinaryDeliveryUrl(
    'pexels-canvy-mockups-56805-205321_vgkihh'
  );
  const dresserRoom = buildCloudinaryDeliveryUrl(
    'pexels-ekrulila-2232117_u4n10b'
  );
  const consoleRoom = buildCloudinaryDeliveryUrl(
    'pexels-elizabeth-zernetska-86424040-9737342_qq6gl1'
  );

  return (
    <main className="flex-1 bg-neutral-950 px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs uppercase tracking-[0.25em] text-neutral-400">
          Frame Fit — Gateway Demo
        </p>
        <h1 className="mt-3 font-serif text-3xl text-neutral-50">
          Charles Town Landing, dropped into the blank frame
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-neutral-300">
          This is the mechanism, not a finished page. The room photo below
          has not been touched or re-uploaded. The artwork is positioned on
          top of it with a percentage box — that box is the &ldquo;gateway.&rdquo;
          Swap the artwork image and it lands in the same spot every time,
          at any screen size.
        </p>

        <div className="mt-8 overflow-hidden rounded-lg border border-neutral-800">
          <FrameFit
            roomImage={canvyRoom}
            slots={[
              { frame: { top: 8.1, left: 25.08, width: 36.65, height: 61.92 }, artworkImage: ARTWORK },
            ]}
          />
        </div>

        <div className="mt-20 border-t border-neutral-800 pt-10">
          <p className="text-xs uppercase tracking-[0.25em] text-neutral-400">
            Frame 1 of 2 you asked for
          </p>
          <h2 className="mt-3 font-serif text-2xl text-neutral-50">
            pexels-ekrulila-2232117_u4n10b — the dresser photo frame
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-neutral-300">
            One frame. What was in it is whited out. The box is now locked to
            an 8x10 ratio (0.8) — a real print size, not a stretched custom
            shape — centered on where the frame actually sits. Drop in any
            8x10 and it lands clean, every time.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-lg border border-neutral-800">
          <FrameFit
            roomImage={dresserRoom}
            slots={[
              { frame: { top: 47.5, left: 39.76, width: 28.08, height: 35.1 }, artworkImage: ARTWORK },
            ]}
          />
        </div>

        <div className="mt-20 border-t border-neutral-800 pt-10">
          <p className="text-xs uppercase tracking-[0.25em] text-neutral-400">
            Frame 2 of 2 you asked for
          </p>
          <h2 className="mt-3 font-serif text-2xl text-neutral-50">
            pexels-elizabeth-zernetska-86424040-9737342_qq6gl1 — the console
            table frame
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-neutral-300">
            Pulled back to the real opening — the box now sits just inside
            the wood frame&rsquo;s own border, so the frame stays visible around
            the art instead of getting covered by it.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-lg border border-neutral-800">
          <FrameFit
            roomImage={consoleRoom}
            slots={[
              { frame: { top: 15.8, left: 31.1, width: 14.8, height: 32.8 }, artworkImage: ARTWORK },
            ]}
          />
        </div>

        <p className="mt-10 text-xs text-neutral-500">
          Tell me which way to nudge either box, or if one looks right as-is.
        </p>
      </div>
    </main>
  );
}
