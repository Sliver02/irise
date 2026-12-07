# Architecture

This document is the canonical rulebook for `nextjs-simple-template` and every project
built on it — read it before adding or changing code.

## Design system — two-layer tokens

Tokens live in `src/designSystem/globals.scss` and follow a strict two-layer rule:

**Layer 1 — palette primitives** (raw values, never used in components directly):

```css
--palette-neutral-0: #ffffff;
--palette-primary-500: #0070f3;
```

**Layer 2 — semantic tokens** (the only layer components touch):

```css
--color-text: var(--palette-neutral-900);
--color-primary: var(--palette-primary-500);
--color-bg: var(--palette-neutral-0);
```

Dark mode remaps Layer 2 via `[data-theme="dark"]` on `<html>` — Layer 1 never changes. No `prefers-color-scheme` media query; the theme attribute is set explicitly.

Typography tokens (`--font-body`, `--font-heading`) default to `system-ui`. Override them in `globals.scss` to wire in custom fonts.

## SCSS modules

Every component owns `ComponentName.tsx` + `ComponentName.module.scss` + a named-export `index.ts` barrel. Global design system files are imported via relative paths — `sassOptions.includePaths` is a [known unresolved bug](https://github.com/vercel/next.js/issues/60088) in Turbopack (Next.js 16's default bundler):

```scss
// atoms/Grid/Col/Col.module.scss — 4 levels from src/
@use "../../../../designSystem/variables";
@use "../../../../designSystem/mediaQueries" as mq;

// organisms/Header/Header.module.scss — 3 levels from src/
@use "../../../designSystem/mediaQueries" as mq;
```

Files within `src/designSystem/` import each other by bare name (Sass resolves them relative to the file's own directory):

```scss
// designSystem/globals.scss
@use "variables";
@use "mediaQueries";
```

Utility mixins:

- `@include mq.media("md")` — `min-width` breakpoint guard (`xs sm md lg xl xxl`)
- `@include utils.toRem(font-size, variables.$font-lg)` — px → rem conversion

Global tag defaults (`text.scss`): `h1`–`h4` carry one **responsive** size scale (e.g. `h2`
is `h-md` → `h-lg` at `md` → `h-xl` at `lg`), the heading font and line-height; `p` carries
the body size and line-height. Pick the heading level and the size follows.

Global text utility classes (applied as plain class strings, not module refs; a utility beats
a tag default):

- Size: `.text--h-{xs…xxl}`, `.text--p-{xs…xxl}` — fixed steps of the `variables.scss` scale
- Weight / style: `.text--strong` (700), `.text--semibold` (600), `.text--italic`
- Case: `.text--uppercase` — uppercase + the one site-wide tracking value
- Family: `.text--font-heading` — heading typeface on a non-heading element
- Colour: `.text--color-primary`, `.text--color-secondary`, `.text--color-brand`
- Line height: `.text--line-height-{normal,relaxed,loose}`; alignment: `.text--align-*`
- `.text--eyebrow` — small uppercase label above a heading; spaces the heading after it
- `.srOnly` — visually hidden, still read by screen readers
- `.onlyMobile` / `.onlyDesktop` — responsive show/hide at `md` breakpoint

### Conventions

**No bare tag selectors in `*.module.scss`.** Global tag defaults (`h1–h4`, `p`, `a`) are set once in `globals.scss` / `text.scss`. Component stylesheets must never override them via tag selectors — add an explicit class to the element instead:

```scss
// wrong
.card a {
	color: red;
}

// correct
.link {
	color: red;
}
```

**Typography lives in the design system, never in a component stylesheet.** A
`*.module.scss` must not set `font-size`, `font-family`, `font-weight`, `letter-spacing`,
`text-transform` or a text `color` that a tag default or a `.text--*` utility already
provides — not even "the same value again". Every local copy is a place where the rule can
drift component by component (one section title at 48px, the next at 64px). Instead:

- Headings: use the right level (`h1`–`h4`) with **no** size class; the global scale is responsive.
- Other text: put utilities on the element — `className={classNames(styles.body, "text--p-lg text--color-secondary")}`.
- Module classes keep only layout and component-specific visuals (margin, max-width, grid,
  position, backgrounds, borders, transitions).
- A style missing from the DS (a new size step, weight or colour role) is added to
  `text.scss` / `variables.scss` once, then used as a utility — never defined locally.
- Never `composes: text--… from global` plus overrides: apply the utility class in the markup.

```tsx
// wrong — re-declares what the DS already defines
.title { margin-top: 0.75rem; @include utils.toRem(font-size, variables.$font-h-md); }
<h2 className={styles.title}>…</h2>

// correct
<p className="text--eyebrow text--color-primary">…</p>
<h2>…</h2>
```

The only accepted exception is fluid sizing that has to fit the viewport (the hero's
`clamp()` copy) — comment why at the declaration.

Breakpoints and spacing still come from DS mixins (`mq.media`, `utils.toRem`), not inline
literals.

For colors, always reference semantic tokens (`var(--color-text)`, `var(--color-primary)`) — never palette primitives (`var(--palette-neutral-900)`) or raw hex values.

**Compose class names with `classnames`** — never template literals.

**Reuse the `Card` atom instead of hand-rolling a card.** Before adding a raised-surface `<div>` with its own padding/radius/shadow, check `atoms/Card`. Wrap it and pass a `className` for project-specific overrides (radius, shadow, background token) — don't recreate the scaffolding (flex layout, base padding, border) the atom already provides.

## Atomic design

```
atoms/       — no dependencies on other components
molecules/   — composed of atoms only
organisms/   — composed of atoms + molecules
templates/   — page-level layout shells (no data)
app/[locale] — data-fetching pages assembled from templates/organisms
```

Barrel re-exports enforce import hygiene:

```ts
// correct
import { Button } from "@/components/atoms/Button";

// wrong — import from the module file directly
import Button from "@/components/atoms/Button/Button";
```

## Base-UI primitives

Accessible headless primitives from `@base-ui/react` are wrapped in thin adapter components (Button, Input, Checkbox, Select, Autocomplete, Dropdown). State is styled exclusively via `data-[state]` attributes in SCSS — no JS class toggling:

```scss
// Button
&[data-disabled] {
	opacity: 0.4;
}

// Checkbox
&[data-checked] .indicator {
	opacity: 1;
}

// Select
&[data-popup-open] .arrow {
	transform: rotate(180deg);
}
```

## Icons

Icons come from `lucide-react` only. Do not add `react-icons`, `@mui/icons-material`, or any other icon library. Brand and social logos (Instagram, …) are not part of lucide-react — add them as inline-SVG components under `atoms/`.

## Internal navigation — RouteEnum

All internal link targets are centralized in `src/common/routeEnum.ts` (`RouteEnum`), including hash anchors (`/#contact`). Never hardcode path strings in components — import `RouteEnum` and navigate with `Link` from `@/i18n/routing`.

`RouteEnum` may also hold non-page targets (`mailto:`, external URLs, `#anchors`). Exclude those from `PageRoute` in `seoContent.ts` so they never get metadata or a sitemap entry.

## i18n routing

`next-intl` v4 is wired via `src/proxy.ts` (not `middleware.ts` — Next.js 16 reserves that name). The proxy skips static assets, API routes, and files with extensions.

Route structure: `app/[locale]/…` with `generateStaticParams` emitting one entry per locale.

Navigation helpers from `@/i18n/routing` are locale-aware wrappers around Next.js primitives:

- `Link` — locale-prefixed `<a>`
- `usePathname` — path without locale prefix
- `redirect`, `useRouter`, `getPathname`

Switching locale:

```tsx
<Link href={pathname} locale="it">
	IT
</Link>
```

Messages load from `public/messages/{locale}.json` at request time via `src/i18n/request.ts`.

## SEO — metadata, sitemap, robots

SEO handling is **standardized across every project built on this template**. Only the
content differs between projects; the code that turns content into metadata never does.

| File                                  | Identical in every project?  | Role                                                                                      |
| ------------------------------------- | ---------------------------- | ----------------------------------------------------------------------------------------- |
| `src/common/seo.ts`                   | yes — never edit per project | `pageMetadata`, `pageMeta`, `rootMeta`, `pageUrl`, `localeUrls`, `indexableRoutes`        |
| `src/app/sitemap.ts`, `robots.ts`     | yes                          | Generated from `pages` × locales; robots points at the sitemap                            |
| `src/app/[locale]/<route>/layout.tsx` | same shape                   | One line: `export const generateMetadata = pageMeta(RouteEnum.X)`                         |
| `src/common/seoContent.ts`            | **no — project content**     | `SITE_URL`, `SITE_NAME`, `OG_LOCALE`, `PageRoute`, `pages` (all copy), `structuredData()` |

`seoContent.ts` holds a `Record<PageRoute, Page>`: for every route, a title + description
per locale (optional `og` / `twitter` overrides), one OG image (a file in `public/images`),
and an optional `noindex`. TypeScript fails the build when a route or a locale has no copy.

Wiring:

- Root `[locale]/layout.tsx`: `export const generateMetadata = rootMeta;` plus a
  `<script type="application/ld+json">` in `<head>` rendering `structuredData(locale)`.
  `rootMeta` uses the `HOME` entry and adds the `%s | SITE_NAME` title template.
- Every other route gets a `layout.tsx` that only exports `generateMetadata` and renders
  `children`. A layout works for `"use client"` pages too, which cannot export metadata.

Rules the handling enforces (do not work around them):

- URLs have **no trailing slash**: Next 308-redirects `/x/` to `/x`, so a canonical with a
  slash would point at a redirect. Always build URLs with `pageUrl()`.
- Canonical, hreflang alternates and sitemap entries are the same URLs. `x-default` is the
  default locale's URL.
- The sitemap is generated from `pages`, minus `noindex` routes. Never hand-write
  `public/sitemap.xml` or `public/robots.txt` — they would conflict with the route handlers.
- Never hard-code `canonical` or `<link rel="alternate">` in a layout: a parent's canonical
  is inherited by every child that does not override it, so it would point every page at
  the homepage.
- Copy limits: title ≤ ~50 chars (`SITE_NAME` is appended), description ≤ ~160, OG image
  1200×630 and under 5 MB (X rejects larger).
- `structuredData()` only carries confirmed facts. Wrong data is worse than none.

Adding a page:

1. Add the `RouteEnum` entry (see `src/common/routeEnum.ts`).
2. Add its `pages` entry in `seoContent.ts`, in every locale.
3. Add the route's `layout.tsx` with `pageMeta(RouteEnum.X)`.

It joins the sitemap automatically. Adding a locale: add its copy to every `pages` entry and
its `og:locale` to `OG_LOCALE`.

Starting a project from the template: set `SITE_URL` and `SITE_NAME`, add the OG image,
replace the placeholder copy, and adapt `structuredData()` (e.g. a `LocalBusiness` subtype).

Improving the handling: change `seo.ts`, `sitemap.ts` and `robots.ts` in
`nextjs-simple-template` first, then copy them verbatim into each project so they stay
byte-identical.

## Grid system

12-column fluid grid with a `--max-width: 1440px` container cap.

Classes generated at build time for each breakpoint × each prop:

- `.md-6` → `grid-column: span 6` at `md+`
- `.mdOffset-2` → `grid-column-start: 3` at `md+`
- `.mdOrder-1` → `order: 1` at `md+`
- `.mdAlignSelf-flex-start` → `align-self: flex-start` at `md+`

`Row` passes `gap` as an inline CSS variable; `Col` reads it. This keeps gap values dynamic without generating a combinatorial class matrix.

## Images — blur-up placeholders

Photography uses Next.js `<Image placeholder="blur">`. **Always import the image** — Next then generates the blur data at build time. There is nothing to maintain by hand:

```tsx
import heroImage from "@public/images/hero.jpg";

<Image src={heroImage} placeholder="blur" fill />;
```

Components that render photography therefore take `StaticImageData`, not a path string, and the call site owns the import. The `@public/*` alias keeps those imports readable.

A component that paints a plain CSS background instead of using `next/image` can layer both URLs off the same import — the placeholder sits underneath:

```tsx
style={{ backgroundImage: `url(${image.src}), url(${image.blurDataURL})` }}
```

**Never pass a path to `blurDataURL`.** It must be a `data:` URI. A path such as `/images/foo_placeholder.jpg` appears to work under `next dev` but renders nothing in a production build: `next/image` wraps the value in an SVG data URI, and an SVG loaded as an image cannot fetch external resources. Static imports avoid the problem entirely, and also give Next the blur dimensions it needs to set the placeholder's `viewBox` so the blur matches the image's aspect ratio.

Static imports supply intrinsic `width`/`height` too. Pass explicit values only to force a different box than the source aspect ratio (e.g. cropping mixed sources to one ratio with `object-fit: cover`).

Images referenced from `openGraph` metadata stay plain absolute URL strings — those are consumed by external crawlers, not by `next/image`.

## Newsletter flow

The mailing list lives in MailerLite (Free plan, account owned by smup.yoga@gmail.com).
MailerLite sends the confirmation email, keeps the list, adds the unsubscribe link to every
newsletter and handles bounces. Newsletters are written and sent from the MailerLite dashboard.

```
Newsletter form (react-hook-form + zod)
  → POST /api/newsletter { email, locale }      src/app/api/newsletter/route.ts
  → POST https://connect.mailerlite.com/api/subscribers  (Bearer MAILERLITE_API_KEY)
  → MailerLite: subscriber "unconfirmed" + double opt-in email → "active" after the click
```

`MAILERLITE_API_KEY` is server-only (no `NEXT_PUBLIC_` prefix): set it in `.env.local` and in
the Netlify site settings (then trigger a new deploy). Double opt-in must be on in the MailerLite account settings, since
the API follows that setting. `locale` is saved only if a custom field with the key `locale`
exists in MailerLite. Unknown field keys are ignored.

Use only Free plan features. The Free plan allows 250 subscribers and 2,500 emails a month.
When the list goes over the cap, MailerLite pauses sending.

## Header scroll behaviour

`useScroll` (passive event listener) returns `{ scrollY, direction: "up"|"down"|null }`.

The Header applies `.hidden` (CSS `transform: translateY(-100%)`) when `direction === "down" && scrollY > 80`. Re-appearing on scroll up is automatic since the class is removed. The transition is CSS-only — no JS animation.

## File naming convention

| File                        | Purpose                  |
| --------------------------- | ------------------------ |
| `ComponentName.tsx`         | Component implementation |
| `ComponentName.module.scss` | Scoped styles            |
| `index.ts`                  | Named barrel export      |

Never use default exports from barrel files. Always use named exports:

```ts
export { Button } from "./Button";
export type { ButtonProps } from "./Button";
```
