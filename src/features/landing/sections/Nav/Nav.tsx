import { Section } from "../../Section";
import { navContent as c } from "./content";
import "./nav.css";

function Chevron() {
  return (
    <svg className="nav-chevron" viewBox="-0.5 -0.5 9 5" aria-hidden="true">
      <path d="M8 0L4 4L0 0" fill="none" stroke="white" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Top navigation bar. Copy lives in ./content.ts; the logo, icons, bar outline and badge pill
 * are the artwork (public/landing/sections/nav.svg).
 */
export function Nav() {
  return (
    <Section name="nav" top={0} bottom={133}>
      <nav className="nav-text" aria-label="Main">
        {c.badge && <span className="nav-badge">{c.badge}</span>}
        <ul className="nav-menu">
          {c.items.map((item) => (
            <li key={item.label} className="nav-item">
              {item.href ? <a href={item.href}>{item.label}</a> : <span>{item.label}</span>}
              <Chevron />
            </li>
          ))}
        </ul>
      </nav>
    </Section>
  );
}
