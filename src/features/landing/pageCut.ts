/**
 * The lower page is more compact than the design: Trust is pulled up by TRUST_UP and the page
 * ends END_TRIM earlier than the design's bottom (design units). Used by Landing.tsx (page height),
 * landing.css (Trust's offset, via --trust-up) and engine/binaryTexture.js (where the texture ends).
 */
export const TRUST_UP = 420;
export const END_TRIM = 120;
export const PAGE_END = 11358 - TRUST_UP - END_TRIM;
