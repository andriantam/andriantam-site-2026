// Shared by the focal length comparer page (/tools/focal-length-comparer) and its script.

export const BASE_FOCAL = 24; // mm, what the uncropped photo is treated as
export const MAX_FOCAL = 300; // mm, past this the crop has too few pixels left to look sharp

// Common lens focal lengths. The slider snaps to these.
export const COMMON_FOCALS = [24, 28, 35, 40, 50, 70, 85, 105, 135, 180, 200, 300];

// One entry per box. The first DEFAULT_ON are showing when the page loads.
export const SLOTS = [
  { focal: 35, color: "#ffb454" },
  { focal: 50, color: "#4cd3ff" },
  { focal: 85, color: "#ff6f9f" },
  { focal: 135, color: "#a8e85c" },
];
export const DEFAULT_ON = 3;

// Cropping to a longer lens divides the frame's width and height by this.
export const zoomOf = (focal: number) => focal / BASE_FOCAL;

// The slider is logarithmic, so 24 to 50 gets as much travel as 150 to 300.
export const SLIDER_STEPS = 60;
const RANGE = MAX_FOCAL / BASE_FOCAL;
export const sliderFromFocal = (focal: number) => Math.round((SLIDER_STEPS * Math.log(zoomOf(focal))) / Math.log(RANGE));
export const focalFromSlider = (step: number) => {
  const mm = BASE_FOCAL * RANGE ** (step / SLIDER_STEPS);
  return COMMON_FOCALS.find((f) => Math.abs(mm / f - 1) < 0.018) ?? Math.round(mm);
};

// The crop is the whole photo scaled up behind a small window, so tell the browser how wide the photo really is.
export const cropSizes = (focal: number) => {
  const z = zoomOf(focal);
  return `(min-width: 900px) ${Math.round(260 * z)}px, ${Math.round(48 * z)}vw`;
};
