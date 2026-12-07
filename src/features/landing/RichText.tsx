import { Fragment, type ReactNode } from "react";

/**
 * Renders copy from a section's content file. Supported markup:
 *   **bold**        bold text
 *   [[highlight]]   lime highlight
 *   a line break    "\n" starts a new line
 * With `chars`, every letter gets its own <span class="ch"> so animations can move letters.
 */
export function RichText({ text, chars = false }: { text: string; chars?: boolean }) {
  // words stay whole (their letters are wrapped in a non-breaking span), spaces stay breakable
  const letters = (value: string): ReactNode =>
    chars
      ? value.split(/( )/).map((word, w) =>
          word === " " || !word ? (
            word
          ) : (
            <span className="w" key={w}>
              {[...word].map((c, i) => (
                <span className="ch" key={i}>
                  {c}
                </span>
              ))}
            </span>
          ),
        )
      : value;
  return text.split("\n").map((line, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {line
        .split(/(\*\*[^*]+\*\*|\[\[[^\]]+\]\])/)
        .filter(Boolean)
        .map((part, k) => {
          if (part.startsWith("**")) return <strong key={k}>{letters(part.slice(2, -2))}</strong>;
          if (part.startsWith("[[")) return <em key={k}>{letters(part.slice(2, -2))}</em>;
          return <Fragment key={k}>{letters(part)}</Fragment>;
        })}
    </Fragment>
  ));
}

/** Plain text of a content string (markup removed). */
export function plainText(text: string) {
  return text.replace(/\*\*|\[\[|\]\]/g, "");
}
