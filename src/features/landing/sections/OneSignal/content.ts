/**
 * "One signal" copy. Paragraphs wrap to their column.
 * Markup: **bold**, [[highlight]] (lime), "\n" for a line break (see RichText.tsx).
 */

export type Scenario = {
  /** chip label */
  label: string;
  /** "What happened": keep to about 130 characters (three lines) */
  happened: string;
  /** "What ve one responds": keep to about 110 characters (three lines) */
  responds: string;
};

export const oneSignalContent = {
  eyebrow: "ONE SIGNAL",
  tag: "[ Seen by **THE CISO** ]",
  title: "[[< 5mins]] leak signal to tailored human defence.",
  intro: "A secure space shaped around your business",

  /**
   * The picker on the left: tabs, each with its chips (up to 6, two rows). Clicking a chip types
   * its story into "What happened" / "What ve one responds". The first chip of the first tab is
   * shown first.
   */
  picker: [
    {
      tab: "ROLE",
      options: [
        {
          label: "CISO",
          happened: "Someone used a supplier’s leaked login and a copy of your CFO’s voice to call finance and ask for an urgent payment change.",
          responds: "Joins the three warnings into one incident, takes down the fake website & prepares finance to spot the call.",
        },
        {
          label: "CEO & Board",
          happened: "A deepfake video of your CEO appeared on a fake investor page, promising early access to a share offer.",
          responds: "Flags the clone within minutes, takes the page down & briefs the board before the press calls.",
        },
        {
          label: "Awareness lead",
          happened: "Twelve new joiners in sales clicked a fake HR onboarding link sent over WhatsApp in their first week.",
          responds: "Sends each of them a two-minute drill on that exact lure & adjusts their training path.",
        },
        {
          label: "SOC analyst",
          happened: "A burst of MFA push requests hit four finance accounts at 2am, from a login leaked on a forum that morning.",
          responds: "Links the leak to the pushes, locks the accounts & hands you one ticket with the full story.",
        },
        {
          label: "Compliance & GRC",
          happened: "An auditor asked for evidence that staff can spot voice fraud, a week before your certification review.",
          responds: "Exports per-team simulation results mapped to your controls, ready for the audit pack.",
        },
        {
          label: "MSP",
          happened: "Three of your clients were hit by the same fake invoice campaign, each sent from a lookalike domain.",
          responds: "Spots the shared pattern across tenants & blocks the domains for every client at once.",
        },
      ] as Scenario[],
    },
    {
      tab: "INDUSTRY",
      options: [
        {
          label: "Finance",
          happened: "A cloned voice of a regional director asked a branch to release funds for a client marked as urgent.",
          responds: "Matches the voice to known fraud patterns, halts the request & alerts the branch in real time.",
        },
        {
          label: "Healthcare",
          happened: "Staff got texts from a fake IT desk asking them to re-enter their login to keep patient records access.",
          responds: "Takes the smishing site down, resets exposed logins & runs a quick drill for the affected wards.",
        },
        {
          label: "Retail",
          happened: "A lookalike store page ran ads with your logo, collecting card details for a flash sale that never existed.",
          responds: "Reports the ads, takes the store down & warns customers through your own channels.",
        },
        {
          label: "Manufacturing",
          happened: "A supplier’s hacked mailbox sent new bank details for a large parts order to your accounts team.",
          responds: "Flags the change against the supplier’s history & routes it for a callback before payment.",
        },
        {
          label: "Public sector",
          happened: "A fake council portal asked residents to pay an overdue tax bill through an unfamiliar link.",
          responds: "Takes the portal down, publishes a warning & trains front-desk staff on the scam.",
        },
        {
          label: "Tech & SaaS",
          happened: "An engineer’s access token turned up in a public code repo, two days after a fake recruiter call.",
          responds: "Revokes the token, ties it to the recruiter lure & coaches the team on that playbook.",
        },
      ] as Scenario[],
    },
    {
      tab: "USE CASES",
      options: [
        {
          label: "Exec impersonation",
          happened: "Fake profiles of your CFO started messaging new finance hires on LinkedIn and WhatsApp.",
          responds: "Takes the profiles down & warns the people they contacted, before any money moves.",
        },
        {
          label: "Credential leak",
          happened: "Two hundred staff logins showed up in a dark-web dump, many still reused on work accounts.",
          responds: "Forces resets for live matches & ranks who needs training first by their risk score.",
        },
        {
          label: "Deepfake voice",
          happened: "A voice call that sounded exactly like your CEO asked IT to reset a board member’s password.",
          responds: "Spots the synthetic voice, blocks the reset & sends IT a spot-the-deepfake drill.",
        },
        {
          label: "Vendor fraud",
          happened: "An invoice from a real supplier arrived with one changed digit in the bank account number.",
          responds: "Catches the mismatch, pauses the payment & checks with the supplier on a known number.",
        },
        {
          label: "Brand abuse",
          happened: "A fake support account replied to your customers on X, sending them to a login page.",
          responds: "Has the account removed & points customers back to your verified channels.",
        },
      ] as Scenario[],
    },
  ],
  notListed: "Not listed? Shape it around yours →",
  happenedLabel: "WHAT HAPPENED",
  respondsLabel: "WHAT VE ONE RESPONDS",

  /** the three rows on the right; they type in one by one while the section holds still */
  benefits: [
    "Human risk score by person, role & department",
    "Adaptive awareness training + LMS",
    "Human risk score by person, role & department",
  ],
  /** Set `href` to make the button a link (empty = not clickable, as now). */
  button: { label: "FREE brand risk scan", href: "" },
};
