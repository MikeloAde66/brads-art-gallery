import Image from 'next/image';
import { SiTiktok } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa6';

// Placeholder destinations only — Brad said not to link his personal
// profile ("I don't want people just going on my profile... Facebook
// only give the main profile"). These point at each platform's generic
// homepage until he hands over his actual business-page URLs to swap in.
//
// Per Brad: Instagram/YouTube/TikTok/Facebook are "muted" — shown but not
// clickable — until he has real links for them. Reddit/Tumblr/LinkedIn
// stay open since a generic landing there is fine for now.
//
// Instagram/YouTube/Tumblr/Facebook/Reddit use the actual brand asset
// files Brad sent (12/2), not the generic react-icons glyphs — real logo
// colors, under public/icons/social/. TikTok/LinkedIn still use the
// generic icon set since no asset was given for those.
type SocialEntry = {
  label: string;
  href: string;
  muted: boolean;
} & (
  | { kind: 'image'; src: string }
  | { kind: 'component'; Icon: React.ComponentType<{ className?: string }> }
);

const SOCIAL_LINKS: SocialEntry[] = [
  { label: 'Instagram', href: 'https://www.instagram.com', muted: true, kind: 'image', src: '/icons/social/instagram.png' },
  { label: 'YouTube', href: 'https://www.youtube.com', muted: true, kind: 'image', src: '/icons/social/youtube.png' },
  { label: 'TikTok', href: 'https://www.tiktok.com', muted: true, kind: 'component', Icon: SiTiktok },
  { label: 'Facebook', href: 'https://www.facebook.com', muted: true, kind: 'image', src: '/icons/social/facebook.png' },
  { label: 'Reddit', href: 'https://www.reddit.com', muted: false, kind: 'image', src: '/icons/social/reddit.svg' },
  { label: 'Tumblr', href: 'https://www.tumblr.com', muted: false, kind: 'image', src: '/icons/social/tumblr.png' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com', muted: false, kind: 'component', Icon: FaLinkedin },
];

function SocialIcon({ entry }: { entry: SocialEntry }) {
  if (entry.kind === 'image') {
    return (
      <Image
        src={entry.src}
        alt={entry.label}
        width={18}
        height={18}
        className="h-[18px] w-[18px] object-contain"
      />
    );
  }
  const Icon = entry.Icon;
  return <Icon className="h-4 w-4" />;
}

export default function SocialRow() {
  return (
    <div className="flex items-center justify-center gap-4">
      {SOCIAL_LINKS.map((entry) =>
        entry.muted ? (
          <span
            key={entry.label}
            aria-label={`${entry.label} (coming soon)`}
            title={`${entry.label} — coming soon`}
            className="flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-full border border-neutral-900 text-neutral-700"
          >
            <SocialIcon entry={entry} />
          </span>
        ) : (
          <a
            key={entry.label}
            href={entry.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={entry.label}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-800 text-neutral-400 transition-colors hover:border-neutral-600 hover:text-neutral-100"
          >
            <SocialIcon entry={entry} />
          </a>
        )
      )}
    </div>
  );
}
