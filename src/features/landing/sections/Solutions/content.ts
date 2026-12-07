/**
 * "Coming soon" solutions copy: the personal-brand card and the email card.
 * Markup: **bold**, [[highlight]], "\n" for a line break (see RichText.tsx).
 * Buttons are <CtaButton>s (src/components/ui/CtaButton): set `href` to make one a link.
 */
export const solutionsContent = {
  label: "COMING SOON",
  personal: {
    tag: "personal",
    badge: "READY IN **3 MONTHS**",
    title: "Creators - & -\nIndividuals",
    body: "Self- serve personal brand sentiment, demographic mention analytics, and impersonation alerts across X, Instagram, TikTok, Reddit, & Telegram.",
    button: { label: "Join Waitlist", href: "" },
  },
  email: {
    title: "Email Security\nAnalytics",
    body: "AI-driven preventative email defense trained directly on real workforce behavioral telemetry - stopping advanced social engineering before it ever reaches the inbox.",
    button: { label: "Join Waitlist", href: "" },
  },
  /** the button under the cards; [[one]] is drawn in the brand gradient */
  explore: { label: "Explore ve [[one]] platform", href: "" },
};
