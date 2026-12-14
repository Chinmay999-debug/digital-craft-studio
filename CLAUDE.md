# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Marketing site for **Startup Setup**, a digital product studio: Home, Services, Pricing and a
SaaS catalogue. It is an editorial site (served at `startupsetup.in`) built around interactive, HTML/React "living
product" mockups rather than static screenshots. `README.md` contains the full creative
brief — treat it as the source of truth for content, tone, section rhythm, and the
hard "do NOT" list (no fake testimonials/stats/clients, no AI-gradient aesthetic, etc.).

## Lovable sync (read before committing)

This project is connected to [Lovable](https://lovable.dev) (see `AGENTS.md`). Commits pushed
to the connected branch sync back into the Lovable editor, so:
- **Never rewrite published history** — no force-push, rebase, amend, or squash of pushed commits.
- Keep the branch in a working state; every push shows up in the editor.

## Commands

Package manager is **Bun** (`bun.lock`, `bunfig.toml`). The README shows `npm` and that also
works, but prefer Bun to match the lockfile.

```sh
bun install          # install deps
bun run dev          # Vite dev server (SSR)
bun run build        # production build (Cloudflare nitro preset by default)
bun run preview      # preview a production build
bun run lint         # ESLint over the repo
bun run format       # Prettier --write .
```

There is **no test setup** in this repo — no test runner, no `test` script, and no `typecheck`
script either: use `npx tsc --noEmit` (strict config, see Conventions). If `bun` isn't on the PATH,
`npx vite dev` / `npx eslint` / `npx prettier` work equally well.

`bunfig.toml` enforces a 24h supply-chain guard (`minimumReleaseAge`): newly published package
versions are skipped. Confirm with the user before adding any package to `minimumReleaseAgeExcludes`.

## Architecture

**Stack:** TanStack Start (SSR) + TanStack Router (file-based) + React 19 + TanStack Query,
Tailwind CSS v4, shadcn/ui (new-york style), bundled by Vite. Path alias `@/*` → `src/*`.

**Vite config is managed by Lovable.** `vite.config.ts` wraps `@lovable.dev/vite-tanstack-config`,
which already injects the TanStack Start/React plugins, Tailwind, tsconfig paths, nitro, env
injection, the `@` alias, and error loggers. **Do not add these plugins manually** — duplicates
break the app. Pass extra options through `defineConfig({ ... })` only.

**Routing** (`src/routes/`): file-based; see `src/routes/README.md` for conventions. `__root.tsx`
is the only app shell (HTML skeleton, head/SEO defaults, error + 404 boundaries, scroll-reset on
navigation, and the `EnquiryModalProvider`). `index.tsx` is the full homepage (Hero, Work,
Process, Why Us, FAQ, final CTA); Work, Process, Why Us and FAQ exist only there (the old
`/work`, `/process`, `/why-us`, `/faq` routes were removed). `services` and `pricing` render the
full `WhatWeBuild` / `Pricing` sections, while Home renders them with `preview` (condensed, with
a "See more →" link to the full page). `/saas` (`saas.index.tsx`) is a catalogue of SaaS products and each product has its own
page (`saas.healvo.tsx` → `/saas/healvo`). To add a product: create `saas.<slug>.tsx`, put its
components in `src/components/site/saas/`, and add one entry to `saas/products.tsx` (the index
lists entries automatically); also add the URL to `public/sitemap.xml`. Product pages may only
state facts the product's own site publishes, and show illustrative interfaces with fictional data. `PRODUCT.md` holds product/brand
context alongside `README.md`. `routeTree.gen.ts` is auto-generated — never edit it by hand (it's
also excluded from Prettier).

**Components:**
- `src/components/site/` — the actual page sections (`Hero`, `WhatWeBuild`, `SelectedWork`,
  `Process`, `WhyUs`, `Pricing`, `Faq`, `FinalCta`, `Nav`) plus the "living product" UI
  (`BrowserFrame`, `mocks.tsx`, `Hero*`, `WhyUsProduct`, and their `*Data.ts` files).
- `src/components/ui/` — shadcn primitives (added via the shadcn CLI; config in `components.json`).
- `Reveal.tsx` exports the `useInView` hook + `Reveal` wrapper used for scroll-in animations
  (pairs with the `.reveal` utility in `styles.css`).

**Enquiry flow:** `EnquiryModal.tsx` provides `EnquiryModalProvider` (mounted in `__root.tsx`) and
the `useEnquiryModal()` hook that every CTA calls to open the form; pass an `EnquiryPreset`
(`{ service, price?, addons? }`) to open it for a specific service (pricing cards do). The form
itself lives in `EnquiryForm.tsx` (kept out of the main bundle: the dialog and `FinalCta` load it
lazily) and posts to a **Formspree** endpoint defined there; responses go to email only. There is no floating WhatsApp button (removed on purpose); WhatsApp
links live only inside the form. The form body (`EnquiryFormBody`) is shared by the popup and by
`InlineEnquiryForm`, used in `FinalCta`: the inline variant (`modal={false}`) starts compact
(name, business, email) and expands on first click, and omits the WhatsApp/Call row. Each instance
takes an `idPrefix` so DOM ids don't collide.

**Pricing:** `Pricing.tsx` is data-driven from a `tiers` array (Digital Marketing, Website,
Website + Google Business Profile, in that order). `price` is a number in ₹ or `null`
("Price on request"); Digital Marketing has `addons` (Meta Ads, Google Ads, prices `null` until
decided) rendered as tick checkboxes, and the displayed price is recomputed from the ticked
add-ons (`priceLabel`). Custom Software is deliberately not a tier card: it is the large
`customSoftwareButton` card at the bottom right that opens the enquiry modal. Card motion
(`CardFx`: hover accent line + auto-looping shine; `price-pop`) lives in `styles.css` utilities
and is disabled under `prefers-reduced-motion`; add new looping utilities to that block.

**Hero:** `Hero.tsx` renders one right-hand "living product" visual (currently
`HeroBuildAnimation`, a scripted multi-cursor spreadsheet → CRM animation driven by timers in
the component). `HeroProductDeck`, `HeroBeforeAfter` and `HeroLeadFeed` are interchangeable
alternatives; swap the import and JSX in `Hero.tsx`. Animated visuals check
`prefers-reduced-motion` and fall back to a static end state.

**Nav:** links are Home, Services, Pricing, SaaS. Hover effect: a black rounded pill blooms from
the centre on desktop (`lg+`); the mobile/tablet menu fills left to right. `Nav` is transparent until scrolled. Pages whose first section is dark (e.g. `services`)
must use `<Nav solid />` or the logo and menu button are invisible at the top.

**Design system:** all colors live in `src/styles.css` as oklch CSS variables mapped through
Tailwind v4 `@theme inline`. Brand tokens: `ivory`/`ivory-2/3` (warm light surfaces),
`ink`/`ink-2/3` (deep dark surfaces), `brand` (lime — a fill colour, not a text colour), `live`/`warn` (UI states). The file
also defines custom `@utility` classes (`headline`, `label-mono`, `grid-lines` / `grid-lines-dark` — now a topographic contour
pattern, not a grid — `reveal`,
`shadow-panel`, animation utilities). **Never hardcode colors in components — use the tokens**
(includes `whatsapp` for WhatsApp green). Gotcha: `styles.css` remaps `.text-brand` to a deep green inside any `.bg-ivory`/`.bg-ivory-2`/
`.bg-card` ancestor (and `.bg-brand` forces ink text), so on dark panels nested in the ivory hero
use `text-(--brand)` or `fill-brand` instead of `text-brand`.
Fonts: Inter Tight (sans) + JetBrains Mono (mono labels/metadata), loaded in `__root.tsx`.

**Error handling (three layers, mostly Lovable plumbing — leave intact unless fixing it):**
- `src/server.ts` — SSR fetch wrapper that recovers real errors h3 swallows into generic 500s and
  renders a styled error page.
- `src/start.ts` — request middleware (error wrapper + re-added CSRF protection for server fns).
- `src/lib/error-capture.ts` + `lovable-error-reporting.ts` — out-of-band error capture and
  forwarding to the Lovable editor's telemetry hooks.

## Deployment

Two targets build from the same source:
- **Cloudflare** (default): the standard `bun run build` uses the nitro `cloudflare-module` preset
  from the Lovable config.
- **GitHub Pages**: the committed `docs/` folder is a pre-rendered static snapshot served at the
  custom domain (`docs/CNAME` → `startupsetup.in`, `.nojekyll` present). Building with
  `GITHUB_PAGES_BUILD=true` swaps nitro to the `node-server` preset so the HTML can be snapshotted
  into `docs/`. Asset base stays at `/` for both.

`bun run build` also writes `.output/` and `.wrangler/` (build artifacts, not source). The project
directory is not currently a git repository.

## Conventions

- **TypeScript is strict** (`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`,
  `noPropertyAccessFromIndexSignature`, `noImplicitReturns`, etc.). Account for `undefined` on
  indexed access and optional props.
- **Prettier:** 100-col, semicolons, double quotes, trailing commas everywhere.
- **No `server-only` import** (ESLint error) — this is TanStack Start, not Next.js. Use a
  `*.server.ts` filename or `@tanstack/react-start/server-only` instead.
- Do not use Next.js/Remix layout conventions (`src/pages/`, `app/layout.tsx`); `__root.tsx` is the
  only layout.
