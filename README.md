# Rabbi-Kit

Reusable React components, Next.js static-site helpers, and AWS infrastructure for rabbi websites — supporting bio, Q&A, planned lessons schedule (with optional external live links such as Zoom), and recorded lessons (any combination of written, audio, and video).

## Design Goals

- **General-purpose & host-agnostic packages** (`@rabbi-kit/*`): RTL-first, i18n, themable React components with Next.js static export support.
- **Any combination of lesson formats:** `written` (full text in static HTML for SEO/AEO), `audio`, and `video` (derived audio automatically).
- **SEO & AI discovery without exposing A/V streams:** full metadata, JSON-LD, `sitemap.xml`, `rss.xml`, `calendar.ics`, and `llms.txt` are public; audio/video/raw transcripts sit behind private S3 + CloudFront signed cookies (or signed URLs for cross-origin custom domains) and bot blocks.
- **Low-cost AWS architecture:** static sites served via nginx + Let's Encrypt on a single small EC2 instance; media delivered through one shared CloudFront distribution (1 TB/mo free tier, then flat-rate Pro); transcoding, transcription, summarization, and builds on ECS Fargate Spot ARM64.
- **Live options:** developer-configurable adapter (`none` | `external-link` | `ivs` | `self-hosted`).

## Current Contents

- `infra/nginx/` — nginx (`1.30.8`, Amazon Linux 2023) configs, bot classification map, shared security/caching snippet, tenant manifest, and deployment runbook (wildcard `*.harav.fans` pattern).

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
- Next up: **Phase 0** (pnpm/Turborepo scaffold, `@rabbi-kit/core`, `@rabbi-kit/react`, Storybook).
