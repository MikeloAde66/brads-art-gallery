'use client';

/**
 * The "gateway" Brad asked for: a frame position defined as percentages of
 * the room photo's own box, not pixels. Nothing is uploaded, transformed,
 * or pasted anywhere — this is plain CSS laid on top of the untouched room
 * photo. Because every number is a percentage, the artwork lands in the
 * same spot on the frame no matter what size the photo renders at (phone,
 * laptop, whatever) — the dimensions just need to match the frame once.
 */
export interface FrameRect {
  /** distance from the top of the photo to the top of the frame opening */
  top: number;
  /** distance from the left of the photo to the left of the frame opening */
  left: number;
  /** width of the frame opening */
  width: number;
  /** height of the frame opening */
  height: number;
  /** optional tilt, for a frame that isn't perfectly square-on to the camera */
  rotateDeg?: number;
  skewXDeg?: number;
  skewYDeg?: number;
}

export default function FrameFit({
  roomImage,
  frame,
  artworkImage,
}: {
  roomImage: string;
  frame: FrameRect;
  artworkImage: string;
}) {
  return (
    <div className="relative inline-block w-full leading-none">
      {/* The room photo, exactly as given — never touched. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={roomImage} alt="Room" className="block w-full h-auto" />

      {/* The gateway: artwork lands inside this box, positioned purely by
          percentage so it always lines up with the frame opening above. */}
      <div
        className="absolute overflow-hidden"
        style={{
          top: `${frame.top}%`,
          left: `${frame.left}%`,
          width: `${frame.width}%`,
          height: `${frame.height}%`,
          transform: [
            frame.rotateDeg ? `rotate(${frame.rotateDeg}deg)` : '',
            frame.skewXDeg ? `skewX(${frame.skewXDeg}deg)` : '',
            frame.skewYDeg ? `skewY(${frame.skewYDeg}deg)` : '',
          ]
            .filter(Boolean)
            .join(' ') || undefined,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={artworkImage}
          alt="Artwork"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}
