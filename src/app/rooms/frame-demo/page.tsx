import type { Metadata } from 'next';
import FrameFit from '@/components/FrameFit';
import { buildCloudinaryDeliveryUrl } from '@/data/rooms';

export const metadata: Metadata = {
  title: "Frame Fit Demo — Brad's Art Gallery",
};

// Not linked anywhere in the nav. This is just the gateway mechanism
// standing on its own so it can be judged on its own: one room photo
// (untouched), one frame position (a % box), one piece of art dropped
// into that box with plain CSS. No Cloudinary transform, no API call,
// no re-saved image.
export default function FrameDemoPage() {
  const roomImage = buildCloudinaryDeliveryUrl(
    'pexels-canvy-mockups-56805-205321_vgkihh'
  );
  const artworkImage = buildCloudinaryDeliveryUrl(
    'artworks/charles-town-landing'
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
          top of it with a percentage box (top 8.1%, left 25.08%, width
          36.65%, height 61.92% of the photo) — that box is the &ldquo;gateway.&rdquo;
          Swap the artwork image and it lands in the same spot every time,
          at any screen size.
        </p>

        <div className="mt-8 overflow-hidden rounded-lg border border-neutral-800">
          <FrameFit
            roomImage={roomImage}
            artworkImage={artworkImage}
            frame={{ top: 8.1, left: 25.08, width: 36.65, height: 61.92 }}
          />
        </div>

        <p className="mt-6 text-xs text-neutral-500">
          If the box is off, tell me which direction and by how much (e.g.
          &ldquo;move it down a bit, make it narrower&rdquo;) and I&rsquo;ll adjust the
          four numbers above — no re-rendering, no new image, just a CSS
          change.
        </p>
      </div>
    </main>
  );
}
