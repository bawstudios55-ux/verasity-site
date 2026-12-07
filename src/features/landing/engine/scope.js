/**
 * Tracks every frame, timer, listener and observer the landing engine creates,
 * so they can all be stopped when the user navigates to another route.
 */
export function createScope() {
  let dead = false;
  const frames = new Set();
  const timers = new Set();
  const disposers = [];

  return {
    requestAnimationFrame(fn) {
      if (dead) return 0;
      const id = window.requestAnimationFrame((t) => {
        frames.delete(id);
        fn(t);
      });
      frames.add(id);
      return id;
    },
    cancelAnimationFrame(id) {
      frames.delete(id);
      window.cancelAnimationFrame(id);
    },
    setTimeout(fn, ms) {
      if (dead) return 0;
      const id = window.setTimeout(fn, ms);
      timers.add(id);
      return id;
    },
    setInterval(fn, ms) {
      if (dead) return 0;
      const id = window.setInterval(fn, ms);
      timers.add(id);
      return id;
    },
    listen(type, fn, options) {
      window.addEventListener(type, fn, options);
      disposers.push(() => window.removeEventListener(type, fn, options));
    },
    observe(target, callback) {
      const observer = new IntersectionObserver(callback);
      observer.observe(target);
      disposers.push(() => observer.disconnect());
    },
    /** Runs `fn` on teardown. */
    onDispose(fn) {
      disposers.push(fn);
    },
    dispose() {
      dead = true;
      frames.forEach((id) => window.cancelAnimationFrame(id));
      timers.forEach((id) => window.clearTimeout(id)); // also clears intervals
      disposers.forEach((fn) => fn());
    },
  };
}
