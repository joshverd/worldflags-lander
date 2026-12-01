import { statSync } from "node:fs";
import path from "node:path";

/** Build-time only: size of a flag's SVG in the source repo, e.g. "470 B". */
export function flagFileSize(code: string): string {
  const bytes = statSync(path.join(process.cwd(), "worldflags-source", "flags", `${code}.svg`)).size;
  return bytes < 1000 ? `${bytes} B` : `${(bytes / 1000).toFixed(1)} kB`;
}
