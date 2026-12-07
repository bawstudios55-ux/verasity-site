/**
 * The artwork is split into one SVG per section, all drawn in the same design coordinates
 * (1920 wide, 11358 tall). This presents them to the engine as if they were still one page:
 * queries search every section, and sizes/positions are measured on the whole landing.
 */
export function createArtwork(root) {
  const slices = [...root.querySelectorAll('svg.art')];
  return {
    slices,
    root,
    querySelector(selector) {
      for (const slice of slices) {
        const node = slice.querySelector(selector);
        if (node) return node;
      }
      return null;
    },
    querySelectorAll(selector) {
      return slices.flatMap((slice) => [...slice.querySelectorAll(selector)]);
    },
    contains(node) {
      return slices.some((slice) => slice.contains(node));
    },
    /** The landing's box: same width and top as the design page. */
    getBoundingClientRect() {
      return root.getBoundingClientRect();
    },
    /** Design units -> screen. The first section starts at design y 0, so its transform is the page's. */
    getScreenCTM() {
      return slices[0].getScreenCTM();
    },
  };
}
