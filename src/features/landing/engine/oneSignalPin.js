/*
 * One Signal: the section holds still (pinned) once its title reaches the top of the window,
 * while the scroll plays its story:
 *   - the three rows on the right type in one by one,
 *   - "N % COMPLETED" counts 0 -> 100 %, the progress line under the photo fills, and the blurred
 *     half of the photo wipes in sideways with a scan line at its edge, all in step.
 * If the section is taller than the window, the page eases out to fit it before it pins, and
 * eases back after.
 *
 * How the pin works: the whole page (#wrap) is moved down by exactly the distance scrolled while
 * pinned, so nothing moves on screen; the same distance is added below the page as margin.
 */
import { ONE_SIGNAL_UP } from '../pageCut';
import { typewriter } from './typewriter';

const SECTION_TOP = 7599 - ONE_SIGNAL_UP; // One Signal's top on the page (design units, after the lift)
const REGION = [177, 1405];          // the part that must fit on screen, from the section top
const PIN_LENGTH = 1.8;              // scroll distance while pinned, in window heights
const EASE_ZONE = 0.5;               // zoom-out / zoom-back distance, in window heights

const clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const ph = (p, a, b) => clamp((p - a) / (b - a));
const ease = (v) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);
const smooth = (v) => v * v * (3 - 2 * v);

export function initOneSignalPin({ root, scope }) {
  const section = root.querySelector('[data-section="one-signal"]');
  if (!section) return;
  const NS = 'http://www.w3.org/2000/svg';
  const el = (id) => document.getElementById(id);

  // --- pieces that play while pinned ---
  const typers = [...section.querySelectorAll('[data-pin-type]')].map((b) => typewriter(b));
  typers.forEach((t) => t(0));
  const label = section.querySelector('[data-progress]');
  const labelText = label?.dataset.progress || '% COMPLETED';

  const half = el('Frame 48099147');                  // blurred half of the photo
  const bar = el('Line 16_2');                        // line under the photo: the progress bar
  const vline = el('Line 16');
  const cubes = ['Rectangle 500', 'Rectangle 501', 'Rectangle 500_2'].map(el).filter(Boolean);
  let barL = 0, scan = null, hb = null;
  if (bar) {
    bar.setAttribute('x1', 1279); bar.setAttribute('x2', 1665);   // draws left -> right
    barL = 386; bar.style.strokeDasharray = barL; bar.style.strokeDashoffset = barL;
  }
  if (half) {
    try { hb = half.getBBox(); } catch (e) { hb = null; }
    if (hb) {
      // a thin bright line riding the edge of the wipe
      scan = document.createElementNS(NS, 'line');
      [['y1', hb.y], ['y2', hb.y + hb.height], ['stroke', '#C6FF01'], ['stroke-width', 1.5]].forEach((a) => scan.setAttribute(a[0], a[1]));
      scan.style.opacity = 0;
      half.parentNode.appendChild(scan);
    }
  }
  cubes.forEach((c) => { c.style.transformBox = 'fill-box'; c.style.transformOrigin = '50% 50%'; });

  let lastT = -1;
  function play(t) {
    if (t === lastT) return;
    lastT = t;
    // divider and its cubes are in place from the start of the hold
    const intro = ease(ph(t, 0, 0.08));
    cubes.forEach((c) => { c.style.opacity = intro > 0 ? 1 : 0; c.style.transform = `scale(${(0.4 + 0.6 * intro).toFixed(3)})`; });
    if (vline) vline.style.opacity = intro;
    // the three rows, one after another
    typers.forEach((type, i) => type(ph(t, 0.1 + i * 0.28, 0.1 + (i + 1) * 0.28)));
    // progress: label, bar and the photo's blurred half, all in step
    const p = ph(t, 0.1, 0.94);
    if (label) label.textContent = `${Math.round(p * 100)} ${labelText}`;
    if (bar) bar.style.strokeDashoffset = (barL * (1 - p)).toFixed(1);
    if (half) half.style.clipPath = p >= 1 ? 'none' : `inset(0 ${((1 - p) * 100).toFixed(2)}% 0 0)`;
    if (scan && hb) {
      const x = hb.x + hb.width * p;
      scan.setAttribute('x1', x.toFixed(1)); scan.setAttribute('x2', x.toFixed(1));
      scan.style.opacity = p > 0 && p < 1 ? 0.9 : 0;
    }
  }
  play(0);

  // --- pin + fit ---
  // While pinned, #wrap is position: fixed (the browser holds it perfectly still while you
  // scroll); its parent keeps the page's height so the scroll range never changes. Before and
  // after, it is in the normal flow (moved down by the pinned distance after).
  const parent = root.parentElement;
  let wrapTop = 0, parentH = 0, measured = false, state = '';
  function measure() {
    root.style.position = ''; root.style.top = ''; root.style.left = ''; root.style.right = ''; root.style.transform = '';
    parent.style.minHeight = '';
    wrapTop = root.getBoundingClientRect().top + window.scrollY;
    parentH = parent.offsetHeight;                                // the page's own height (it may trim #wrap)
    measured = true; state = '';
  }
  scope.listen('resize', () => { measured = false; });
  function frame() {
    if (!measured) measure();
    const vh = window.innerHeight;
    const s = root.offsetWidth / 1920;                            // layout scale (not the zoom)
    const topY = (SECTION_TOP + REGION[0]) * s;                   // region top inside #wrap, px
    const H = (REGION[1] - REGION[0]) * s;
    const k = Math.min(1, (vh - 8) / H);                          // zoom needed to fit
    const A = wrapTop + topY;                                     // scroll at which the region top meets the window top
    const D = PIN_LENGTH * vh, R = EASE_ZONE * vh;
    const y = window.scrollY;
    let mode = 'flow', off = 0, z = 1, t = 0;
    if (y < A) z = 1 + (k - 1) * smooth(ph(y, A - R, A));
    else if (y <= A + D) { mode = 'fixed'; z = k; t = (y - A) / D; }
    else { off = D; z = k + (1 - k) * smooth(ph(y, A + D, A + D + R)); t = 1; }
    const key = `${mode}|${off.toFixed(1)}|${z.toFixed(4)}|${D}|${topY}`;
    if (key !== state) {
      state = key;
      parent.style.minHeight = `${parentH + D}px`;
      root.style.transformOrigin = `50% ${topY}px`;
      if (mode === 'fixed') {
        root.style.position = 'fixed'; root.style.left = '0'; root.style.right = '0';
        root.style.top = `${-topY}px`;
        root.style.transform = z !== 1 ? `scale(${z.toFixed(4)})` : '';
      } else {
        root.style.position = ''; root.style.left = ''; root.style.right = ''; root.style.top = '';
        root.style.transform = off || z !== 1 ? `translate3d(0,${off.toFixed(1)}px,0) scale(${z.toFixed(4)})` : '';
      }
    }
    play(t);
    scope.requestAnimationFrame(frame);
  }
  scope.requestAnimationFrame(frame);
  scope.onDispose(() => {
    ['transform', 'transformOrigin', 'position', 'top', 'left', 'right'].forEach((p) => (root.style[p] = ''));
    parent.style.minHeight = '';
  });
}
