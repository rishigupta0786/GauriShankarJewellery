/** Elegant on-brand placeholder (data URL) used wherever an image is missing. */
export const PLACEHOLDER_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600' viewBox='0 0 600 600'>
      <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0' stop-color='#1b1814'/><stop offset='1' stop-color='#0a0807'/></linearGradient></defs>
      <rect width='600' height='600' fill='url(#g)'/>
      <g fill='none' stroke='#c8a24c' stroke-width='1.5' opacity='.7'>
        <path d='M300 210l70 60-70 130-70-130z'/><path d='M230 270h140M262 210l38 60 38-60M300 270v130'/>
      </g>
      <text x='300' y='450' text-anchor='middle' font-family='Georgia,serif' font-size='20' letter-spacing='6' fill='#c8a24c' opacity='.6'>IMAGE SOON</text>
    </svg>`,
  );

export const isRealImage = (url?: string | null): url is string =>
  !!url && url.trim() !== "" && url !== PLACEHOLDER_IMAGE;

export const imageOrPlaceholder = (url?: string | null) =>
  isRealImage(url) ? url : PLACEHOLDER_IMAGE;

/** Fires on <img onError> — swap to placeholder once, avoiding loops. */
export function fallbackToPlaceholder(e: { currentTarget: HTMLImageElement }) {
  const img = e.currentTarget;
  if (img.src !== PLACEHOLDER_IMAGE) img.src = PLACEHOLDER_IMAGE;
}
