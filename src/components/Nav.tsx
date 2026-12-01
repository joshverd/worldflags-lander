"use client";

import { useState } from "react";

const LINKS = [
  { href: "#index", label: "Browse" },
  { href: "#usage", label: "Docs" },
];

export function Nav({ github }: { github: string }) {
  const [open, setOpen] = useState(false);
  const links = (
    <>
      {LINKS.map((l) => (
        <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
      ))}
      <a href={github} target="_blank" rel="noreferrer">GitHub</a>
    </>
  );
  return (
    <header className="nav">
      <a className="wordmark" href="#top">worldflags.io</a>
      <nav className="nav-links" aria-label="Main">{links}</nav>
      <button
        type="button"
        className="menu-button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <svg width="20" height="12" viewBox="0 0 20 12" aria-hidden="true">
          <path d={open ? "M3 0l14 12M3 12L17 0" : "M0 1h20M0 11h20"} stroke="currentColor" strokeWidth="1.5" fill="none" />
        </svg>
      </button>
      {open && <nav className="menu-panel" aria-label="Main">{links}</nav>}
    </header>
  );
}
