/*
 * Smooth scrolling with Lenis (https://github.com/darkroomengineering/lenis).
 * It eases the real window scroll, so everything that reads window.scrollY keeps working.
 * Touch devices keep their native scrolling.
 */
import Lenis from 'lenis';

/** how quickly the scroll catches up (lower = smoother, floatier) */
const LERP = 0.1;

export function initSmoothScroll({ scope }) {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const lenis = new Lenis({ lerp: LERP, smoothWheel: true, wheelMultiplier: 1, autoRaf: false });
  const raf = (t) => {
    lenis.raf(t);
    scope.requestAnimationFrame(raf);
  };
  scope.requestAnimationFrame(raf);
  // the page height changes (pins add scroll room): keep Lenis' limit up to date
  const ro = new ResizeObserver(() => lenis.resize());
  ro.observe(document.body);
  scope.onDispose(() => {
    ro.disconnect();
    lenis.destroy();
  });
}
