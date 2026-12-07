import { CtaButton } from "@/components/ui/CtaButton/CtaButton";
import { Section } from "../../Section";
import { placeStyle, Span, Text, TextLayer } from "../../Text";
import { trustContent as c } from "./content";
import { trustLayout as l } from "./layout";

/**
 * Trust & governance: "Built for regulated global oversight" with the ISO badges.
 * Copy: ./content.ts. Positions: ./layout.ts. Badges: the artwork (trust.svg), moved by
 * engine/trustCarousel.js. The body types itself in when it comes into view (engine/typeOnView.js).
 */
export function Trust() {
  return (
    <Section name="trust" top={10620} bottom={11358}>
      <TextLayer>
        <Text l={l.eyebrow} text={c.eyebrow}>
          <Span l={l.tag} text={c.tag} />
        </Text>
        <Text l={l.title} as="h2" text={c.title} />
        <div className="follow" data-type-on-view data-type-speed="8">
          <Text l={l.body} text={c.body} chars />
        </div>
        <CtaButton label={c.button.label} href={c.button.href || undefined} tone="lime" variant="line" cubes arrow style={placeStyle(l.button)} />
      </TextLayer>
    </Section>
  );
}
