/*
 * Typewriter for HTML text: the letters (<span class="ch">, see RichText `chars`) inside `block`
 * appear one by one in reading order, with a lime caret after the last one.
 * Returns set(v) for v from 0 (nothing shown) to 1 (all shown).
 */
const clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

export function typewriter(block) {
  if (!block) return () => {};
  const letters = [...block.querySelectorAll('.ch')];
  const caret = document.createElement('i');
  caret.className = 'type-caret';
  block.appendChild(caret);
  let last = -1;
  return (v) => {
    const n = Math.round(clamp(v) * letters.length);
    if (n === last) return;
    last = n;
    letters.forEach((l, i) => (l.style.visibility = i < n ? '' : 'hidden'));
    if (n > 0 && n < letters.length) {
      // caret in design units, so it stays put if the window is resized
      const b = block.getBoundingClientRect();
      const r = letters[n - 1].getBoundingClientRect();
      const k = 1920 / (b.width || 1);
      const u = (px) => `calc(${(px * k).toFixed(1)}*var(--u))`;
      caret.style.left = u(r.right - b.left + 2 / k);
      caret.style.top = u(r.top - b.top);
      caret.style.height = u(r.height);
      caret.style.opacity = 1;
    } else caret.style.opacity = 0;
  };
}
