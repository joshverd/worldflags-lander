"use client";

import { useState, type ReactNode } from "react";

export function Faq({ items }: { items: { q: string; a: ReactNode }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="faq-list">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div className="faq-item" key={item.q}>
            <button
              type="button"
              className="faq-q"
              aria-expanded={isOpen}
              aria-controls={`faq-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span>{item.q}</span>
              <span className="faq-sign" aria-hidden="true">{isOpen ? "–" : "+"}</span>
            </button>
            <div id={`faq-${i}`} className="faq-a" hidden={!isOpen}>{item.a}</div>
          </div>
        );
      })}
    </div>
  );
}
