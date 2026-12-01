/**
 * Warm cream + soft maroon SVG blur placeholder for Next/Image so images never
 * flash harsh gray boxes or shift layout while loading.
 */
const WARM_BLUR_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 12"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#F6EFE6"/><stop offset="65%" stop-color="#EADFD2"/><stop offset="100%" stop-color="#DFC8BF"/></linearGradient></defs><rect width="16" height="12" fill="url(#g)"/></svg>`;

export const WARM_BLUR_DATA_URL = `data:image/svg+xml;base64,${Buffer.from(
  WARM_BLUR_SVG
).toString("base64")}`;
