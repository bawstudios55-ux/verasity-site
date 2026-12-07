import type { CSSProperties, ElementType, ReactNode } from "react";
import { RichText } from "./RichText";

/**
 * Where and how a block of text sits, in design units (1 unit = 1/1920 of the page width),
 * measured from the original artwork. Each section keeps these in its `layout.ts`;
 * the words themselves live in the section's `content.ts`.
 */
export type TextLayout = {
  font: "funnel" | "nohemi" | "mono";
  /** font size */
  size: number;
  /** letter spacing, in em */
  ls: number;
  /** distance between lines (defaults to the font size) */
  lh?: number;
  /** top of the first line, from the top of the section */
  top: number;
  /** anchor: left edge, centre or right edge (x) */
  align: "left" | "center" | "right";
  x: number;
  /** wrap width; leave out to keep the text on one line */
  width?: number;
  bold?: boolean;
  color?: string;
  opacity?: number;
  /** CSS text-shadow, with lengths in design units: [x, y, blur, colour] */
  shadow?: [number, number, number, string];
  /** **bold** parts: overrides for size / letter spacing / font */
  strong?: { size?: number; ls?: number; font?: TextLayout["font"]; bold?: boolean };
};

/** Typed helpers for layout files. */
export const text = (l: TextLayout) => l;
export const span = (l: SpanLayout) => l;

/** A box on the design (buttons etc.): left/top/width/height and font size, in design units. */
export type Place = { x: number; top: number; w: number; h: number; size: number };
export const place = (p: Place) => p;
/** Absolute position + size for a placed box, scaling with the page. */
export function placeStyle(p: Place): CSSProperties {
  const u = (v: number) => `calc(${v}*var(--u))`;
  return { position: "absolute", left: u(p.x), top: u(p.top), width: u(p.w), height: u(p.h), fontSize: u(p.size) };
}

const u = (v: number) => `calc(${+v.toFixed(2)}*var(--u))`;

export function textStyle(l: TextLayout): CSSProperties {
  const s: Record<string, string | number> = {
    top: u(l.top),
    fontSize: u(l.size),
    letterSpacing: `${l.ls}em`,
    lineHeight: u(l.lh ?? l.size),
  };
  if (l.align === "left") s.left = u(l.x);
  else if (l.align === "right") s.right = u(1920 - l.x);
  else s.left = u(l.x);
  if (l.width) s.width = u(l.width);
  if (l.color) s.color = l.color;
  if (l.opacity != null && l.opacity !== 1) s.opacity = l.opacity;
  if (l.shadow) s.textShadow = `${u(l.shadow[0])} ${u(l.shadow[1])} ${u(l.shadow[2])} ${l.shadow[3]}`;
  if (l.strong?.size) s["--strong-size"] = u(l.strong.size);
  if (l.strong?.ls != null) s["--strong-ls"] = `${l.strong.ls}em`;
  return s as CSSProperties;
}

export function textClass(l: TextLayout, extra = "") {
  return [
    "lt",
    `lt-${l.align}`,
    `f-${l.font}`,
    l.bold && "lt-bold",
    !l.width && "lt-nowrap",
    l.strong?.font && `strong-f-${l.strong.font}`,
    l.strong?.bold === false && "strong-regular",
    extra,
  ]
    .filter(Boolean)
    .join(" ");
}

/**
 * A positioned block of copy. `text` supports the RichText markup (**bold**, [[highlight]], "\n").
 * Extra props (data-*, aria-*) go onto the element.
 */
export function Text({
  l,
  text,
  as: Tag = "p",
  chars = false,
  className = "",
  children,
  ...rest
}: {
  l: TextLayout;
  text?: string;
  as?: ElementType;
  chars?: boolean;
  className?: string;
  children?: ReactNode;
  href?: string;
  "aria-hidden"?: "true";
  [data: `data-${string}`]: string | undefined;
}) {
  return (
    <Tag className={textClass(l, className)} style={textStyle(l)} {...rest}>
      {text != null ? <RichText text={text} chars={chars} /> : null}
      {children}
    </Tag>
  );
}

/** A run inside a Text block with its own font, e.g. the "[ tag ]" after an eyebrow label. */
export type SpanLayout = {
  font: TextLayout["font"];
  size: number;
  ls: number;
  /** gap before the run, in design units */
  gap?: number;
  bold?: boolean;
  color?: string;
  opacity?: number;
};

export function Span({ l, text }: { l: SpanLayout; text: string }) {
  return (
    <span
      className={`f-${l.font}${l.bold ? " lt-bold" : ""}`}
      style={{
        fontSize: u(l.size),
        letterSpacing: `${l.ls}em`,
        marginLeft: l.gap ? u(l.gap) : undefined,
        color: l.color,
        opacity: l.opacity,
      }}
    >
      <RichText text={text} />
    </span>
  );
}

/**
 * Text inside a part of the artwork that the scroll animations wipe, fade or open
 * (named by its artwork layer id). The same effect is mirrored onto this text.
 */
export function Follow({ art, children }: { art: string; children: ReactNode }) {
  return (
    <div className="follow" data-follow={art}>
      {children}
    </div>
  );
}

/** The text layer of a section, drawn over its artwork. */
export function TextLayer({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <div className="text-layer" aria-label={label}>
      {children}
    </div>
  );
}
