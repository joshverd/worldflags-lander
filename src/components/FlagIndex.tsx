"use client";

import { useMemo, useState } from "react";
import type { FlagItem } from "@/lib/flags";
import { useCopied } from "./useCopied";

const BEYOND = "Beyond countries";

function Tile({ flag, site }: { flag: FlagItem; site: string }) {
  const [copied, copy] = useCopied();
  const url = `${site}/${flag.code}`;
  return (
    <button
      type="button"
      className="tile"
      data-copied={copied}
      onClick={() => copy(url)}
      aria-label={`Copy the URL for ${flag.name}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={url} alt="" loading="lazy" width={192} height={128} />
      <span className="tile-text">
        <span className="tile-name">{flag.name}</span>
        <span className="tile-code" aria-live="polite">{copied ? "Copied URL ✓" : flag.code}</span>
      </span>
    </button>
  );
}

export function FlagIndex({
  flags,
  regions,
  site,
  github,
}: {
  flags: FlagItem[];
  regions: readonly string[];
  site: string;
  github: string;
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const filters = ["All", ...regions, BEYOND];
  const total = flags.length;

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return flags.filter((f) => {
      if (filter === BEYOND ? f.isCountry : filter !== "All" && f.region !== filter) return false;
      return !q || f.name.toLowerCase().includes(q) || f.code.toLowerCase().includes(q);
    });
  }, [flags, query, filter]);

  // The short preview only applies to the untouched "All" view.
  const browsing = query.trim() === "" && filter === "All";
  const collapsed = browsing && !showAll;

  return (
    <>
      <div className="index-header">
        <div className="section-title">
          <p className="eyebrow">02 — Index</p>
          <h2>All {total}, A to Z.</h2>
        </div>
        <label className="search">
          <span className="visually-hidden">Search by country or code</span>
          <input
            type="search"
            placeholder="Search by country or code"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
            spellCheck={false}
          />
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <circle cx="8" cy="8" r="6" fill="none" stroke="#0A0A0A" strokeWidth="1.5" />
            <path d="M12.5 12.5L16 16" fill="none" stroke="#0A0A0A" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </label>
      </div>

      <div className="filters" role="group" aria-label="Filter flags">
        {filters.map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      {matches.length > 0 ? (
        <div className="flag-grid" data-collapsed={collapsed}>
          {matches.map((f) => <Tile key={f.code} flag={f} site={site} />)}
        </div>
      ) : (
        <p className="no-results">
          No flag matches “{query.trim()}”{filter !== "All" ? ` in ${filter}` : ""}. Try a country name or a code like JP.
        </p>
      )}

      <div className="load-more">
        <p className="showing">
          {collapsed ? (
            <>
              Showing <span className="n-desktop">18</span>
              <span className="n-tablet">9</span>
              <span className="n-mobile">8</span> of {total}
            </>
          ) : (
            <>Showing {matches.length} of {total}</>
          )}
        </p>
        {browsing && (
          <button type="button" className="pill pill-outline pill-48" onClick={() => setShowAll((s) => !s)}>
            {showAll ? "Show fewer" : "Show all flags"}
          </button>
        )}
        <a className="text-link" href={github} target="_blank" rel="noreferrer">Source on GitHub</a>
      </div>
    </>
  );
}
