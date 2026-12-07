/**
 * "Our customers" copy. Edit freely: the intro and quotes wrap to their column.
 * Markup: **bold**, [[highlight]], "\n" for a line break (see RichText.tsx).
 */
export const customersContent = {
  eyebrow: "OUR CUSTOMERS",
  tag: "[ Verified Outcomes ]",
  title: "See results. Understand the experience",
  intro:
    "From regulated banking groups to global multi-tenant MSSPs, security leaders unify human and digital protection with calm speed.",
  /**
   * The carousel cards (one dot each). The middle card is the one in focus; it moves on by itself.
   * stat and statLabel are optional.
   */
  cards: [
    {
      stat: "69%",
      statLabel: "REDUCTION IN HIGH-RISK\nSIMULATION CLICKS",
      quote:
        "“We moved from quarterly email phishing tests to multi-channel voice and deepfake drills in three weeks. Our compliance auditors got live departmental evidence - and finance staff caught two real impersonation attempts in month one.”",
      name: "Head of Governance, Risk & Compliance",
      org: "Regional Banking Group - 6,500 employees",
    },
    {
      stat: "4 min",
      statLabel: "FROM LEAKED LOGIN\nTO LOCKED ACCOUNT",
      quote:
        "“A supplier’s credentials surfaced on a forum at 2am. By the time our SOC lead logged in, the accounts were locked and the finance team already had a briefing on the follow-up call.”",
      name: "Chief Information Security Officer",
      org: "Global Logistics Group - 12,000 employees",
    },
    {
      stat: "3x",
      statLabel: "FASTER DEEPFAKE\nREPORTING BY STAFF",
      quote:
        "“Our people now flag cloned voices on their own. The drills feel like the real thing, and the risk score finally tells the board which teams need help first.”",
      name: "Head of Security Awareness",
      org: "National Insurer - 8,200 employees",
    },
    {
      stat: "40+",
      statLabel: "CLIENT TENANTS\nRUN FROM ONE CONSOLE",
      quote:
        "“We protect every client from one place. When one tenant sees a lookalike domain, the block goes out to all of them before the next invoice lands.”",
      name: "Managing Director, Security Services",
      org: "Multi-tenant MSSP - 40+ clients",
    },
    {
      stat: "92%",
      statLabel: "OF FAKE SITES TAKEN\nDOWN WITHIN A DAY",
      quote:
        "“Fake portals used to stay up for weeks. Now they are gone before most residents ever see them, and our front desk knows exactly what to tell callers.”",
      name: "Head of Digital Services",
      org: "Public Sector Body - 3,400 employees",
    },
    {
      stat: "57%",
      statLabel: "FEWER CREDENTIAL\nRESETS AFTER DRILLS",
      quote:
        "“The training adapts to each person. Engineers get recruiter lures, finance gets invoice fraud, and the numbers have dropped every month since we started.”",
      name: "VP Information Security",
      org: "SaaS Scale-up - 1,900 employees",
    },
  ] as { stat?: string; statLabel?: string; quote: string; name: string; org: string }[],
};
