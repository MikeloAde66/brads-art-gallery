'use client';

import { useEffect, useState } from 'react';

/**
 * Types a caption out one character at a time, then stops — it does not
 * loop or erase. Pass a `captionKey` that changes whenever the underlying
 * image changes (a room id, an artwork id) so the effect restarts and
 * "locks" to the new image's own text, per Brad: "lock the quote to the
 * image. that way each image gets a small curator description."
 */
export default function TypewriterCaption({
  text,
  captionKey,
  className,
  speedMs = 28,
}: {
  text: string;
  captionKey: string;
  className?: string;
  speedMs?: number;
}) {
  const [shown, setShown] = useState('');

  useEffect(() => {
    setShown('');
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) window.clearInterval(id);
    }, speedMs);
    return () => window.clearInterval(id);
    // Restart only when the image (and thus its own caption) changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [captionKey, text]);

  return (
    <p className={className}>
      {shown}
      <span className="animate-pulse" aria-hidden="true">
        {shown.length < text.length ? '|' : ''}
      </span>
    </p>
  );
}
