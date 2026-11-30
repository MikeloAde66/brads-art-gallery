import { SiInstagram, SiYoutube, SiTiktok, SiFacebook, SiReddit, SiTumblr } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa6';

// Placeholder destinations only — Brad said not to link his personal
// profile ("I don't want people just going on my profile... Facebook
// only give the main profile"). These point at each platform's generic
// homepage until he hands over his actual business-page URLs to swap in.
const SOCIAL_LINKS: Array<{ label: string; href: string; Icon: React.ComponentType<{ className?: string }> }> = [
  { label: 'Instagram', href: 'https://www.instagram.com', Icon: SiInstagram },
  { label: 'YouTube', href: 'https://www.youtube.com', Icon: SiYoutube },
  { label: 'TikTok', href: 'https://www.tiktok.com', Icon: SiTiktok },
  { label: 'Facebook', href: 'https://www.facebook.com', Icon: SiFacebook },
  { label: 'Reddit', href: 'https://www.reddit.com', Icon: SiReddit },
  { label: 'Tumblr', href: 'https://www.tumblr.com', Icon: SiTumblr },
  { label: 'LinkedIn', href: 'https://www.linkedin.com', Icon: FaLinkedin },
];

export default function SocialRow() {
  return (
    <div className="flex items-center justify-center gap-4">
      {SOCIAL_LINKS.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-800 text-neutral-400 transition-colors hover:border-neutral-600 hover:text-neutral-100"
        >
          <Icon className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}
