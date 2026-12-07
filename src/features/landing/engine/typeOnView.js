/*
 * Blocks marked [data-type-on-view] type themselves in once, at a steady speed, when they scroll
 * into view (not tied to the scroll position). Letters come from RichText `chars`.
 * Optional data-type-speed="ms per letter" (default 10).
 */
import { typewriter } from './typewriter';

export function initTypeOnView({ root, scope }) {
  const blocks = [...root.querySelectorAll('[data-type-on-view]')];
  if (!blocks.length) return;
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const block = e.target.__block;
        const set = block.__type;
        if (reduce) return set(1);
        const n = block.querySelectorAll('.ch').length || 1;
        const ms = (+block.dataset.typeSpeed || 10) * n;
        const t0 = performance.now();
        const tick = () => {
          const v = (performance.now() - t0) / ms;
          set(v);
          if (v < 1) scope.requestAnimationFrame(tick);
        };
        scope.requestAnimationFrame(tick);
      });
    },
    { threshold: 0.6 },
  );
  blocks.forEach((b) => {
    b.__type = typewriter(b);
    b.__type(0);
    // watch the text itself (the block covers the whole section): the list, so it starts once it is on screen
    const target = b.querySelector('ul') || b.firstElementChild || b;
    target.__block = b;
    io.observe(target);
  });
  scope.onDispose(() => io.disconnect());
}
