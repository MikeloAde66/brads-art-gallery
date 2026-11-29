'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';

interface HeroVideoRevealProps {
  // Optional on purpose: this is a placeholder slot for a hero video. Leave
  // it unset to just show the still image — don't autoplay a test/sample
  // clip. Pass a real file once Brad has one he wants to use.
  videoSrc?: string;
  imageSrc: string;
  imageAlt: string;
}

// Hero: plays a short video once on landing, then cross-fades into a still
// image when the video ends — only when videoSrc is provided. With no
// videoSrc, it's just the still image.
export default function HeroVideoReveal({ videoSrc, imageSrc, imageAlt }: HeroVideoRevealProps) {
  const [videoEnded, setVideoEnded] = useState(!videoSrc);
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <div className="absolute inset-0">
      {videoSrc && (
        <video
          ref={videoRef}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-out ${
            videoEnded ? 'opacity-0' : 'opacity-100'
          }`}
          src={videoSrc}
          autoPlay
          muted
          playsInline
          onEnded={() => setVideoEnded(true)}
        />
      )}
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        className={`object-cover transition-opacity duration-[1200ms] ease-out ${
          videoEnded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
