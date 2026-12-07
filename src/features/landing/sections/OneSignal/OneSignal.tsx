import { Section } from "../../Section";
import { CtaButton } from "@/components/ui/CtaButton/CtaButton";
import { Follow, Span, Text, TextLayer, placeStyle } from "../../Text";
import { oneSignalContent as c } from "./content";
import { oneSignalLayout as l } from "./layout";
import { Picker } from "./Picker";

/**
 * One signal: "< 5mins leak signal to tailored human defence.", the picker (role / industry /
 * use case) with its typed incident story, and the photo panel. The section holds still while
 * you scroll through it (engine/oneSignalPin.js): the rows on the right type in and the progress
 * runs 0 -> 100 %. Copy: ./content.ts. Positions: ./layout.ts. Panels, photo, button shape: one-signal.svg.
 */
export function OneSignal() {
  return (
    <Section name="one-signal" top={7599} bottom={9091}>
      <TextLayer>
        <Text l={l.eyebrow} text={c.eyebrow}>
          <Span l={l.tag} text={c.tag} />
        </Text>
        <Text l={l.title} as="h2" text={c.title} />
        <Text l={l.intro} text={c.intro} />
        <Picker
          tabs={c.picker}
          layout={{ box: l.picker, notListed: l.notListed, happenedLabel: l.happenedLabel, happened: l.happened, respondsLabel: l.respondsLabel, responds: l.responds }}
          labels={{ notListed: c.notListed, happened: c.happenedLabel, responds: c.respondsLabel }}
        />
        {c.benefits.map(
          (t, i) =>
            l.benefits[i] && (
              <div key={i} className="follow" data-pin-type={i}>
                <Text l={l.benefits[i]} text={t} chars />
              </div>
            ),
        )}
        <Follow art="50 % completed">
          <Text l={l.progress} as="span" text={"0 % COMPLETED"} data-progress="% COMPLETED" />
        </Follow>
        <CtaButton label={c.button.label} href={c.button.href || undefined} tone="lime" variant="line" cubes arrow style={placeStyle(l.button)} />
      </TextLayer>
    </Section>
  );
}
