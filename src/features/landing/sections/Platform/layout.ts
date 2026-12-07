import { place, text } from "../../Text";

const pill = (x: number, top: number) => text({ font: "nohemi", size: 11.92, ls: 0.17, top, align: "left", x, opacity: 0.8 });

/** Where each piece of copy sits (design units from the top of the section; measured from the design). */
export const platformLayout = {
  eyebrow: text({ font: "funnel", size: 23.83, ls: 0.14, top: 168.2, align: "center", x: 966.1, opacity: 0.7 }),
  title: text({ font: "funnel", size: 68.16, ls: 0.012, top: 241, align: "center", x: 962.1 }),
  intro: text({ font: "nohemi", size: 23.86, ls: 0.044, lh: 32.04, top: 325.3, align: "center", x: 960.5, opacity: 0.7 }),
  stat: {
    value: text({ font: "nohemi", size: 49.05, ls: 0.08, top: 1028.8, align: "left", x: 383.9, bold: true, color: "#C6FF01" }),
    label: text({ font: "nohemi", size: 15.91, ls: 0.062, lh: 21, top: 1095, align: "left", x: 383.1 }),
  },
  caseStudy: {
    title: text({ font: "nohemi", size: 31.79, ls: 0.019, lh: 38.01, top: 1252.1, align: "left", x: 91.2, shadow: [0, 4, 4, "rgba(255,0,0,.25)"] }),
    duration: text({ font: "mono", size: 16.63, ls: -0.034, top: 1361.4, align: "left", x: 91, bold: true, color: "#C6FF01" }),
    /** lines 17 apart, items 27 apart */
    steps: text({ font: "mono", size: 16.2, ls: -0.01, lh: 17, top: 1387.2, align: "left", x: 91.2, bold: true, opacity: 0.67 }),
    stepGap: 10,
    /** format buttons (CtaButton): box and label size */
    formats: [place({ x: 380, top: 1416.5, w: 200, h: 42.2, size: 11.92 }), place({ x: 443, top: 1466.8, w: 137, h: 42.2, size: 11.92 })],
  },
  product: {
    tag: text({ font: "funnel", size: 23.18, ls: 0.031, top: 530.3, align: "left", x: 739.6, bold: true, color: "#FF5A1F" }),
    title: text({ font: "funnel", size: 68.97, ls: -0.001, top: 617.9, align: "left", x: 700.1, bold: true, shadow: [0, 4, 4, "rgba(255,0,0,.25)"] }),
    lead: text({
      font: "nohemi", size: 31.58, ls: 0.019, lh: 37.4, top: 702.5, align: "left", x: 698.3,
      shadow: [0, 4, 4, "rgba(255,0,0,.25)"], strong: { size: 30.2, ls: 0.053 },
    }),
    modules: text({ font: "nohemi", size: 21.86, ls: 0.067, top: 626.5, align: "left", x: 1649.1, opacity: 0.6 }),
    body: text({ font: "nohemi", size: 19.74, ls: 0.049, lh: 26, top: 802.5, align: "left", x: 698.2, width: 804.6, opacity: 0.5 }),
    /** the module list (an accordion, see ModuleList.tsx): its box, row heights and gap */
    moduleList: { x: 698, top: 951, w: 1122, rowH: 81, openH: 189, gap: 18 },
  },
  /** call-to-action buttons (CtaButton): box and label size */
  buttons: {
    scan: place({ x: 702, top: 1553.5, w: 531, h: 67, size: 21.87 }),
    add: place({ x: 1287, top: 1553.5, w: 531, h: 67, size: 23.39 }),
  },
};
