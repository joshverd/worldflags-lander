"use client";

import { useEffect, useRef, useState } from "react";
import { CopyButton } from "./CopyButton";

export interface HeroFlag {
  code: string;
  name: string;
  /** Formatted file size, e.g. "470 B". */
  size: string;
}

/** How long each flag rests before the next one rolls in. */
const HOLD_MS = 2600;

function shuffled<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * One slot-machine window. The new value drops in from the top while the old
 * one leaves through the bottom. Keys make React mount fresh elements, which
 * is what restarts the CSS animation on every change.
 */
function Roll<T extends { code: string }>({
  current,
  prev,
  className,
  children,
}: {
  current: T;
  prev: T | null;
  className?: string;
  children: (item: T) => React.ReactNode;
}) {
  return (
    <span className={`roll ${className ?? ""}`}>
      {prev && (
        <span key={prev.code} className="roll-out" aria-hidden="true">
          {children(prev)}
        </span>
      )}
      <span key={current.code} className={prev ? "roll-in" : undefined}>
        {children(current)}
      </span>
    </span>
  );
}

export function Hero({
  flags,
  initial,
  site,
  countries,
}: {
  flags: HeroFlag[];
  /** The flag in the static HTML; the roll starts from it after hydration. */
  initial: HeroFlag;
  site: string;
  countries: number;
}) {
  const [{ current, prev }, setSlot] = useState<{ current: HeroFlag; prev: HeroFlag | null }>({
    current: initial,
    prev: null,
  });
  // Hold still while someone is reaching for the URL or the Copy button.
  const paused = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const order = shuffled(flags.filter((f) => f.code !== initial.code));
    let i = 0;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      if (cancelled) return;
      if (document.hidden || paused.current) {
        timer = setTimeout(step, 400);
        return;
      }
      const next = i < order.length ? order[i] : initial;
      i = i < order.length ? i + 1 : 0;

      // Load the image first so the flag never rolls in blank.
      const img = new Image();
      const show = () => {
        if (cancelled) return;
        setSlot((s) => ({ current: next, prev: s.current }));
        timer = setTimeout(step, HOLD_MS);
      };
      img.src = `${site}/${next.code}`;
      img.decode().then(show, show);
    };

    timer = setTimeout(step, HOLD_MS);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [flags, initial, site]);

  const hold = { onPointerEnter: () => (paused.current = true), onPointerLeave: () => (paused.current = false) };

  return (
    <section className="hero">
      <div className="hero-copy">
        <h1>Every flag,<br />one URL away.</h1>
        <p className="lede">
          Crisp SVG flags for all {countries} countries and territories, plus places like Scotland and groups like the
          EU. No API key, no package, no build step.
        </p>
        <div className="url-group">
          <div className="url-bar" {...hold} onFocus={hold.onPointerEnter} onBlur={hold.onPointerLeave}>
            <span className="url">
              <span className="muted">{site}/</span>
              <Roll current={current} prev={prev} className="roll-code">{(f) => f.code}</Roll>
            </span>
            <CopyButton text={`${site}/${current.code}`} className="pill pill-solid pill-40" />
          </div>
          <p className="url-note">
            Use capitals.{" "}
            <code><Roll current={current} prev={prev} className="roll-code">{(f) => `/${f.code}`}</Roll></code> and{" "}
            <code><Roll current={current} prev={prev} className="roll-code">{(f) => `/${f.code}.svg`}</Roll></code> both
            work;{" "}
            <code><Roll current={current} prev={prev} className="roll-code">{(f) => `/${f.code.toLowerCase()}`}</Roll></code>{" "}
            returns 404.
          </p>
        </div>
      </div>
      <figure className="hero-flag">
        <Roll current={current} prev={prev} className="roll-flag">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {(f) => <img src={`${site}/${f.code}`} alt="" />}
        </Roll>
        <figcaption>
          <Roll current={current} prev={prev} className="roll-line">{(f) => f.name}</Roll>
          <Roll current={current} prev={prev} className="roll-line roll-meta mono muted">
            {(f) => `${f.code} · SVG · ${f.size}`}
          </Roll>
        </figcaption>
      </figure>
    </section>
  );
}
