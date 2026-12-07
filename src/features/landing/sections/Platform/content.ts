/**
 * "Verasity platform" copy: the intro, the instinct product card with its module list, and the
 * CFO voice-clone case study on the left.
 * Markup: **bold**, [[highlight]], "\n" for a line break (see RichText.tsx).
 * Row and tag pill shapes are part of the artwork, so keep those labels about the same length.
 * Buttons are <CtaButton>s (src/components/ui/CtaButton): set `href` to make one a link.
 */
export const platformContent = {
  eyebrow: "VERASITY PLATFORM",
  title: "Detect. Understand. Act.",
  intro: "Start with the capability you need.\nExpand inside the same platform as your programme grows.",
  /** the glass box on the photo; it types itself in as you scroll */
  stat: { value: "+41%", label: "Verification reflex\nin **30 days**" },
  caseStudy: {
    title: "CFO Voice Clone - & -\nWire Verification",
    duration: "4 min 15 sec",
    steps: ["-[ Spotting 3-second voice\nsynthesis cues ]", "-[ Dual-channel finance\ncallback protocol ]", "-[ Interactive 2-question\ndecision drill ]"],
    /** buttons under the steps; set href to link them */
    formats: [
      { label: "LIVE CALL SIMULATION", href: "" },
      { label: "AVATAR VIDEO", href: "" },
    ],
  },
  product: {
    tag: "instinct",
    title: "Human Risk Management",
    lead: "Turn your people from largest exposure into an\n**active human shield.**",
    modules: "6 Modules",
    body: "Multi-channel simulations, world-first synthetic voice and deepfake testing, adaptive human risk scoring, and an AI LMS that builds custom courses from a single prompt in under five minutes.",
    /** module rows: click one to open it (one is open at a time). `open` marks the one open at first. */
    rows: [
      {
        number: "01",
        title: "HRM Overview",
        body: "One live view of human risk across the organisation: autopilot campaigns and telemetry from every channel, rolled into a single score.",
        tags: ["AUTOPILOT", "TELEMETRY"],
      },
      {
        number: "02",
        title: "Security awareness & training",
        body: "Training that adapts to each person's risk profile, with GRC-ready reporting mapped to the frameworks you are audited against.",
        tags: ["ADAPTIVE", "GRC READY"],
      },
      {
        number: "03",
        title: "Phishing & social engineering simulations",
        body: "Realistic phishing, smishing and vishing across email, SMS and WhatsApp, timed and targeted the way real attacks unfold.",
        tags: ["MULTI-CHANNEL", "WHATASPP / SMS"],
      },
      {
        number: "04",
        title: "Deepfake Simulation",
        body: "Industry-first synthetic voice agent and executive video deepfake simulations paired with interactive spot-the-deepfake games.",
        tags: ["WORLD’S FIRST", "AI-VOICE & VIDEO"],
        open: true,
      },
    ] as { number: string; title: string; body: string; tags: string[]; open?: boolean }[],
  },
  buttons: {
    scan: { label: "Try Free Human Risk scan", href: "" },
    add: { label: "Add **instinct** to Stack", href: "" },
  },
};
