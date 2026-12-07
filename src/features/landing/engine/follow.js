/*
 * Text that sits inside an animated part of the artwork (<Follow art="layer id">) gets the same
 * effect: whenever the scroll animations change that layer's opacity, clip or transform, the
 * change is copied onto the text wrapper. Clips and transform origins are translated from the
 * layer's own box to the wrapper (which covers the whole section).
 */
const num = (v) => +(+v).toFixed(3);

export function initFollow({ root, scope }) {
  const observers = [];
  root.querySelectorAll('[data-follow]').forEach((wrap) => {
    const node = document.getElementById(wrap.dataset.follow);
    const section = wrap.closest('[data-section]');
    if (!node || !section) return;
    const sr = section.getBoundingClientRect();
    const r = node.getBoundingClientRect();
    const k = 1920 / (sr.width || 1); // screen px -> design units
    const box = { x: (r.left - sr.left) * k, y: (r.top - sr.top) * k, w: r.width * k, h: r.height * k };
    // Wipes cover the layer and the text together, so text moved a little outside the layer's
    // artwork (by editing layout.ts) is still revealed with it instead of popping in at the end.
    const cb = { x0: box.x, y0: box.y, x1: box.x + box.w, y1: box.y + box.h };
    [...wrap.children].forEach((el) => {
      const t = el.getBoundingClientRect();
      if (!t.width || !t.height) return;
      cb.x0 = Math.min(cb.x0, (t.left - sr.left) * k); cb.y0 = Math.min(cb.y0, (t.top - sr.top) * k);
      cb.x1 = Math.max(cb.x1, (t.right - sr.left) * k); cb.y1 = Math.max(cb.y1, (t.bottom - sr.top) * k);
    });
    const cbox = { x: cb.x0, y: cb.y0, w: cb.x1 - cb.x0, h: cb.y1 - cb.y0 };
    const H = sr.height * k;
    const u = (v) => `calc(${num(v)}*var(--u))`;
    const clip = (v) => {
      if (!v || v === 'none') return '';
      // circle(r at x y) in the layer's own units, measured from its box corner
      const cm = v.match(/^circle\(\s*([\d.]+)px at ([-\d.]+)px ([-\d.]+)px\s*\)$/);
      if (cm) return `circle(${u(+cm[1])} at ${u(box.x + +cm[2])} ${u(box.y + +cm[3])})`;
      const m = v.match(/^inset\(([^)]*)\)$/);
      if (!m) return v;
      let [t, rr, b, l] = m[1].trim().split(/\s+/);
      rr = rr ?? t; b = b ?? t; l = l ?? rr;
      const pc = (s, size) => (s.endsWith('%') ? (parseFloat(s) / 100) * size : parseFloat(s) || 0);
      const c = cbox;
      return `inset(${u(c.y + pc(t, c.h))} ${u(1920 - c.x - c.w + pc(rr, c.w))} ${u(H - c.y - c.h + pc(b, c.h))} ${u(c.x + pc(l, c.w))})`;
    };
    let seen = '';
    const copy = () => {
      const s = node.style;
      const key = `${s.opacity}|${s.clipPath}|${s.transform}`;
      if (key === seen) return; // nothing changed: don't touch the text's style
      seen = key;
      wrap.style.opacity = s.opacity;
      wrap.style.clipPath = clip(s.clipPath);
      const t = s.transform && s.transform !== 'none' ? s.transform.replace(/(-?[\d.]+)px/g, (_, v) => u(v)) : '';
      wrap.style.transform = t;
      wrap.style.transformOrigin = t ? `${u(box.x + box.w / 2)} ${u(box.y + box.h / 2)}` : '';
    };
    copy();
    const mo = new MutationObserver(copy);
    mo.observe(node, { attributes: true, attributeFilter: ['style'] });
    observers.push(mo);
  });
  scope.onDispose(() => observers.forEach((mo) => mo.disconnect()));
  return observers;
}
