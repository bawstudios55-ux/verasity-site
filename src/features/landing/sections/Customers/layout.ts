import { span, text } from "../../Text";

/** How far the heading is raised from the design, to close the gap above (design units). */
const UP = 170;

/** Where each piece of copy sits (design units from the top of the section; measured from the design). */
export const customersLayout = {
  /** eyebrow label + tag, centred together as one row */
  eyebrow: text({ font: "funnel", size: 23.86, ls: 0.137, top: 229.1 - UP, align: "center", x: 959.7 }),
  tag: span({ font: "nohemi", size: 23.79, ls: 0.039, gap: 22.5 }),
  title: text({ font: "funnel", size: 68.94, ls: -0.014, top: 301.9 - UP, align: "center", x: 959.7, shadow: [0, 4, 4, "rgba(255,0,0,.25)"] }),
  intro: text({ font: "funnel", size: 22.99, ls: 0.035, lh: 33, top: 394.6 - UP, align: "center", x: 961, width: 981.1, opacity: 0.6 }),
  /** the middle card as the design has it (card top = 540); the carousel moves and scales the whole row */
  card: {
    stat: text({ font: "funnel", size: 67.62, ls: 0.068, top: 810.5, align: "left", x: 583.5, bold: true, color: "#C7FF00" }),
    statLabel: text({ font: "mono", size: 18.67, ls: 0.071, lh: 22.04, top: 888.1, align: "left", x: 582.1, bold: true, color: "#C7FF00" }),
    quote: text({ font: "nohemi", size: 19.89, ls: 0.045, lh: 29.01, top: 956, align: "left", x: 582.2, width: 516.7, opacity: 0.85 }),
    name: text({ font: "nohemi", size: 23.71, ls: 0.06, top: 1159.6, align: "left", x: 582.2 }),
    org: text({ font: "nohemi", size: 15.89, ls: 0.067, top: 1198.6, align: "left", x: 582.3 }),
  },
  /** distance between two cards */
  cardStep: 896,
  /** the card row: where its top lands and how much it is scaled, so the section fits one window */
  row: { top: 330, scale: 0.75 },
  /** the slide dots under the cards */
  dots: { top: 898, size: 18.75, gap: 22.25 },
};
