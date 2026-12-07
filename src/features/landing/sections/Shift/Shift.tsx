import { Section } from "../../Section";
import { Follow, Span, Text } from "../../Text";
import { shiftContent as c } from "./content";
import { shiftLayout as l } from "./layout";

/**
 * The Shift: the scroll story told over the podium video. Its copy is shown in the pinned
 * layer of <ShiftStage/> (below); this section holds the artwork it scrolls over.
 */
export function Shift() {
  return <Section name="shift" top={1098} bottom={4613} />;
}

/**
 * The pinned copy: engine/podiumStory.js slides this layer (with the guide lines) so the text
 * holds still, and brings each piece in as you scroll. Copy: ./content.ts. Positions: ./layout.ts.
 */
function ShiftPinnedText() {
  return (
    <div id="shiftPin" className="shift-pin" data-section>
      <Follow art="shift-pin-0">
        <Text l={l.eyebrow} text={c.eyebrow}>
          <Span l={l.tag} text={c.tag} />
        </Text>
      </Follow>
      <Follow art="shift-pin-1">
        <Text l={{ ...l.heading, opacity: l.headingDim }} as="h2" text={c.heading} />
        <Text l={l.heading} as="p" text={c.heading} aria-hidden="true" data-sweep="shift" className="shift-sweep" />
      </Follow>
      <Follow art="shift-pin-5">
        <Text l={l.note} text={c.note} />
      </Follow>
    </div>
  );
}

/**
 * The video stage behind the Hero and the Shift. It stays pinned to the window while those
 * two sections scroll by (engine/podiumStory.js drives it), so it lives at the page level.
 */
export function ShiftStage() {
  return (
    <>
      {/* Hides the raw Shift artwork until the tags are laid out (removed by the engine). */}
      <div
        id="preCover"
        style={{
          position: "absolute",
          left: 0,
          width: "100%",
          top: "calc(1150 * min(100vw, 2560px) / 1920)",
          height: "calc(3443 * min(100vw, 2560px) / 1920)",
          background: "#0f0f0f",
          zIndex: 20,
          transition: "opacity .4s ease",
        }}
      />
      <div className="stage" id="stage">
        <div className="stage-in">
          <video id="storyVid" src="/landing/video/story.mp4" muted playsInline preload="auto" />
          <video id="podiumVid" src="/landing/video/podium.mp4" muted loop autoPlay playsInline preload="auto" />
          <div
            id="lshade"
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              width: 0,
              opacity: 0,
              background: "linear-gradient(90deg,#0f0f0f 0,#0f0f0f 62%,rgba(15,15,15,0) 100%)",
            }}
          />
          <ShiftPinnedText />
        </div>
      </div>
    </>
  );
}
