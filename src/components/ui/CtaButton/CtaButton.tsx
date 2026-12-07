import type { CSSProperties, MouseEventHandler, ReactNode } from "react";
import { RichText } from "@/features/landing/RichText";
import "./cta-button.css";

export type CtaTone = "lime" | "orange" | "lilac" | "neutral" | "spectrum";
export type CtaSize = "sm" | "md" | "lg";
export type CtaVariant = "solid" | "outline" | "line";

export type CtaButtonProps = {
  /** Button text. Supports the content markup: **bold** (tinted with the tone), [[highlight]]. */
  label?: string;
  /** Or pass your own content instead of `label`. */
  children?: ReactNode;
  /** Makes it a link. Empty or missing = a <button>. */
  href?: string;
  /** Open the link in a new tab (adds rel="noopener noreferrer"). */
  external?: boolean;
  onClick?: MouseEventHandler<HTMLElement>;
  /** Accent colour for the rim, end cubes and **bold** words. spectrum = the brand gradient (lime, violet, orange). */
  tone?: CtaTone;
  /** solid = raised dark pill with a gradient rim; outline = flatter, rim only; line = dark pill with an even, thin rim. */
  variant?: CtaVariant;
  size?: CtaSize;
  /** Optional icon, before or after the label. */
  icon?: ReactNode;
  iconPosition?: "start" | "end";
  /** Small square "cubes" sitting on the rim at both ends. */
  cubes?: boolean;
  /** Round arrow badge at the right end. */
  arrow?: boolean;
  /** Stretch to the width of its container (or of `style.width`). */
  block?: boolean;
  /** Uppercase, tracked-out label (like the small format pills). */
  caps?: boolean;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  "aria-label"?: string;
  className?: string;
  /** Position/size it. Everything is in em, so `fontSize` scales the whole button. */
  style?: CSSProperties;
};

/**
 * Site-wide call-to-action button: a dark neumorphic pill that lifts on hover and presses in on
 * click. Renders <a> when `href` is set, otherwise <button>.
 *
 *   <CtaButton label="Book a demo" href="/demo" tone="lime" />
 *   <CtaButton label="Add **instinct** to Stack" tone="orange" size="lg" onClick={...} />
 */
export function CtaButton({
  label,
  children,
  href,
  external = false,
  onClick,
  tone = "lime",
  variant = "solid",
  size = "md",
  icon,
  iconPosition = "start",
  cubes = false,
  arrow = false,
  block = false,
  caps = false,
  disabled = false,
  type = "button",
  className,
  style,
  ...aria
}: CtaButtonProps) {
  const cls = ["cta", `cta-${tone}`, `cta-${variant}`, `cta-${size}`, block && "cta-block", arrow && "cta-has-arrow", caps && "cta-caps", className]
    .filter(Boolean)
    .join(" ");
  const body = (
    <>
      {icon && iconPosition === "start" && <span className="cta-icon">{icon}</span>}
      <span className="cta-label">{children ?? (label != null ? <RichText text={label} /> : null)}</span>
      {icon && iconPosition === "end" && <span className="cta-icon">{icon}</span>}
      {arrow && (
        <span className="cta-arrow" aria-hidden="true">
          <svg viewBox="0 0 16 10" fill="none">
            <path d="M1 5h10" stroke="currentColor" strokeWidth="1.3" strokeDasharray="2 1.6" />
            <path d="M10 1.5 13.5 5 10 8.5" stroke="currentColor" strokeWidth="1.3" />
          </svg>
        </span>
      )}
      {cubes && (
        <>
          <i className="cta-cube cta-cube-start" aria-hidden="true" />
          <i className="cta-cube cta-cube-end" aria-hidden="true" />
        </>
      )}
    </>
  );

  if (href && !disabled) {
    return (
      <a
        className={cls}
        style={style}
        href={href}
        onClick={onClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...aria}
      >
        {body}
      </a>
    );
  }
  return (
    <button className={cls} style={style} type={type} onClick={onClick} disabled={disabled} {...aria}>
      {body}
    </button>
  );
}
