# Rabbi-Kit

Reusable React components, Next.js static-site helpers, and AWS infrastructure for rabbi websites — supporting bio, Q&A, planned lessons schedule (with optional external live links such as Zoom), and recorded lessons (any combination of written, audio, and video).

## Design Goals

- **General-purpose & host-agnostic packages** (`@rabbi-kit/*`): RTL-first, i18n, themable React components with Next.js static export support.
- **Any combination of lesson formats:** `written` (full text in static HTML for SEO/AEO), `audio`, and `video` (derived audio automatically).
- **SEO & AI discovery without exposing A/V streams:** full metadata, JSON-LD, `sitemap.xml`, `rss.xml`, `calendar.ics`, and `llms.txt` are public; audio/video/raw transcripts sit behind private S3 + CloudFront signed cookies (or signed URLs for cross-origin custom domains) and bot blocks.
- **Low-cost AWS architecture:** static sites served via nginx + Let's Encrypt on a single small EC2 instance; media delivered through one shared CloudFront distribution (1 TB/mo free tier, then flat-rate Pro); transcoding, transcription, summarization, and builds on ECS Fargate Spot ARM64.
- **Live options:** developer-configurable adapter (`none` | `external-link` | `ivs` | `self-hosted`).

## Run locally

Use Node.js 24 and the pnpm version pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [the directory](http://localhost:3000/), [Rabbi Bar Haim](http://localhost:3000/barhaim/) or [Rabbi Lior](http://localhost:3000/lior/). Prefix any path with `/en` for English. Use `pnpm storybook` to preview all six screens in isolation.

## Edit and verify

- [Catalog](apps/site/catalog.ts) defines the two editions, bilingual labels and public sources. Only add publishable metadata. The landing page pairs two illustrated covers. Each study site has its own library, search, and featured material. Videos load in a privacy-enhanced YouTube embed on selection. Articles and responsa open on the original sites.
- [Core](packages/core/src/index.ts) validates resources and lesson formats, normalizes search terms and formats Jerusalem civil dates in the Hebrew calendar.
- [React](packages/react/src/index.ts) exports the directory, profile, library and responsa components. Import `@rabbi-kit/react/styles.css` once. The orchard edition uses painted selections and the woodcut edition has a four-part responsa index. Each edition sets `--rk-primary`, `--rk-paper`, and `--rk-ink` within its own theme.
- Run `pnpm typecheck`, `pnpm test` and `pnpm build`. The build verifies pre-rendered names, languages, navigation, local assets and canonical URLs. The preview export is in `apps/site/out/`.

## Static releases

`pnpm release` rebuilds with absolute links from the [tenant manifest](infra/nginx/tenants.json). It replaces the preview export and writes three checked roots under `apps/site/dist/`. Run `pnpm build` to restore local preview links.

| Output    | Host               |
| --------- | ------------------ |
| `_hub`    | harav.fans         |
| `barhaim` | barhaim.harav.fans |
| `lior`    | lior.harav.fans    |

Each root contains Hebrew and English pages, static assets, a sitemap and robots.txt. Publication is a separate operation covered by the [nginx runbook](infra/nginx/setup-harav-fans.md). No private media, transcripts or meeting links belong in a static build.

## Planned Monorepo Layout

```
rabbi-kit/
├─ packages/
│  ├─ core/     @rabbi-kit/core     types, zod schemas, Hebrew dates, SEO/AEO generators
│  ├─ react/    @rabbi-kit/react    UI components & hooks (RTL-first, themable)
│  ├─ next/     @rabbi-kit/next     Next.js helpers (metadata, sitemap, robots, llms.txt)
│  ├─ player/   @rabbi-kit/player   click-to-load audio/video player (hls.js)
│  ├─ infra/    @rabbi-kit/infra    AWS CDK constructs + nginx templates
│  ├─ workers/  @rabbi-kit/workers  ECS Fargate Spot ARM64 jobs (ffmpeg, whisper, build)
│  └─ cli/      @rabbi-kit/cli      tenant onboarding, deploy, import, cost-report
└─ apps/
   ├─ site/     Next.js static-export template
   ├─ admin/    Admin SPA (Cognito)
   └─ docs/     Storybook & docs
```

## Status

- Live TLS & multi-tenant nginx routing prepared for `harav.fans` (`barhaim.harav.fans`, `lior.harav.fans`).
- The static directory and both profiles run locally or as separate exports. Scheduled meetings, managed media, administration and publishing services remain planned.
