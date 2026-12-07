import type { CSSProperties } from "react";
import { RichText } from "../../RichText";
import { Section } from "../../Section";
import { CtaButton } from "@/components/ui/CtaButton/CtaButton";
import { Follow, Text, TextLayer, placeStyle, textClass, textStyle } from "../../Text";
import { platformContent as c } from "./content";
import { ModuleList } from "./ModuleList";
import { platformLayout as l } from "./layout";
import { shiftLayout } from "../Shift/layout";
import "./platform.css";

/**
 * Verasity platform: "Detect. Understand. Act.", the instinct (Human Risk Management) card,
 * the +41% stat and the CFO voice-clone case study.
 * Copy: ./content.ts. Positions: ./layout.ts. Card, photo, rows, pills: the artwork (platform.svg).
 * The `art` names are the artwork layers the scroll animations open; the text follows them.
 */
export function Platform() {
  const p = c.product;
  const cs = c.caseStudy;
  return (
    <Section name="platform" top={4613} bottom={6311}>
      {/* the Shift guide line carries on below the video and fades out above the "Verasity platform" line */}
      <div className="platform-bleed" style={{ "--from": 4593 + shiftLayout.stageExtend - 4613 } as CSSProperties} />
      <TextLayer>
        <Text l={l.eyebrow} as="span" text={c.eyebrow} />
        <Text l={l.title} as="h2" text={c.title} />
        <Text l={l.intro} text={c.intro} />

        <Follow art="Frame 1000003588_n">
          <div className="follow" data-typer="platform-stat">
            <Text l={l.stat.value} as="span" text={c.stat.value} chars />
            <Text l={l.stat.label} as="span" text={c.stat.label} chars />
          </div>
        </Follow>

        <Text l={l.caseStudy.title} as="h3" text={cs.title} />
        {/* types itself in once when it scrolls into view (engine/typeOnView.js) */}
        <div className="follow" data-type-on-view>
          <Text l={l.caseStudy.duration} as="span" text={cs.duration} chars />
          <ul className={textClass(l.caseStudy.steps, "platform-steps")} style={{ ...textStyle(l.caseStudy.steps), "--step-gap": `calc(${l.caseStudy.stepGap}*var(--u))` } as CSSProperties}>
            {cs.steps.map((s, i) => (
              <li key={i}>
                <RichText text={s} chars />
              </li>
            ))}
          </ul>
        </div>
        {cs.formats.map((f, i) => {
          const pl = l.caseStudy.formats[i];
          return pl && <CtaButton key={i} label={f.label} href={f.href || undefined} tone="lime" variant="outline" size="sm" caps style={placeStyle(pl)} />;
        })}

        <Follow art="Frame 1000003630">
          <Text l={l.product.tag} as="span" text={p.tag} />
        </Follow>
        <Follow art="Frame 1000003647">
          <Text l={l.product.title} as="h3" text={p.title} />
          <Text l={l.product.lead} text={p.lead} />
          <Text l={l.product.modules} as="span" text={p.modules} />
          <Text l={l.product.body} text={p.body} />
          <ModuleList rows={p.rows} box={l.product.moduleList} />
        </Follow>

        <CtaButton label={c.buttons.scan.label} href={c.buttons.scan.href || undefined} tone="neutral" variant="line" size="lg" cubes style={placeStyle(l.buttons.scan)} />
        <CtaButton label={c.buttons.add.label} href={c.buttons.add.href || undefined} tone="orange" variant="line" size="lg" cubes arrow className="f-funnel" style={placeStyle(l.buttons.add)} />
      </TextLayer>
    </Section>
  );
}
