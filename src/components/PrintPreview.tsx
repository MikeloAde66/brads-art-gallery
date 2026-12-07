import Image from 'next/image';
import type { SizePreset, FrameStyle, MatOption } from '@/data/printOptions';

interface PrintPreviewProps {
  imageSrc: string;
  alt: string;
  sizePreset: SizePreset;
  frame: FrameStyle;
  mat: MatOption;
  /** Photo prints don't have Brad's actual signature baked into the
   *  photographed piece the way an original painting does — this overlays
   *  his "MB" brush-stroke mark in the lower corner so a photo print still
   *  reads as a signed piece. */
  showSignature?: boolean;
  /** Which ink color to use for the stamp — per Brad (12/6): "use the
   *  black on light [photos], you stayed all white." Set per-photo by the
   *  artwork data (checked against that photo's actual corner brightness),
   *  not guessed here. Defaults to white + drop shadow, which holds up on
   *  a dark or medium-toned corner. */
  signatureInk?: 'black' | 'white';
}

// Scales a mat's real inches into a visually proportionate padding amount —
// not a physical measurement, just enough to read as "thicker mat" on screen.
const PREVIEW_PX_PER_INCH = 10;

export default function PrintPreview({
  imageSrc,
  alt,
  sizePreset,
  frame,
  mat,
  showSignature,
  signatureInk = 'white',
}: PrintPreviewProps) {
  return (
    <div
      className="flex h-full w-full items-center justify-center bg-neutral-950 shadow-xl"
      style={{
        borderWidth: frame.previewBorderWidthPx,
        borderColor: frame.colorHex,
        borderStyle: 'solid',
      }}
    >
      <div
        className="w-full max-w-full"
        style={{
          padding: mat.widthIn * PREVIEW_PX_PER_INCH,
          backgroundColor: mat.colorHex,
        }}
      >
        <div
          className="relative w-full overflow-hidden bg-neutral-900"
          style={{ aspectRatio: `${sizePreset.widthIn} / ${sizePreset.heightIn}` }}
        >
          <Image src={imageSrc} alt={alt} fill className="object-cover" />
          {showSignature && (
            <div className="pointer-events-none absolute bottom-[3%] right-[3%] w-[8%] max-w-[64px]">
              <Image
                src={`/images/signature/mb-signature-${signatureInk}.png`}
                alt=""
                width={863}
                height={348}
                className={`h-auto w-full opacity-90 ${
                  signatureInk === 'black'
                    ? '[filter:drop-shadow(0_1px_2px_rgba(255,255,255,0.55))]'
                    : '[filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.65))]'
                }`}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
