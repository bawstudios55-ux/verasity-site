/**
 * "The shift" copy, shown pinned over the podium video while the Shift section scrolls by.
 * Markup: **bold**, [[highlight]], "\n" for a line break (see RichText.tsx).
 */
export const shiftContent = {
  eyebrow: "THE SHIFT",
  tag: "[ See how verasity connects risk ]",
  /** fills from grey to white as you scroll through the section */
  heading: "The attack surface has changed from one channel to an entire ecosystem.",
  note: "Cyber risk no longer stays inside systems and infrastructure. It moves through people, identities, brands and the channels connecting them, while the signals that reveal it often stay disconnected.",
  /**
   * The channel tags that build up on the right, top to bottom.
   * icon: one of email, identity, executives, brand, voice, sms, qr.
   */
  tags: [
    { icon: "email", label: "EMAIL" },
    { icon: "sms", label: "SMS" },
    { icon: "voice", label: "VOICE" },
    { icon: "qr", label: "QR CODE" },
    { icon: "identity", label: "IDENTITY" },
    { icon: "brand", label: "BRAND" },
  ],
};
