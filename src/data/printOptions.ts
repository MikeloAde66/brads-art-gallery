export type Medium = 'paper' | 'canvas' | 'acrylic' | 'metal';

export interface SizePreset {
  id: string;
  label: string;
  widthIn: number;
  heightIn: number;
}

export const SIZE_PRESETS: SizePreset[] = [
  { id: '8x10', label: '8" x 10"', widthIn: 8, heightIn: 10 },
  { id: '11x14', label: '11" x 14"', widthIn: 11, heightIn: 14 },
  { id: '16x20', label: '16" x 20"', widthIn: 16, heightIn: 20 },
  { id: '20x16', label: '20" x 16"', widthIn: 20, heightIn: 16 },
  { id: '20x20', label: '20" x 20"', widthIn: 20, heightIn: 20 },
  { id: '13x19', label: '13" x 19"', widthIn: 13, heightIn: 19 },
  { id: '13x18.71', label: '13" x 18.71"', widthIn: 13, heightIn: 18.71 },
  { id: '24x36', label: '24" x 36"', widthIn: 24, heightIn: 36 },
  // Headroom for originals/large paintings — Brad wants up to 24x32+ available
  // once a piece's variants are set up with it; not assigned to anything yet.
  { id: '24x32', label: '24" x 32"', widthIn: 24, heightIn: 32 },
  // Added for the Nov 2026 artworks.ts rebuild — real FinerWorks print sizes
  // pulled from the virtual inventory, not invented.
  { id: '12x16', label: '12" x 16"', widthIn: 12, heightIn: 16 },
  { id: '14x11', label: '14" x 11"', widthIn: 14, heightIn: 11 },
  { id: '14x18', label: '14" x 18"', widthIn: 14, heightIn: 18 },
  { id: '16x16', label: '16" x 16"', widthIn: 16, heightIn: 16 },
  { id: '16x24', label: '16" x 24"', widthIn: 16, heightIn: 24 },
  { id: '18x26', label: '18" x 26"', widthIn: 18, heightIn: 26 },
  { id: '19x13', label: '19" x 13"', widthIn: 19, heightIn: 13 },
  { id: '19x14', label: '19" x 14"', widthIn: 19, heightIn: 14 },
  { id: '19x15', label: '19" x 15"', widthIn: 19, heightIn: 15 },
  { id: '20x24', label: '20" x 24"', widthIn: 20, heightIn: 24 },
  { id: '20x28', label: '20" x 28"', widthIn: 20, heightIn: 28 },
  { id: '20x30', label: '20" x 30"', widthIn: 20, heightIn: 30 },
  { id: '24x18', label: '24" x 18"', widthIn: 24, heightIn: 18 },
  { id: '24x24', label: '24" x 24"', widthIn: 24, heightIn: 24 },
  { id: '24x30', label: '24" x 30"', widthIn: 24, heightIn: 30 },
  { id: '26x32', label: '26" x 32"', widthIn: 26, heightIn: 32 },
  { id: '26x33', label: '26" x 33"', widthIn: 26, heightIn: 33 },
  { id: '26x44', label: '26" x 44"', widthIn: 26, heightIn: 44 },
  { id: '27x20', label: '27" x 20"', widthIn: 27, heightIn: 20 },
  { id: '27x33', label: '27" x 33"', widthIn: 27, heightIn: 33 },
  { id: '30x20', label: '30" x 20"', widthIn: 30, heightIn: 20 },
  { id: '32x26', label: '32" x 26"', widthIn: 32, heightIn: 26 },
  { id: '36x24', label: '36" x 24"', widthIn: 36, heightIn: 24 },
  { id: '9x12', label: '9" x 12"', widthIn: 9, heightIn: 12 },
  // Added Nov 29 2026 — new sizes from the latest virtual-inventory sync.
  { id: '16x22', label: '16" x 22"', widthIn: 16, heightIn: 22 },
  { id: '16x26', label: '16" x 26"', widthIn: 16, heightIn: 26 },
  { id: '32x24', label: '32" x 24"', widthIn: 32, heightIn: 24 },
  { id: '20x22', label: '20" x 22"', widthIn: 20, heightIn: 22 },
  { id: '30x32', label: '30" x 32"', widthIn: 30, heightIn: 32 },
  // Added Nov 30 2026 — new sizes from the latest virtual-inventory sync.
  { id: '20x27', label: '20" x 27"', widthIn: 20, heightIn: 27 },
  { id: '18x24', label: '18" x 24"', widthIn: 18, heightIn: 24 },
  // Added Dec 6 2026 — Brad resized several pieces down to fit real FinerWorks
  // print-quality (DPI) requirements; some new small sizes showed up.
  { id: '6x6', label: '6" x 6"', widthIn: 6, heightIn: 6 },
  { id: '8x8', label: '8" x 8"', widthIn: 8, heightIn: 8 },
  { id: '13x10', label: '13" x 10"', widthIn: 13, heightIn: 10 },
  { id: '12x24', label: '12" x 24"', widthIn: 12, heightIn: 24 },
  { id: '16x12', label: '16" x 12"', widthIn: 16, heightIn: 12 },
  // Added (12/9) — new size added live in FinerWorks for "The Stakes Are
  // High" acrylic print.
  { id: '22x16', label: '22" x 16"', widthIn: 22, heightIn: 16 },
  { id: '10x15', label: '10" x 15"', widthIn: 10, heightIn: 15 },
  { id: '24x16', label: '24" x 16"', widthIn: 24, heightIn: 16 },
  { id: '13x18', label: '13" x 18"', widthIn: 13, heightIn: 18 },
  { id: '13x22', label: '13" x 22"', widthIn: 13, heightIn: 22 },
  { id: '10x13', label: '10" x 13"', widthIn: 10, heightIn: 13 },
  { id: '9x13', label: '9" x 13"', widthIn: 9, heightIn: 13 },
  // Fixes a bug: Boat Harbor's 12/6 fix used this id assuming it existed,
  // but only '24x30' (swapped orientation) was defined. 30x24 is landscape
  // (wider than tall) — NOT the same as 24x30 (portrait) — so this needs
  // its own preset, not a reuse of 24x30.
  { id: '30x24', label: '30" x 24"', widthIn: 30, heightIn: 24 },
  { id: '12x12', label: '12" x 12"', widthIn: 12, heightIn: 12 },
  { id: '36x27', label: '36" x 27"', widthIn: 36, heightIn: 27 },
  { id: '36x36', label: '36" x 36"', widthIn: 36, heightIn: 36 },
];

export interface FrameStyle {
  id: string;
  label: string;
  colorHex: string;
  /** Visual thickness for the live preview only — not a real physical spec. */
  previewBorderWidthPx: number;
  /** FinerWorks catalog code. `null` means no frame add-on. TBD-prefixed until real codes are supplied. */
  sku: string | null;
  surcharge: number;
}

export const FRAME_STYLES: FrameStyle[] = [
  { id: 'none', label: 'No Frame', colorHex: '#000000', previewBorderWidthPx: 0, sku: null, surcharge: 0 },
  { id: 'black-wood', label: 'Black Wood', colorHex: '#111111', previewBorderWidthPx: 14, sku: 'TBD-FRAME-BLACKWOOD', surcharge: 45 },
  { id: 'walnut', label: 'Walnut', colorHex: '#5b3a29', previewBorderWidthPx: 16, sku: 'TBD-FRAME-WALNUT', surcharge: 55 },
  { id: 'silver-metal', label: 'Silver Metal', colorHex: '#c7c9cc', previewBorderWidthPx: 10, sku: 'TBD-FRAME-SILVERMETAL', surcharge: 50 },
];

// Mat is NOT an independent, separately-priced add-on: FinerWorks prices a
// mat/mounting choice as part of one fully-specified, all-in SKU (e.g.
// "Canvas + Matboard Mounted Thin + 16x20" is a single $80 product, not a
// base canvas price plus a mat surcharge). So MAT_OPTIONS is purely a
// display/label/preview-swatch catalog — every ArtworkVariant carries its
// own `matId` referencing this for labeling, and its own real, all-in
// `sku`/`retailPrice` for that exact medium+size+mat combination.
export interface MatOption {
  id: string;
  label: string;
  colorHex: string;
  /** Real inches, used to scale the live preview's padding. */
  widthIn: number;
}

export const MAT_OPTIONS: MatOption[] = [
  { id: 'none', label: 'No Mat', colorHex: '#000000', widthIn: 0 },
  { id: 'white-2in', label: 'White', colorHex: '#f5f5f0', widthIn: 2 },
  { id: 'black-2in', label: 'Black', colorHex: '#0a0a0a', widthIn: 2 },
  { id: 'cream-3in', label: 'Cream', colorHex: '#efe6d8', widthIn: 3 },
];

export function getSizePreset(id: string): SizePreset | undefined {
  return SIZE_PRESETS.find((s) => s.id === id);
}

export function getFrameStyle(id: string): FrameStyle | undefined {
  return FRAME_STYLES.find((f) => f.id === id);
}

export function getMatOption(id: string): MatOption | undefined {
  return MAT_OPTIONS.find((m) => m.id === id);
}
