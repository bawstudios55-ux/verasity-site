"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { BinaryBackground } from "./BinaryBackground";
import { startLanding } from "./engine";
import { Customers } from "./sections/Customers/Customers";
import { Hero } from "./sections/Hero/Hero";
import { Nav } from "./sections/Nav/Nav";
import { OneSignal } from "./sections/OneSignal/OneSignal";
import { Platform } from "./sections/Platform/Platform";
import { Shift, ShiftStage } from "./sections/Shift/Shift";
import { Solutions } from "./sections/Solutions/Solutions";
import { Trust } from "./sections/Trust/Trust";
import "./landing.css";
import { ONE_SIGNAL_UP, PAGE_END, TRUST_UP } from "./pageCut";

/** Fills in any section artwork that is missing (after client-side navigation) or already animated. */
async function loadArtwork(root: HTMLElement) {
  const hosts = [...root.querySelectorAll<HTMLElement>("[data-artwork]")];
  await Promise.all(
    hosts.map(async (host) => {
      if (host.firstElementChild && !host.dataset.started) return;
      const response = await fetch(
        `/landing/sections/${host.dataset.artwork}.svg`,
      );
      host.innerHTML = await response.text();
    }),
  );
  return hosts;
}

export function Landing() {
  const ref = useRef<HTMLDivElement>(null);
  const [bands, setBands] = useState<HTMLElement[]>([]);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    let cancelled = false;
    let stop: (() => void) | undefined;

    // Deferred so React's development double-mount never starts the engine twice.
    const timer = window.setTimeout(async () => {
      const hosts = await loadArtwork(root);
      if (cancelled) return;
      hosts.forEach((host) => (host.dataset.started = "true"));
      stop = startLanding(root);
      setBands([
        ...root.querySelectorAll<HTMLElement>("#binaryLayer .binary-band"),
      ]);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      setBands([]);
      stop?.();
    };
  }, []);

  // Sections are listed in the order the design paints them (later ones draw on top).
  return (
    <>
      <div className="landing-clip" style={{ "--os-up": ONE_SIGNAL_UP, "--trust-up": TRUST_UP, aspectRatio: `1920 / ${PAGE_END}` } as CSSProperties}>
      <div id="wrap" ref={ref}>
        <ShiftStage />
        <Hero /> {/* GAP BELOW, BETWEEN NEXT SECTION */}
        <Nav />
        <Shift />
        <Platform /> {/* GLASS MORPH AREA AND THE BUTTONS START ANIMATE EARLIER, THE LINE AS COMET FALLING, MAKE ALL CLICKABLES WORK, TERMINAL TYPEWRITE TEXT ANIMATION  */}
        <Solutions /> {/* COMET FALLING ANIM, CHANGE SECTION REVEAL ANIM, REDUCE GAP BETWEEN NEXT SECTION, NO ANIMATION FOR VE ONE PLATFORM CTA */}
        <OneSignal /> {/* FILL PLACEHOLDER CONTENT, MAKE CLICKABLES WORK, WHAT HAPPENED AND WHAT VE ONE RESPONDS NEED TYPEWRITER ANIMATION, 50% COMPLETE TO BE 100%, BLUR SECTION ANIMATION TO BE SYNCED WITH THE THREE POINTS */}
        <Customers /> {/* MOVING CAROUSEL */}
        <Trust />
      </div>
      </div>
      <BinaryBackground hosts={bands} />
    </>
  );
}
