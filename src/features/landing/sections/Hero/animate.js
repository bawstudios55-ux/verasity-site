/*
 * Hero entrance, played once on load (no fades):
 * product name pops in, the label types itself, the headline letters rise from behind their
 * line, the intro follows, the cube line draws out, the notes type, then the buttons open
 * from the middle. Timings are the original ones.
 */
const clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const ph = (p, a, b) => clamp((p - a) / (b - a));
const ease = (v) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);
const expo = (v) => (v >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp(v)));
const back = (v) => {
  const c = 1.25;
  v = clamp(v);
  return v === 0 ? 0 : 1 + (c + 1) * Math.pow(v - 1, 3) + c * Math.pow(v - 1, 2);
};

/** Letters of a block, left to right, that rise `travel` design units from below `clipBottom`. */
function rising(block, travel, clipBottom) {
  if (!block) return [];
  block.style.clipPath = `inset(calc(-30*var(--u)) calc(-40*var(--u)) calc(${-clipBottom}*var(--u)) calc(-40*var(--u)))`;
  return [...block.querySelectorAll('.ch')]
    .map((n) => ({ n, x: n.getBoundingClientRect().left, travel }))
    .sort((a, b) => a.x - b.x);
}

/** Typewriter: letters appear in reading order across all lines, with a lime caret. */
function typer(block) {
  if (!block) return () => {};
  const box = block.getBoundingClientRect();
  const unit = box.width ? 1 : 0;
  const letters = [...block.querySelectorAll('.ch')]
    .map((n) => ({ n, right: n.getBoundingClientRect().right - box.left }))
    .sort((a, b) => a.right - b.right);
  const caret = document.createElement('i');
  caret.className = 'hero-caret';
  block.appendChild(caret);
  const width = box.width || 1;
  let last = -1;
  return (v) => {
    const n = Math.round(clamp(v) * letters.length);
    if (n === last || !unit) return;
    last = n;
    letters.forEach((l, i) => (l.n.style.visibility = i < n ? '' : 'hidden'));
    // caret position as a share of the block, so it stays right if the window is resized
    caret.style.left = `${(100 * (n ? letters[n - 1].right : 0)) / width}%`;
    caret.style.opacity = n > 0 && n < letters.length ? 1 : 0;
  };
}

export function animateHero({ root, scope }) {
  const { requestAnimationFrame, setTimeout } = scope;
  const hero = root.querySelector('.hero-text');
  if (!hero) return;
  const el = (id) => document.getElementById(id);
  const cube = (n) => {
    if (!n) return null;
    n.style.transformBox = 'fill-box';
    n.style.transformOrigin = '50% 50%';
    return n;
  };
  const line = (n, x1, y1, x2, y2) => {
    if (!n) return null;
    [['x1', x1], ['y1', y1], ['x2', x2], ['y2', y2]].forEach(([k, v]) => n.setAttribute(k, v));
    const L = Math.hypot(x2 - x1, y2 - y1);
    n.style.strokeDasharray = L;
    n.style.strokeDashoffset = L;
    return [n, L];
  };

  const product = hero.querySelector('[data-hero-pop]');
  // [block, travel, clip below the block's box] in design units, as in the original
  const H1 = rising(hero.querySelector('[data-hero-rise="0"]'), 128, 21);
  const H2 = rising(hero.querySelector('[data-hero-rise="1"]'), 128, 9);
  const P = rising(hero.querySelector('[data-hero-rise="2"]'), 75, 9);
  const [tLabel, tLeft, tRight] = [...hero.querySelectorAll('[data-hero-type]')].map(typer);
  const mid = [cube(el('Rectangle 34624271')), cube(el('Rectangle 34624271_2'))];
  const midLines = [line(el('Line 312'), 946, 659.5, 774, 659.5), line(el('Line 312_2'), 969, 659.5, 1129, 659.5)];
  // each button: its artwork group and the HTML label box over it open together
  const buttons = [
    [el('Container'), hero.querySelectorAll('[data-hero-button]')[0]],
    [el('Button_2'), hero.querySelectorAll('[data-hero-button]')[1]],
  ];

  const rise = (list, t, stagger, duration) =>
    list.forEach((g, i) => {
      const v = expo((t - i * stagger) / duration);
      g.n.style.transform = `translateY(calc(${((1 - v) * g.travel).toFixed(2)}*var(--u)))`;
    });

  let T0 = null;
  function frame(now) {
    if (T0 === null) T0 = now;
    const t = (now - T0) / 1000;
    if (product) {
      const v = ph(t, 0, 0.35);
      product.style.opacity = v > 0 ? 1 : 0;
      product.style.transform = `scale(${back(v).toFixed(3)})`;
    }
    tLabel?.(ph(t, 0.15, 0.95));
    rise(H1, t - 0.35, 0.028, 0.9);
    rise(H2, t - 0.6, 0.022, 0.9);
    rise(P, t - 1.15, 0.004, 0.8);
    mid.forEach((c) => {
      if (!c) return;
      const v = ph(t, 1.35, 1.6);
      c.style.opacity = v > 0 ? 1 : 0;
      c.style.transform = `scale(${back(v).toFixed(3)})`;
    });
    midLines.forEach((l) => l && (l[0].style.strokeDashoffset = (l[1] * (1 - ease(ph(t, 1.5, 2.1)))).toFixed(1)));
    tLeft?.(ph(t, 1.6, 2.3));
    tRight?.(ph(t, 1.7, 2.4));
    buttons.forEach(([art, label], i) => {
      const v = ease(ph(t, 1.9 + i * 0.12, 2.5 + i * 0.12));
      const k = (50 * (1 - v)).toFixed(2);
      const clip = v >= 1 ? 'none' : `inset(0 ${k}% 0 ${k}%)`;
      [art, label].forEach((n) => {
        if (!n) return;
        n.style.opacity = v > 0 ? 1 : 0;
        n.style.clipPath = clip;
      });
    });
    if (t < 3) requestAnimationFrame(frame);
  }
  frame(performance.now()); // start state right away (no flash), then play
  T0 = null;
  setTimeout(() => requestAnimationFrame(frame), 350);
}
