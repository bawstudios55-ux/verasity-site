import { place, text } from "../../Text";

/** Where each piece of copy and each button (place: box + label size) sits (design units from the top of the section; measured from the design). */
export const solutionsLayout = {
  label: text({ font: "funnel", size: 16.95, ls: 0.238, top: 90.9, align: "center", x: 959.7, shadow: [0, 4, 24, "#AFE103"] }),
  personal: {
    tag: text({ font: "funnel", size: 22.98, ls: 0.036, top: 209.6, align: "left", x: 182.5, bold: true }),
    badge: text({ font: "nohemi", size: 11.92, ls: 0.174, top: 500.2, align: "left", x: 145.7, opacity: 0.8 }),
    title: text({ font: "funnel", size: 72, ls: -0.039, lh: 68.94, top: 566.6, align: "left", x: 144.3, shadow: [0, 4, 4, "rgba(255,0,0,.25)"] }),
    body: text({ font: "nohemi", size: 19.88, ls: 0.048, lh: 28.98, top: 728, align: "left", x: 144.3, width: 553.1 }),
    button: place({ x: 144, top: 852, w: 268, h: 70, size: 21.86 }),
  },
  email: {
    title: text({ font: "funnel", size: 68.94, ls: -0.004, lh: 69, top: 300.9, align: "right", x: 1770.8, bold: true, shadow: [0, 4, 4, "rgba(255,0,0,.25)"] }),
    body: text({ font: "nohemi", size: 19.74, ls: 0.048, lh: 26, top: 462.5, align: "right", x: 1768.1, width: 587.4, opacity: 0.5 }),
    button: place({ x: 1498, top: 570, w: 268, h: 70, size: 21.86 }),
  },
  explore: place({ x: 759, top: 1120.5, w: 397, h: 70, size: 21.97 }),
};
