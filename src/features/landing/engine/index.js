import { createArtwork } from './artwork';
import { animateHero } from '../sections/Hero/animate';
import { initChannelTags } from './channelTags';
import { initPodiumSpin } from './podiumSpin';
import { initPodiumStory } from './podiumStory';
import { initFollow } from './follow';
import { initTypeOnView } from './typeOnView';
import { initOneSignalPin } from './oneSignalPin';
import { initTrustCarousel } from './trustCarousel';
import { createScope } from './scope';
import { initSmoothScroll } from './smoothScroll';
import { initTextReveal } from './textReveal';

/** Values the sections use to talk to each other; removed on teardown. */
const SHARED_GLOBALS = [
  '__reveal', '__revealUpdate', '__revealItems', '__setChips', '__alignTags', '__tagsLaidOut', '__tagsUp',
  '__spineProg', '__spineX', '__spineEnd', '__spineTop', '__spineU', '__spineRows',
];

/**
 * Starts all landing page animation on the rendered sections inside `root` (#wrap).
 * The order matters: later steps rely on the DOM changes made by earlier ones.
 * Returns a function that stops everything.
 */
export function startLanding(root) {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = createArtwork(root);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const scope = createScope();

  const items = initTextReveal({ svg, NS, clamp, scope });
  initSmoothScroll({ scope });
  initChannelTags({ svg, NS, clamp, scope });
  initPodiumStory({ svg, scope });
  initPodiumSpin({ scope });
  animateHero({ root, scope });
  initFollow({ root, scope });
  initTypeOnView({ root, scope });
  initOneSignalPin({ root, scope });
  initTrustCarousel({ root, scope });
  window.__reveal = items.length;

  return () => {
    scope.dispose();
    SHARED_GLOBALS.forEach((name) => delete window[name]);
  };
}
