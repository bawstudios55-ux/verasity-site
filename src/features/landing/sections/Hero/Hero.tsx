import { RichText } from "../../RichText";
import { Section } from "../../Section";
import { heroContent as c } from "./content";
import "./hero.css";

function Button({ label, href, className }: { label: string; href: string; className: string }) {
  const text = <RichText text={label} />;
  return (
    <div className={`hero-btn ${className}`} data-hero-button>
      {href ? (
        <a className="hero-btn-label" href={href}>
          {text}
        </a>
      ) : (
        <span className="hero-btn-label">{text}</span>
      )}
    </div>
  );
}

/**
 * Hero: "Three pillars. One quiet command." with the two call-to-action buttons.
 * Copy lives in ./content.ts; the backdrop, cube line and button shapes are the artwork
 * (public/landing/sections/hero.svg); the entrance animation is ./animate.js.
 */
export function Hero() {
  return (
    <Section name="hero" top={0} bottom={1098}>
      <div className="hero-text">
        <p className="hero-row">
          <span className="hero-product" data-hero-pop>
            {c.product.name}
            <em>{c.product.accent}</em>
          </span>
          <span className="hero-label" data-hero-type>
            <RichText text={c.label} chars />
          </span>
        </p>
        <h1 className="hero-title">
          <span className="hero-headline" data-hero-rise="0">
            <RichText text={c.headline} chars />
          </span>
          <span className="hero-subheadline" data-hero-rise="1">
            <RichText text={c.subheadline} chars />
          </span>
        </h1>
        <p className="hero-intro" data-hero-rise="2">
          <RichText text={c.intro} chars />
        </p>
        <p className="hero-note hero-note-left" data-hero-type>
          <RichText text={c.noteLeft} chars />
        </p>
        <p className="hero-note hero-note-right" data-hero-type>
          <RichText text={c.noteRight} chars />
        </p>
        <Button className="hero-btn-primary" {...c.primaryButton} />
        <Button className="hero-btn-secondary" {...c.secondaryButton} />
      </div>
    </Section>
  );
}
