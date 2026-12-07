import { place, span, text } from "../../Text";

/** Where each piece of copy sits (design units from the top of the section; measured from the design). */
export const trustLayout = {
  eyebrow: text({ font: "funnel", size: 23.86, ls: 0.141, top: 44.2, align: "left", x: 72.4 }),
  /** the tag runs on from the eyebrow label */
  tag: span({ font: "nohemi", size: 23.71, ls: 0.042, gap: 22.1 }),
  title: text({ font: "funnel", size: 71.98, ls: -0.035, lh: 69, top: 116.5, align: "left", x: 72.2, shadow: [0, 4, 4, "rgba(255,0,0,.25)"] }),
  body: text({ font: "funnel", size: 23.96, ls: 0.014, lh: 32.99, top: 286.5, align: "left", x: 72.1, width: 599.1, opacity: 0.6 }),
  /** the CTA button (its box) */
  button: place({ x: 72, top: 450, w: 360, h: 77, size: 21.84 }),
};
