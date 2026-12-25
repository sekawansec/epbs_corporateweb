# EPBS Company Profile

Static, trilingual company profile for PT. Empat Putra Berlian Sejahtera. The implementation follows the proposal’s architectural editorial direction and uses the reference photography embedded in that document.

## Setup

Use Node.js 22 or newer and pnpm 12.9.1 (the package manager version is recorded in `package.json`).

```sh
pnpm install
pnpm dev
```

```sh
pnpm lint
pnpm typecheck
pnpm format:check
pnpm build
pnpm format
```

`typecheck` first generates Next route types, so it also works on a fresh checkout. `format` updates supported source and documentation files. The existing `docs/` directory is preserved and excluded from formatting.

## Design source and direction

The [trilingual UI/UX proposal](docs/EPBS_Proposal_UI_UX_Trilingual_v1.docx) guides the architectural editorial composition, forest and ivory palette, trilingual copy, media planning, and restrained motion. Its embedded reference photography supplies the currently available project imagery. Historical company facts and documented construction experience are represented conservatively; unverified client names, statistics, contract values, credentials, and claims are not published.

## Architecture and sitemap

- `src/app/(entry)/`: lightweight static `/` document with browser-only locale routing and no-JavaScript locale links.
- `src/app/(localized)/[lang]/`: locale pages and the localized root layout.
- `src/app/global-not-found.tsx`: standalone, trilingual 404 fallback.
- `src/components/`: Container/Section, responsive header/footer, headings, buttons/links, breadcrumbs, project cards and media/gallery primitives.
- `src/features/`: home foundation and project listing.
- `src/content/`: typed company, capabilities, and project data.
- `src/i18n/`: locale validation, dictionary schema and translations.
- `src/assets/manifest.ts`: typed local media references.
- `src/styles/`: Tailwind entry, semantic tokens and typography.
- `src/types/`, `src/config/`, `src/lib/`: domain types, site/font setup and route/preload helpers.

Separate root layouts let localized HTML carry the correct `lang` directly. Only `/` detects browser language; direct localized URLs stay unchanged. Route groups do not appear in URLs. The shared footer/header belong to the locale root. Server Components own page content; only language pathname detection and browser media behavior use Client Components.

Each locale (`id`, `en`, `zh-cn`) exports the homepage, About, Expertise, Projects, Contact, and the following shared detail slugs.

| Detail    | Shared slugs                                                                            |
| --------- | --------------------------------------------------------------------------------------- |
| Expertise | `industrial-construction`, `commercial-construction`                                    |
| Projects  | `factory-construction-klaten`, `factory-expansion-jepara`, `commercial-building-jepara` |

The sitemap includes verified routes when an approved site origin is configured. Client-named references remain in the typed content model for development review, but only verified project routes are included in a production static export. Slugs stay the same when switching languages. Unsupported locales and unknown slugs return 404 on a static host.

## Tokens, typography and responsiveness

`tokens.css` defines forest `#17382E`, charcoal `#191F1D`, ivory `#F5F3EF`, white, emerald `#39B36B` and stone `#A7AAA4`. Semantic background, surface, text, muted text, primary, accent, border, overlay and focus variables are exposed as Tailwind utilities such as `bg-background`, `text-primary` and `border-border`. Muted text uses darker `#526058`; emerald and stone are decorative, not light-surface body text colors.

`typography.css` provides responsive hero/H1/H2/H3 sizes, body and navigation styles. Headings use Manrope 600, body uses Inter 400–500, and Chinese uses Noto Sans SC with platform CJK fallbacks. The 1280px content area has 20px mobile gutters, 32–40px tablet gutters and 64–80px desktop gutters. Section spacing is 64–88px on mobile and 112–152px on desktop. Desktop navigation switches to a modal drawer below 1200px. The palette preview uses a 4/8/12-column grid; project grids use 1/2/3 columns. Native dialogs provide focus containment and Escape dismissal. The menu restores focus and releases its shared scroll lock on close, including a resize to desktop. Edges remain square; the optional small radius is 4px.

Motion durations are 200ms, 450ms and 900ms. Reduced-motion CSS is provided. No full-screen loader or blocking transition exists.

## Fonts

`src/config/fonts.ts` uses `next/font/google` to self-host Manrope for headings and Inter for body/UI text. Simplified Chinese uses `src/assets/fonts/noto-sans-sc-cn.woff2`, a variable-weight subset derived from the open-license Noto Sans CJK SC font for the Chinese copy currently present in the repository; its OFL license is preserved beside the font. Latin fonts are preloaded. The Chinese font is intentionally not preloaded, but it is a single small subset instead of the full multi-megabyte CJK font.

Visitors never make runtime requests to Google Fonts. A build environment needs network access the first time the Latin Google fonts are resolved. If Chinese copy changes, verify the subset’s glyph coverage and regenerate or replace it with a complete licensed font before release.

## Asset placement and loading

Current photography was extracted from the design proposal’s embedded company-profile reference images, then optimized as local JPEG/WebP assets. These are the best available local sources, but they are compressed document images rather than high-resolution production masters. Replace them with original project photography when EPBS supplies it, preserving the manifest dimensions, responsive variants, and trilingual alt text.

| Placement                 | Media                                         | Priority               |
| ------------------------- | --------------------------------------------- | ---------------------- |
| `public/images/brand/`    | Logo, favicon, and social preview artwork     | critical               |
| `public/images/projects/` | Hero, project covers, and gallery photography | critical/high/deferred |
| `public/videos/home/`     | Optional compressed hero video                | deferred               |
| `public/videos/projects/` | Optional approved project videos              | deferred               |

Every image needs intrinsic dimensions and Indonesian, English and Chinese alt text. `ImageAsset.variants` holds width-based responsive sources; pass the actual rendered `sizes` to `ResponsiveImage`. Static image handling uses native `<img>` with explicit dimensions, no Next optimization endpoint, eager loading for critical/high images and native lazy loading for normal/deferred images. On error, an accessible, dimension-preserving text fallback appears.

`preloadCriticalImage` uses the same URL, srcset and sizes as the rendered image to avoid duplicate requests. The shared layout preloads the logo. Each page may preload its own critical hero or lead image using its rendered source selection. The home hero uses a restrained static image/overlay with readable contrast. Scrolling changes the header tone without changing its height. Never preload an off-page image or video.

`HeroVideo` renders its poster in static HTML. A video source is mounted only when visible, the document is active and motion/data preferences permit it. It honors reduced motion, reduced data, Save-Data and 2G where the browser exposes them. Playback failure keeps the poster; native controls allow pausing. No approved videos exist, so the primitive is not used by current pages and no video is requested. Reduced-data detection depends on browser support. There are no external media requests, loading screens or animation bundles in the current page tree.

## Editing translations and content

Edit the matching key in `src/i18n/dictionaries/{id,en,zh-cn}.json`. `Dictionary` is inferred from English and all dictionaries are checked against it. Content models use `Record<Locale, T>` so every translation is required. Keep user-facing content in dictionaries/domain data, not page markup. Shared branding, language names and the standalone entry/404 multilingual labels are deliberate exceptions.

Update draft status only after EPBS approval. Cards, project badges and detail-page noindex behavior follow status. Category keys are translated; location is shown only for verified projects. Public-source contact details and the proposal-supplied Instagram URL are centralized in `src/config/site.ts` so EPBS can verify or replace them before deployment. Leave unknown factual fields `null`. New projects require a stable shared slug, verified client relationship, three translations and approved asset metadata. Static parameters derive from the content, not a duplicate route list.

## Static deployment and validation

`pnpm build` generates `out/`. Serve **that directory** with any static HTTP server; no Next.js process, database, API, image service or runtime middleware is needed. The root document uses an inline browser script to prefer an explicitly saved locale, then the first supported browser language, then Indonesian (the proposal default). Navbar language choices use the `epbs:preferred-locale` localStorage key and keep the current page, query and fragment. JavaScript-disabled visitors receive three plain locale links. The GitHub Pages workflow reads the optional `SITE_URL` repository variable during the build; leave it unset for a non-indexable preview or set it to the approved root HTTPS origin before public launch. The export currently assumes that root origin (for example a custom domain); a repository subpath such as `https://<owner>.github.io/<repo>/` requires a separate base-path decision. For a local smoke check:

```sh
python -m http.server 4173 --directory out
```

Check `/`, all locale/page/detail URLs and assets in a browser. Unknown URLs must return HTTP 404. Production hosts must serve `404.html` as the error document **with status 404**, use directory indexes and preserve trailing slashes. Do not enable an SPA rewrite to `/index.html`. Python's basic server returns its own generic 404 body for missing paths; configure the production host to show the branded error document.

Required gates are lint, strict typecheck, formatting and production build. Inspect the language entry and all 10 pages per locale (31 public documents), the generated 404 artifacts, HTML language attributes, local asset/font paths and absence of video sources. Browser-level testing of the unused video primitive requires approved video fixtures in a later phase.

## Shared UI preview

Run `pnpm dev` and open `/id/`, `/en/` or `/zh-cn/`. A development-only section beneath the home page demonstrates the palette, typography, four button variants, text links, project card and an interactive two-image gallery lightbox. The live header/footer surround the preview. No public design-system route is created, and production rendering excludes the preview.

For production visual review use the localized home, About, Expertise overview and detail routes, and Projects listing and detail routes. The Projects listing opens a native preview dialog for each published item. Project detail image galleries appear when gallery assets are assigned.

Review at 375, 768, 1024, 1440, and 1920px. Check modal centering, vertical scrolling, Tab and Shift+Tab, Escape, focus return, swipe, reduced motion, image containment, long translations, and language links on both detail templates.
