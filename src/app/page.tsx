import Link from 'next/link';
import ShopIntro from '@/components/ShopIntro';
import HeroVideoReveal from '@/components/HeroVideoReveal';
import SocialRow from '@/components/SocialRow';
import LiveClock from '@/components/LiveClock';

// Front door: full-bleed hero, with a single "enter" link through to the
// Media page (/products/media) — Shop has its own nav link, so "enter"
// isn't a second path to it. HeroVideoReveal can play a video-then-image reveal, but no videoSrc
// is set — that was just a test clip to see how the effect feels, not the
// real hero video. Shows the still entrance photo until Brad has a real one
// to drop in (pass videoSrc again when he does).
export default function HomePage() {
  return (
    <main className="relative flex-1">
      <section className="relative min-h-[calc(100vh-5rem)] w-full overflow-hidden">
        <HeroVideoReveal
          imageSrc="/images/site/home-hero-reveal.jpg"
          imageAlt="Featured painting"
        />
        {/* Darken slightly for text legibility without flattening the photo */}
        <div className="absolute inset-0 bg-black/15" />

        <div className="absolute inset-x-0 top-0 px-6 pt-10 sm:px-12 sm:pt-16">
          <ShopIntro />
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <Link
            href="/products/media"
            className="font-serif text-2xl italic text-amber-300 transition-colors hover:text-amber-200 sm:text-3xl"
          >
            enter
          </Link>
        </div>

        <p className="absolute bottom-8 right-6 max-w-xs text-right font-serif text-lg italic text-violet-200 drop-shadow sm:bottom-12 sm:right-12 sm:text-xl">
          It only takes a second to imagine
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <SocialRow />
        <div className="mt-4 flex justify-center">
          <LiveClock />
        </div>
      </section>
    </main>
  );
}
