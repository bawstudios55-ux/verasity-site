import { readArtwork } from "#landing-artwork";
import type { ReactNode } from "react";

/** Height of the whole design, in design units (the page is 1920 wide). */
export const PAGE_H = 11358;

type SectionProps = {
  /** Artwork file: public/landing/sections/<name>.svg */
  name: string;
  /** Where the section sits in the design, in design units from the top of the page. */
  top: number;
  bottom: number;
  children?: ReactNode;
};

/**
 * One block of the landing page. It is placed where the design has it and scales with the
 * page width, like the rest of the landing. Inside it, use the `--u` CSS variable (one design
 * unit) for sizes and positions, measured from the section's top-left corner.
 */
export function Section({ name, top, bottom, children }: SectionProps) {
  const percent = (value: number) => `${(100 * value) / PAGE_H}%`;
  return (
    <section className="landing-section" data-section={name} style={{ top: percent(top), height: percent(bottom - top) }}>
      {/* React never touches the artwork after this: the animation engine owns it. */}
      <div
        className="landing-art"
        data-artwork={name}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: readArtwork(name) }}
      />
      {children}
    </section>
  );
}
