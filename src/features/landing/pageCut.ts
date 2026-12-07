/**
 * The lower page is more compact than the design (design units):
 * - ONE_SIGNAL_UP: One Signal and everything below it are pulled up (gap under Solutions),
 * - TRUST_UP: Trust is pulled up a further amount (the customer carousel is more compact),
 * - END_TRIM: the page ends this much earlier than the design's bottom.
 * Used by Landing.tsx (page height + the CSS variables landing.css uses for the offsets),
 * engine/binaryTexture.js (texture position) and engine/oneSignalPin.js (where the section sits).
 */
export const ONE_SIGNAL_UP = 170;
export const TRUST_UP = 420;
export const END_TRIM = 120;
export const PAGE_END = 11358 - ONE_SIGNAL_UP - TRUST_UP - END_TRIM;
