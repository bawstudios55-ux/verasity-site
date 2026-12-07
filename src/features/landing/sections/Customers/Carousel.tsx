"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Text } from "../../Text";
import { CARD_BOX, CARD_SHAPE, LOGO_PATHS } from "./cardArt";
import { customersLayout as l } from "./layout";

type Card = { stat?: string; statLabel?: string; quote: string; name: string; org: string };

/** time each card stays in focus, ms */
const HOLD = 4500;
/** the visible part of a card (the design fades its bottom out) */
const VIS_H = 737;
const PHOTO = { x: CARD_BOX.x - 70, y: CARD_BOX.y - 60, w: 1074, h: 1042 };
const SQUARES = [
  ["#FF5A1F", 1268],
  ["#407BFF", 1300.62],
  ["#873DFF", 1332.62],
] as const;

const u = (v: number) => `calc(${v}*var(--u))`;

/** One card: the drawn art (shape, photo, logo, squares) and its copy, in the design's coordinates. */
function CardArt({ id }: { id: string }) {
  const { x, y, w } = CARD_BOX;
  return (
    <svg className="cust-art" viewBox={`${x} ${y} ${w} ${VIS_H}`} style={{ left: u(x), top: u(540), width: u(w), height: u(VIS_H) }} aria-hidden="true">
      <defs>
        <clipPath id={`${id}-c`}>
          <path d={CARD_SHAPE} />
        </clipPath>
        <linearGradient id={`${id}-f`} x1="995" y1="10011" x2="995" y2="10407" gradientUnits="userSpaceOnUse">
          <stop stopColor="#040705" stopOpacity="0" />
          <stop offset="1" stopColor="#040705" />
        </linearGradient>
        <linearGradient id={`${id}-o`} x1="1071.69" y1="9737.37" x2="1688.1" y2="10593.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6a6fb8" />
          <stop offset="1" stopColor="#111" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id}-c)`}>
        <path d={CARD_SHAPE} fill="#0a0a0a" />
        <image href="/landing/img/n_image9_2_167.jpg" x={PHOTO.x} y={PHOTO.y} width={PHOTO.w} height={PHOTO.h} preserveAspectRatio="none" opacity="0.65" />
        <rect x={PHOTO.x} y={PHOTO.y} width={PHOTO.w} height={PHOTO.h} fill={`url(#${id}-f)`} fillOpacity="0.9" />
        <image href="/landing/img/n_image10_2_167.webp" x={PHOTO.x} y={PHOTO.y} width={PHOTO.w} height={PHOTO.h} preserveAspectRatio="none" />
        <rect x={PHOTO.x} y={PHOTO.y} width={PHOTO.w} height={PHOTO.h} fill={`url(#${id}-f)`} fillOpacity="0.9" />
        <path d={CARD_SHAPE} fill="none" stroke={`url(#${id}-o)`} strokeOpacity="0.6" strokeWidth="2" />
      </g>
      <g fill="#FEFEFE">
        {LOGO_PATHS.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      {SQUARES.map(([c, sx]) => (
        <rect key={c} x={sx} y="9729.62" width="18.75" height="18.75" rx="2.7" fill={c} />
      ))}
      {/* dims the card while it is not in focus (the card itself stays solid) */}
      <path className="cust-dim" d={CARD_SHAPE} fill="#0b0b0b" />
    </svg>
  );
}

/**
 * Customer cards as a looping carousel: moves on by itself every few seconds (paused while the
 * pointer is over it or it is off screen), the dots jump to a card, and it can be swiped.
 */
export function Carousel({ cards }: { cards: Card[] }) {
  const n = cards.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const prev = useRef<number[]>([]);
  const drag = useRef<{ x: number; id: number } | null>(null);

  const go = useCallback((i: number) => setActive(((i % n) + n) % n), [n]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // `active` in the deps restarts the timer after a manual change, so each card gets a full hold
  useEffect(() => {
    if (paused || !inView || n < 2) return;
    const t = window.setTimeout(() => go(active + 1), HOLD);
    return () => window.clearTimeout(t);
  }, [active, paused, inView, n, go]);

  // place of each card relative to the focused one: -2 .. n-3 (only -1, 0, 1 are on screen)
  const offs = cards.map((_, i) => ((i - active + n + 2) % n) - 2);
  const jumped = offs.map((o, i) => prev.current[i] !== undefined && Math.abs(o - prev.current[i]) > 1);
  useEffect(() => {
    prev.current = offs;
  });

  const rowStyle = {
    "--row-top": l.row.top,
    "--row-scale": l.row.scale,
  } as CSSProperties;

  return (
    <div
      ref={ref}
      className={`cust-carousel${paused ? " is-paused" : ""}`}
      style={rowStyle}
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(active + 1);
        if (e.key === "ArrowLeft") go(active - 1);
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label="Customer stories"
    >
      <div
        className="cust-row"
        onPointerDown={(e) => (drag.current = { x: e.clientX, id: e.pointerId })}
        onPointerUp={(e) => {
          const d = drag.current;
          drag.current = null;
          if (!d || d.id !== e.pointerId) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
        }}
        onPointerCancel={() => (drag.current = null)}
      >
        {cards.map((card, i) => {
          const off = offs[i];
          return (
            <div
              key={i}
              className={`cust-card${off === 0 ? " is-on" : ""}`}
              style={{ "--dx": off * l.cardStep, transition: jumped[i] ? "none" : undefined } as CSSProperties}
              aria-hidden={off !== 0}
              onClick={() => off !== 0 && Math.abs(off) === 1 && go(i)}
            >
              <CardArt id={`cust${i}`} />
              {card.stat && <Text l={l.card.stat} text={card.stat} />}
              {card.statLabel && <Text l={l.card.statLabel} text={card.statLabel} />}
              <Text l={l.card.quote} as="blockquote" text={card.quote} />
              <Text l={l.card.name} text={card.name} />
              <Text l={l.card.org} text={card.org} />
            </div>
          );
        })}
      </div>
      <div className="cust-dots" style={{ top: u(l.dots.top), gap: u(l.dots.gap) }}>
        {cards.map((c, i) => (
          <button
            key={i}
            type="button"
            className={`cust-dot${i === active ? " is-on" : ""}`}
            style={{ width: u(l.dots.size), height: u(l.dots.size), "--hold": `${HOLD}ms` } as CSSProperties}
            aria-label={`Show story ${i + 1}: ${c.org}`}
            aria-current={i === active}
            onClick={() => go(i)}
          >
            {i === active && <i key={active} className="cust-dot-fill" />}
          </button>
        ))}
      </div>
    </div>
  );
}
