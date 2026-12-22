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
| `src/lib/prefix.ts` | The `/site` path prefix used by production builds. |
| `src/lib/flags.ts` | Reads `flags.json` at build time and exposes the list, counts and links. |
| `src/app/page.tsx` | The page, section by section. |
| `src/app/globals.css` | All styles. Mobile first, with breakpoints at 768, 1024 and 1200px. |
| `src/components/` | The interactive parts: flag index, FAQ, copy buttons, mobile menu. |

Flag images load from `https://worldflags.io/{CODE}`; they are not copied into the build.

## Deploying

The site is served from the same R2 bucket as the flags, in a `site/` folder.
A production build expects that: its JS, CSS, fonts and icon are requested from
`/site/...` (see `src/lib/prefix.ts`). `bun run dev` is unaffected.

Pipeline steps (Buddy), on push to `main`:

1. Check out **with submodules** (`worldflags-source` is cloned over HTTPS, no key needed).
2. `bun install --frozen-lockfile`
3. `bun run build`
4. Upload the contents of `out/` to `site/` in the bucket (R2's S3-compatible API).
5. Purge `https://worldflags.io/` from the Cloudflare cache.

Cloudflare needs one rewrite rule, and it is the only thing that makes the site
live: when the path equals `/`, rewrite to `/site/index.html`. Deleting that rule
takes the site offline again without touching the flags.

Nothing is uploaded outside `site/`, so flag files and their rules are never touched.

## Search engines

- `src/app/layout.tsx` sets the title, description and social sharing tags; `src/app/page.tsx` sets the canonical URL.
- `public/og.png` is the 1200×630 sharing image.
- `src/app/sitemap.ts` builds the sitemap. It deploys to `https://worldflags.io/site/sitemap.xml`;
  submit that URL in Google Search Console. Add new pages to it as they are created.

## Picking up new flags

```bash
git submodule update --remote worldflags-source
bun run build
```

Every count on the page ("All 269", "249 countries") is computed from `flags.json`.
