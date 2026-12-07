import { span, text } from "../../Text";

/** How far the note block under the heading (text, guide lines, corner squares) sits below the design, in design units. */
const NOTE_DOWN = 100;
/** How far the label and heading sit below the design, in design units. */
const HEAD_DOWN = 100;

/**
 * Where the pinned copy sits, in design units from the top of the page (the pinned layer
 * covers the whole page and the engine slides it so this block stays in view).
 */
export const shiftLayout = {
  eyebrow: text({
    font: "funnel",
    size: 23.71,
    ls: 0.144,
    top: 1560.2 + HEAD_DOWN,
    align: "left",
    x: 99.7,
    color: "rgba(255,255,255,.7)",
  }),
  tag: span({
    font: "funnel",
    size: 24.15,
    ls: 0.03,
    gap: 19.8,
    color: "#C7FF00",
  }),
  heading: text({
    font: "funnel",
    size: 71.97,
    ls: -0.037,
    lh: 80.13,
    top: 1623.9 + HEAD_DOWN,
    align: "left",
    x: 99.4,
    width: 857.1,
  }),
  /** moves the note block (text + guide lines + corner squares) down, in design units */
  guidesDown: NOTE_DOWN,
  /** how much further down the video stage runs before the Platform section (shrinks the dark gap), design units */
  stageExtend: 130,
  /** how bright the heading is before it fills in */
  headingDim: 0.3,
  note: text({
    font: "nohemi",
    size: 17.78,
    ls: 0.056,
    lh: 26,
    top: 2252.1 + NOTE_DOWN,
    align: "left",
    x: 130.1,
    width: 734.5,
    opacity: 0.8,
  }),
};
