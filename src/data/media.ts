/** Widths must match scripts/optimize-images.mjs */
export const media = {
  hero: { width: 1600, height: 1068, widths: [640, 960, 1280, 1600] },
  'red-closeup': { width: 1068, height: 1600, widths: [480, 720, 1068] },
  'red-seated': { width: 1600, height: 1068, widths: [640, 960, 1280, 1600] },
  'black-bw': { width: 1600, height: 1068, widths: [640, 960, 1280, 1600] },
  'black-gloves': { width: 1068, height: 1600, widths: [480, 720, 1068] },
  'black-window': { width: 400, height: 600, widths: [400] },
  'black-flower': { width: 1600, height: 1068, widths: [640, 960, 1280, 1600] },
} as const

export type PhotoId = keyof typeof media
