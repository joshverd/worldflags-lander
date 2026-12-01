import flagsJson from "../../worldflags-source/flags.json";
import { REGIONS, type FlagsManifest, type FlagType, type Region } from "../../worldflags-source/types";

export { REGIONS };
export type { Region, FlagType };

export const SITE = "https://worldflags.io";
export const GITHUB = "https://github.com/joshverd/worldflags-source";
export const FLAGS_JSON_URL = `${GITHUB}/blob/main/flags.json`;
export const ISSUES_URL = `${GITHUB}/issues`;

export const flagUrl = (code: string) => `${SITE}/${code}`;

const manifest = flagsJson as FlagsManifest;

/** The trimmed shape sent to the browser for the index. */
export interface FlagItem {
  code: string;
  name: string;
  region: Region | null;
  isCountry: boolean;
}

export const flags: FlagItem[] = Object.entries(manifest).map(([code, f]) => ({
  code,
  name: f.name,
  region: f.region,
  isCountry: f.type === "country",
}));

export const total = flags.length;

const countOf = (...types: FlagType[]) =>
  Object.values(manifest).filter((f) => types.includes(f.type)).length;

export const counts = {
  countries: countOf("country"),
  subdivisions: countOf("subdivision"),
  organizations: countOf("organization"),
  other: countOf("reserved", "user-assigned"),
  placeholder: countOf("placeholder"),
};
