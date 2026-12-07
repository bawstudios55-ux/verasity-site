"use client";

import { useEffect, useRef, useState } from "react";
import { Text, textClass, textStyle, type TextLayout } from "../../Text";
import type { Scenario } from "./content";
import "./picker.css";

type Tab = { tab: string; options: Scenario[] };
type Layout = {
  box: { x: number; top: number; w: number };
  notListed: TextLayout;
  happenedLabel: TextLayout;
  happened: TextLayout;
  respondsLabel: TextLayout;
  responds: TextLayout;
};

/** ms per letter */
const SPEED = 6;

/**
 * Types `a` then `b` letter by letter whenever `key` changes (and the first time it is on screen).
 * Returns how many letters of each are shown.
 */
function useTypeIn(a: string, b: string, key: string, start: boolean) {
  const [n, setN] = useState(0);
  const total = a.length + b.length;
  useEffect(() => {
    if (!start) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setN(total);
      return;
    }
    setN(0);
    const t0 = performance.now();
    let raf = 0;
    const tick = () => {
      const k = Math.min(total, Math.floor((performance.now() - t0) / SPEED));
      setN(k);
      if (k < total) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [key, start, total]);
  return [Math.min(n, a.length), Math.max(0, n - a.length)] as const;
}

/** Shown part, a caret while typing, and the rest kept invisible so the lines never jump. */
function Typed({ text, shown, typing }: { text: string; shown: number; typing: boolean }) {
  return (
    <>
      {text.slice(0, shown)}
      {typing && <i className="os-caret" aria-hidden="true" />}
      <span className="os-rest" aria-hidden="true">
        {text.slice(shown)}
      </span>
    </>
  );
}

/**
 * The One Signal picker: tabs (role / industry / use case), their chips, and the incident story
 * for the chosen chip, typed in on every change. Copy: ./content.ts (picker). Positions: ./layout.ts.
 */
export function Picker({ tabs, layout: l, labels }: { tabs: Tab[]; layout: Layout; labels: { notListed: string; happened: string; responds: string } }) {
  const [tab, setTab] = useState(0);
  const [opt, setOpt] = useState(0);
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const u = (v: number) => `calc(${v}*var(--u))`;

  // start typing the first story once the picker is on screen
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const s = tabs[tab].options[opt] ?? tabs[tab].options[0];
  const [na, nb] = useTypeIn(s.happened, s.responds, `${tab}-${opt}`, seen);
  const typingA = seen && na < s.happened.length;
  const typingB = seen && !typingA && nb < s.responds.length;

  return (
    <>
      <div ref={ref} className="os-picker" style={{ left: u(l.box.x), top: u(l.box.top), width: u(l.box.w) }}>
        <div className="os-tabs" role="tablist">
          {tabs.map((t, i) => (
            <button
              key={t.tab}
              type="button"
              role="tab"
              aria-selected={i === tab}
              className={`os-tab${i === tab ? " is-on" : ""}`}
              onClick={() => {
                setTab(i);
                setOpt(0);
              }}
            >
              {t.tab}
            </button>
          ))}
        </div>
        <div className="os-chips" role="tabpanel">
          {tabs[tab].options.map((o, i) => (
            <button key={o.label} type="button" aria-pressed={i === opt} className={`os-chip${i === opt ? " is-on" : ""}`} onClick={() => setOpt(i)}>
              {i === opt && <i className="os-dot" aria-hidden="true" />}
              {o.label}
            </button>
          ))}
        </div>
      </div>
      <Text l={l.notListed} text={labels.notListed} />
      <div aria-live="polite">
        <Text l={l.happenedLabel} as="h3" text={labels.happened} />
        <p className={textClass(l.happened, "os-typed")} style={textStyle(l.happened)}>
          <Typed text={s.happened} shown={seen ? na : 0} typing={typingA} />
        </p>
        <Text l={l.respondsLabel} as="h3" text={labels.responds} />
        <p className={textClass(l.responds, "os-typed")} style={textStyle(l.responds)}>
          <Typed text={s.responds} shown={seen ? nb : 0} typing={typingB} />
        </p>
      </div>
    </>
  );
}
