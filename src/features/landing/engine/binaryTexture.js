/*
 * The 0/1 texture behind the lower sections.
 *
 * The design places up to 15 blocks of 0/1 "picture" there. They are removed, and each band
 * of the page they covered gets an empty host under the SVG. Landing.tsx mounts the
 * GradientASCII background into those hosts.
 */
const PAGE_H = 11358;
import { ONE_SIGNAL_UP, PAGE_END } from '../pageCut';

const EDGE = 155; // soft top/bottom edge, in page units (12% of a design block)
const LOWER_FROM = 9000;  // bands from here down (Customers, Trust) become one
const LOWER_EDGE = 360;   // ...with this long a soft edge
// a very faint white glow behind that band, so its dark digits read a little (0..1 alpha)
const LOWER_GLOW = 0.035;

/** How strongly the design shows a block: its groups' opacity, softened for soft-light blending. */
function readStrength(rect, svg) {
  let opacity = 1;
  let soft = false;
  for (let node = rect.parentNode; node && node.tagName !== 'svg'; node = node.parentNode) {
    opacity *= +(node.getAttribute('opacity') || 1);
    if ((node.getAttribute('style') || '').includes('soft-light')) soft = true;
  }
  // soft-light of light grey over the dark page lifts it far less than plain opacity would
  return soft ? opacity * 0.26 : opacity;
}

export function initBinaryTexture({ svg }) {
  const patterns = new Set();
  svg.querySelectorAll('pattern').forEach((pattern) => {
    const use = pattern.querySelector('use');
    const href = use && (use.getAttribute('xlink:href') || use.getAttribute('href'));
    if (/^#image0_2_167n?$/.test(href || '')) patterns.add(pattern.id);
  });

  const blocks = [];
  svg.querySelectorAll('rect').forEach((rect) => {
    const match = (rect.getAttribute('fill') || '').match(/^url\(#(.+)\)$/);
    if (!match || !patterns.has(match[1])) return;
    const y = +rect.getAttribute('y');
    const h = +rect.getAttribute('height');
    blocks.push({ y, bottom: Math.min(PAGE_H, y + h), strength: readStrength(rect, svg) });
    rect.remove();
  });
  if (!blocks.length) return;

  // Bands of the page covered by texture, merged where blocks overlap.
  const bands = [];
  blocks.sort((a, b) => a.y - b.y).forEach((block) => {
    const last = bands[bands.length - 1];
    if (last && block.y <= last.bottom) {
      last.bottom = Math.max(last.bottom, block.bottom);
      last.strength = Math.max(last.strength, block.strength);
    } else {
      bands.push({ ...block });
    }
  });

  // Customers and Trust share one texture: a single band from Customers to the (trimmed) page
  // end, with long soft edges so it eases in.
  const joinAt = bands.findIndex((b) => b.y >= LOWER_FROM);
  if (joinAt >= 0) {
    const lower = bands.splice(joinAt);
    // same look as the band above (Solutions): dark, near-black digits
    const strength = bands[joinAt - 1]?.strength ?? lower[0].strength;
    bands.push({ y: lower[0].y - ONE_SIGNAL_UP, bottom: PAGE_END, strength, edge: LOWER_EDGE });
  }

  const layer = document.createElement('div');
  layer.id = 'binaryLayer';
  svg.root.insertBefore(layer, svg.root.firstChild);
  bands.forEach(({ y, bottom, strength, edge = EDGE }) => {
    const host = document.createElement('div');
    const fade = `${(100 * edge) / (bottom - y)}%`;
    const mask = `linear-gradient(180deg,transparent 0,rgba(0,0,0,.5) calc(${fade} / 2),#000 ${fade},#000 calc(100% - ${fade}),transparent 100%)`;
    host.className = 'binary-band';
    host.dataset.strength = String(strength);
    Object.assign(host.style, {
      top: `${(100 * y) / PAGE_H}%`,
      height: `${(100 * (bottom - y)) / PAGE_H}%`,
      maskImage: mask,
      webkitMaskImage: mask,
    });
    if (edge === LOWER_EDGE) {
      // soft white light behind the digits: two wide pools that fade out at every edge
      const glow = document.createElement('div');
      glow.className = 'binary-glow';
      const g = (a) => `rgba(255,255,255,${(LOWER_GLOW * a).toFixed(4)})`;
      Object.assign(glow.style, {
        position: 'absolute', left: 0, width: '100%', pointerEvents: 'none',
        top: host.style.top, height: host.style.height, maskImage: mask, webkitMaskImage: mask,
        background: `radial-gradient(60% 38% at 50% 30%, ${g(1)}, transparent 70%), radial-gradient(55% 40% at 45% 75%, ${g(0.8)}, transparent 70%), linear-gradient(${g(0.35)}, ${g(0.35)})`,
      });
      layer.appendChild(glow);
    }
    layer.appendChild(host);
  });

}
