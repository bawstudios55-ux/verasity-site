import { Section } from "../../Section";
import { Span, Text, TextLayer } from "../../Text";
import { Carousel } from "./Carousel";
import { customersContent as c } from "./content";
import { customersLayout as l } from "./layout";
import "./customers.css";

/**
 * Our customers: "See results. Understand the experience" with the customer cards as an
 * auto-sliding carousel. Copy: ./content.ts. Positions: ./layout.ts. Card art: ./cardArt.ts.
 */
export function Customers() {
  return (
    <Section name="customers" top={9091} bottom={10620}>
      <TextLayer>
        <Text l={l.eyebrow} text={c.eyebrow}>
          <Span l={l.tag} text={c.tag} />
        </Text>
        <Text l={l.title} as="h2" text={c.title} />
        <Text l={l.intro} text={c.intro} />
        <Carousel cards={c.cards} />
      </TextLayer>
    </Section>
  );
}
