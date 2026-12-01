# worldflags-lander

The landing page for [worldflags.io](https://worldflags.io). Next.js, exported as a static site.

## Setup

The flag data comes from the `worldflags-source` git submodule, so clone with submodules:

```bash
git clone --recurse-submodules <this repo>
# or, in an existing clone:
git submodule update --init
```

```bash
bun install
bun run dev      # http://localhost:3000
bun run build    # writes the static site to ./out
```

## How it fits together

| Path | What it is |
|---|---|
| `worldflags-source/` | Submodule. `flags.json` and `types.ts` drive the index, counts and filters. |
| `src/lib/flags.ts` | Reads `flags.json` at build time and exposes the list, counts and links. |
| `src/app/page.tsx` | The page, section by section. |
| `src/app/globals.css` | All styles. Mobile first, with breakpoints at 768, 1024 and 1200px. |
| `src/components/` | The interactive parts: flag index, FAQ, copy buttons, mobile menu. |

Flag images load from `https://worldflags.io/{CODE}`; they are not copied into the build.

## Picking up new flags

```bash
git submodule update --remote worldflags-source
bun run build
```

Every count on the page ("All 269", "249 countries") is computed from `flags.json`.
