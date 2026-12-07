"use client";

import { useId, useState, type CSSProperties } from "react";
import { RichText } from "../../RichText";
import "./module-list.css";

type Row = { number: string; title: string; body: string; tags: string[]; open?: boolean };
type Box = { x: number; top: number; w: number; rowH: number; openH: number; gap: number };

/**
 * The instinct module list: an accordion. Click (or Enter/Space on) a row to open it; the open
 * one closes, so the list keeps its height inside the card artwork. Copy: ./content.ts
 * (product.rows). Box and row sizes: ./layout.ts (product.moduleList).
 */
export function ModuleList({ rows, box }: { rows: Row[]; box: Box }) {
  const first = Math.max(0, rows.findIndex((r) => r.open));
  const [open, setOpen] = useState(first);
  const id = useId();
  const u = (v: number) => `calc(${v}*var(--u))`;

  return (
    <div
      className="hrm-list"
      style={
        {
          left: u(box.x),
          top: u(box.top),
          width: u(box.w),
          gap: u(box.gap),
          "--row-h": u(box.rowH),
          "--open-h": u(box.openH),
        } as CSSProperties
      }
    >
      {rows.map((row, i) => {
        const isOpen = i === open;
        return (
          <div key={i} className={`hrm-row${isOpen ? " is-open" : ""}`}>
            <button
              type="button"
              className="hrm-head"
              aria-expanded={isOpen}
              aria-controls={`${id}-${i}`}
              onClick={() => setOpen(i)}
            >
              <span className="hrm-num">{row.number}</span>
              <span className="hrm-title">
                <RichText text={row.title} />
              </span>
              <span className="hrm-icon" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
            <p id={`${id}-${i}`} className="hrm-body" aria-hidden={!isOpen}>
              <RichText text={row.body} />
            </p>
            <span className="hrm-tags">
              {row.tags.map((t, k) => (
                <span key={k} className="hrm-tag">
                  <RichText text={t} />
                </span>
              ))}
            </span>
          </div>
        );
      })}
    </div>
  );
}
