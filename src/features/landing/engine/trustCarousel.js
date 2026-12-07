/*
 * Trust: the ISO badges move on by themselves, one badge at a time, in a loop. The badge leaving
 * on the left fades out and comes back in on the right. The dots under them follow.
 * Runs only while the badges are on screen.
 */
const HOLD = 2600;   // ms between moves
const MOVE = 800;    // ms a move takes

export function initTrustCarousel({ root, scope }) {
  const section = root.querySelector('[data-section="trust"]');
  if (!section) return;
  const items = ['', '_2', '_3', '_4']
    .map((s) => document.getElementById(`image 390 [Vectorized]${s}`))
    .filter(Boolean);
  if (items.length < 2) return;
  const boxes = items.map((g) => g.getBBox());
  items.sort((a, b) => a.getBBox().x - b.getBBox().x);
  const xs = items.map((g) => g.getBBox().x);
  const step = xs[1] - xs[0];
  const n = items.length;
  if (!boxes.length || !step) return;

  // the badges fade out to the right through a soft mask (instead of the design's dark box,
  // whose hard edges showed against the 0/1 texture)
  const frame = document.getElementById('Frame 1000003728');
  const fadeBox = document.getElementById('Rectangle 34624300');
  if (frame && fadeBox) {
    const NS = 'http://www.w3.org/2000/svg';
    const svg = frame.ownerSVGElement;
    const defs = svg.querySelector('defs') || svg.insertBefore(document.createElementNS(NS, 'defs'), svg.firstChild);
    const mk = (tag, attrs, parent) => {
      const e = document.createElementNS(NS, tag);
      Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
      parent?.appendChild(e);
      return e;
    };
    const grad = mk('linearGradient', { id: 'trustFade', x1: 1380, y1: 0, x2: 1917, y2: 0, gradientUnits: 'userSpaceOnUse' }, defs);
    mk('stop', { offset: 0, 'stop-color': '#fff' }, grad);
    mk('stop', { offset: 1, 'stop-color': '#fff', 'stop-opacity': 0.08 }, grad);
    const mask = mk('mask', { id: 'trustFadeMask', maskUnits: 'userSpaceOnUse', x: 0, y: 10500, width: 1920, height: 700 }, defs);
    mk('rect', { x: 0, y: 10500, width: 1920, height: 700, fill: 'url(#trustFade)' }, mask);
    frame.setAttribute('mask', 'url(#trustFadeMask)');
    fadeBox.remove();
  }

  const dots = [...(document.getElementById('Frame 1000003722_2')?.children || [])];
  const ease = `transform ${MOVE}ms cubic-bezier(.65,0,.25,1), opacity ${MOVE * 0.6}ms ease`;
  let shift = 0;

  function place(animate) {
    items.forEach((g, i) => {
      const slot = (((i - shift) % n) + n) % n;
      g.style.transition = animate ? ease : 'none';
      g.style.transform = `translate(${(slot - i) * step}px,0)`;
      g.style.opacity = 1;
    });
    dots.forEach((d, i) => d.firstElementChild?.setAttribute('fill', i === shift % dots.length ? '#C7FF00' : '#222222'));
  }

  function next() {
    // everyone one step left; the first one slides out and fades
    items.forEach((g, i) => {
      const slot = (((i - shift) % n) + n) % n;
      g.style.transition = ease;
      g.style.transform = `translate(${(slot - 1 - i) * step}px,0)`;
      if (slot === 0) g.style.opacity = 0;
    });
    shift++;
    scope.setTimeout(() => {
      // the one that left jumps to the end (hidden), then fades in there
      items.forEach((g, i) => {
        const slot = (((i - shift) % n) + n) % n;
        if (slot !== n - 1) return;
        g.style.transition = 'none';
        g.style.transform = `translate(${(slot - i) * step}px,0)`;
        g.getBoundingClientRect();
        g.style.transition = `opacity ${MOVE * 0.6}ms ease`;
        g.style.opacity = 1;
      });
      dots.forEach((d, i) => d.firstElementChild?.setAttribute('fill', i === shift % dots.length ? '#C7FF00' : '#222222'));
    }, MOVE);
  }

  place(false);
  let timer = 0;
  const run = (on) => {
    window.clearInterval(timer);
    if (on) timer = window.setInterval(next, HOLD);
  };
  const io = new IntersectionObserver(([e]) => run(e.isIntersecting), { threshold: 0.2 });
  io.observe(section);
  scope.onDispose(() => {
    io.disconnect();
    run(false);
  });
}
