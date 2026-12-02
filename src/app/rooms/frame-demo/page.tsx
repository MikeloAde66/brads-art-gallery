import type { Metadata } from 'next';
import FrameFit, { type FrameRect } from '@/components/FrameFit';
import { buildCloudinaryDeliveryUrl } from '@/data/rooms';

export const metadata: Metadata = {
  title: "Frame Fit Demo — Brad's Art Gallery",
};

const ARTWORK = buildCloudinaryDeliveryUrl('artworks/charles-town-landing');

// A generous centered box — a starting guess sized for a real painting, not
// a small frame. Every mockup below starts with this same box; nothing in
// the stock photo (whatever's shown sitting in a frame already) is treated
// as real art to preserve — these are blank templates, and the box is the
// one thing that matters.
const DEFAULT_SLOT: FrameRect = { top: 20, left: 30, width: 40, height: 55 };

const MOCKUPS: { id: string; label: string; slots: FrameRect[] }[] = [
  { id: 'pexels-charlotte-may-5825421_yymeqe', label: 'yymeqe', slots: [DEFAULT_SLOT] },
  { id: 'pexels-karola-g-8092414_kxhhqp', label: 'kxhhqp', slots: [DEFAULT_SLOT] },
  { id: 'pexels-marina-gr-109305987-10118713_aazeee', label: 'aazeee', slots: [DEFAULT_SLOT] },
  { id: 'pexels-merve-bayar-158520570-11066933_ts5fo3', label: 'ts5fo3', slots: [DEFAULT_SLOT] },
  { id: 'pexels-moon-346903899-34169247_e8kosr', label: 'e8kosr', slots: [DEFAULT_SLOT] },
  { id: 'pexels-otavio-4665034_eqnziz', label: 'eqnziz', slots: [DEFAULT_SLOT] },
  { id: 'pexels-pavel-danilyuk-7120845_ad27si', label: 'ad27si', slots: [DEFAULT_SLOT] },
  { id: 'pexels-peter-vang-2157328093-35430098_vvshjw', label: 'vvshjw', slots: [DEFAULT_SLOT] },
  { id: 'pexels-prismattco-2372977_z2yocv', label: 'z2yocv', slots: [DEFAULT_SLOT] },
  { id: 'pexels-pu-ca-adryan-163345030-12991230_fzau2h', label: 'fzau2h', slots: [DEFAULT_SLOT] },
  { id: 'pexels-robin-schreiner-1188739-2261165_qvgn9r', label: 'qvgn9r', slots: [DEFAULT_SLOT] },
  { id: 'pexels-technobulka-7836571_c1s83v', label: 'c1s83v', slots: [DEFAULT_SLOT] },
  { id: 'pexels-tkirkgoz-17868940_vrflhs', label: 'vrflhs', slots: [DEFAULT_SLOT] },
  { id: 'pexels-zandatsu-18132318_hgmsf3', label: 'hgmsf3', slots: [DEFAULT_SLOT] },
  { id: 'pexels-pu-ca-adryan-163345030-12990602_pj0znj', label: 'pj0znj', slots: [DEFAULT_SLOT] },
];

export default function FrameDemoPage() {
  const roomImage = buildCloudinaryDeliveryUrl(
    'pexels-canvy-mockups-56805-205321_vgkihh'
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
            slots={[
              { frame: { top: 8.1, left: 25.08, width: 36.65, height: 61.92 }, artworkImage: ARTWORK },
            ]}
          />
        </div>

        <div className="mt-20 border-t border-neutral-800 pt-10">
          <p className="text-xs uppercase tracking-[0.25em] text-neutral-400">
            The rest of the checked set
          </p>
          <h2 className="mt-3 font-serif text-2xl text-neutral-50">
            All 16 mockups, with a first-guess box
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-neutral-300">
            Same idea, applied to every room you checked. None of these are
            measured yet — each one starts with the same plain centered box,
            sized for a real painting rather than a small frame. Whatever is
            already sitting in a frame in the stock photo is being ignored;
            these are blank gateways, not art to preserve. Tell me per photo
            (by the id under it) which way to nudge it, or if it needs more
            than one box — a gallery wall or a triptych gets 2–3 gateways
            instead of 1, each sized and placed on its own.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-10 sm:grid-cols-2">
          {MOCKUPS.map((mockup) => (
            <div key={mockup.id}>
              <div className="overflow-hidden rounded-lg border border-neutral-800">
                <FrameFit
                  roomImage={buildCloudinaryDeliveryUrl(mockup.id)}
                  slots={mockup.slots.map((frame) => ({ frame, artworkImage: ARTWORK }))}
                />
              </div>
              <p className="mt-2 font-mono text-xs text-neutral-500">
                {mockup.label}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-xs text-neutral-500">
          If a box is off, tell me which photo (by its id) and which
          direction/how much, and I&rsquo;ll adjust those four numbers — no
          re-rendering, no new image, just a CSS change.
        </p>
      </div>
    </main>
  );
}
