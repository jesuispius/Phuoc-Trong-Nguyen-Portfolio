import { useState } from "react";
import { profile, nav } from "../../data/content";
import { useScrolled } from "../../hooks/useScrolled";
import { useActiveSection } from "../../hooks/useActiveSection";
import "./nav.css";

const SECTION_IDS = nav.links.map((l) => l.href.slice(1));

export default function Nav() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(40);
  const active = useActiveSection(SECTION_IDS);

  const close = () => setOpen(false);

  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}${open ? " open" : ""}`}>
      <a className="brand" href="#top" data-cursor onClick={close}>
        <span className="mark">{profile.initials}</span>
        <span className="who">
          {profile.name}
          <small>{profile.role}</small>
        </span>
      </a>

      <div className="nav-links">
        {nav.links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            data-cursor
            className={active === l.href.slice(1) ? "active" : undefined}
            onClick={close}
          >
            <span className="idx">{l.idx}</span>
            {l.label}
          </a>
        ))}
        <a className="nav-cta" href={nav.cta.href} data-cursor onClick={close}>
          {nav.cta.label}
        </a>
      </div>

      <button
        className="nav-toggle"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}
