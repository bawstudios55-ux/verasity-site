import { Section } from "../../Section";
import { CtaButton } from "@/components/ui/CtaButton/CtaButton";
import { Follow, Text, TextLayer, placeStyle, type Place } from "../../Text";
import { solutionsContent as c } from "./content";
import { solutionsLayout as l } from "./layout";
import "./solutions.css";

function Button({ l: box, label, href }: { l: Place; label: string; href: string }) {
  return <CtaButton label={label} href={href || undefined} tone="spectrum" variant="line" cubes arrow style={placeStyle(box)} />;
}

/**
 * Coming soon: the "Creators & Individuals" and "Email Security Analytics" cards.
 * Copy: ./content.ts. Positions: ./layout.ts. Cards and pictures: the artwork (solutions.svg). Buttons: <CtaButton>.
 * The `art` names are the artwork layers the scroll animations open; the text follows them.
 */
export function Solutions() {
  const p = c.personal;
  const e = c.email;
  return (
    <Section name="solutions" top={6311} bottom={7599}>
      <TextLayer>
        <Text l={l.label} as="h2" text={c.label} />
        <Follow art="Frame 1000003630_2">
          <Text l={l.personal.tag} as="span" text={p.tag} className="solutions-gradient" />
        </Follow>
        <Follow art="Group 2147236590">
          <Text l={l.personal.badge} as="span" text={p.badge} />
          <Text l={l.personal.title} as="h3" text={p.title} />
          <Text l={l.personal.body} text={p.body} />
          <Button l={l.personal.button} {...p.button} />
        </Follow>
        <Follow art="Group 2147236610">
          <Text l={l.email.title} as="h3" text={e.title} />
          <Text l={l.email.body} text={e.body} />
          <Button l={l.email.button} {...e.button} />
        </Follow>
        <Button l={l.explore} {...c.explore} />
      </TextLayer>
    </Section>
  );
}
