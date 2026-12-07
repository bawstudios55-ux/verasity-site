"use client";

import GradientASCII from "@/components/react-bits/GradientASCII";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

/** Design width of the artwork, and one 0/1 row's height in it. */
const PAGE_W = 1920;
const ROW_H = 25.8;
/** Turns a band's strength in the design into the layer's opacity. */
const STRENGTH_TO_OPACITY = 2.75;
/** How long after the last scroll event the background starts moving again. */
const SCROLL_REST_MS = 220;

const COLORS = ["#2a2a2a", "#6e6e6e", "#b4b4b4", "#e4e4e4"];
const FONT = "'DejaVu Sans Mono', Menlo, Consolas, 'Courier New', monospace";

/** Mounts the GradientASCII background into the bands that engine/binaryTexture.js prepared. */
export function BinaryBackground({ hosts }: { hosts: HTMLElement[] }) {
  const [cellSize, setCellSize] = useState(0);
  const [scrolling, setScrolling] = useState(false);
  const active = hosts.length > 0;

  useEffect(() => {
    const page = document.getElementById("wrap");
    if (!active || !page) return;
    // Digits keep the design's size: one row per 25.8 design units, whatever the window width.
    const measure = () => setCellSize((page.getBoundingClientRect().width / PAGE_W) * ROW_H);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(page);

    // Like the old texture, it holds still while the page scrolls, so scrolling stays smooth.
    let timer = 0;
    const onScroll = () => {
      setScrolling(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setScrolling(false), SCROLL_REST_MS);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, [active]);

  if (!cellSize) return null;
  return hosts.map((host, i) =>
    createPortal(
      <GradientASCII
        style={{ opacity: Math.min(1, Number(host.dataset.strength) * STRENGTH_TO_OPACITY) }}
        colors={COLORS}
        shape="pinch"
        scale={2.2}
        softness={1}
        characters="01"
        randomGlyphs
        glyphSwapRate={0.3}
        fontFamily={FONT}
        cellSize={cellSize}
        density={1}
        glyphOpacity={0.9}
        gradientOpacity={0.5}
        glow={0}
        grain={0}
        flicker={0.2}
        speed={0.6}
        variation={i * 1.7}
        clickEffect="none"
        dpr={1}
        maxFps={30}
        paused={scrolling}
      />,
      host,
      String(i),
    ),
  );
}
