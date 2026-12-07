import { place, span, text } from "../../Text";

/** Where each piece of copy sits (design units from the top of the section; measured from the design). */
export const oneSignalLayout = {
  /** eyebrow label + tag, centred together as one row */
  eyebrow: text({ font: "funnel", size: 23.83, ls: 0.139, top: 217.2, align: "center", x: 960.2 }),
  tag: span({ font: "funnel", size: 24.12, ls: 0.023, gap: 19.8, color: "#C7FF00" }),
  title: text({ font: "funnel", size: 68.97, ls: -0.013, top: 269.9, align: "center", x: 960.7, shadow: [0, 4, 4, "rgba(255,0,0,.25)"] }),
  intro: text({ font: "funnel", size: 24, ls: 0.015, top: 367, align: "center", x: 960.4, opacity: 0.6 }),
  /** the tabs + chips block (Picker.tsx): its top-left corner and width */
  picker: { x: 127.5, top: 521.5, w: 720 },
  notListed: text({ font: "nohemi", size: 19.08, ls: 0.07, top: 741.9, align: "left", x: 127.7, bold: true, color: "#636363" }),
  happenedLabel: text({ font: "mono", size: 16.35, ls: 0.277, top: 833, align: "left", x: 151.2, bold: true, color: "#FF5A1F" }),
  happened: text({ font: "nohemi", size: 23.69, ls: 0.049, lh: 32.02, top: 857.9, align: "left", x: 151.3, width: 585.4, opacity: 0.72 }),
  respondsLabel: text({ font: "mono", size: 16.57, ls: 0.266, top: 1002.9, align: "left", x: 151.2, bold: true, color: "#C6FF01" }),
  responds: text({ font: "funnel", size: 40, ls: -0.022, lh: 45, top: 1029, align: "left", x: 151.1, width: 683 }),
  benefits: [
    text({ font: "nohemi", size: 15.41, ls: 0.085, top: 604.5, align: "left", x: 965.5, opacity: 0.8 }),
    text({ font: "nohemi", size: 15.41, ls: 0.086, top: 670.4, align: "left", x: 965.4, opacity: 0.8 }),
    text({ font: "nohemi", size: 15.41, ls: 0.085, top: 736.3, align: "left", x: 965.5, opacity: 0.8 }),
  ],
  progress: text({ font: "nohemi", size: 16.12, ls: 0.041, top: 1066.1, align: "left", x: 1296 }),
  button: place({ x: 781, top: 1303.5, w: 360, h: 70, size: 21.85 }),
};
