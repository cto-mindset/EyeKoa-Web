# EyeKoa-Web — Session Handoff (`HANDOFF.md`)

> Written: **2027-01-02** (pre-Windows reinstall snapshot). Zero secrets are stored in this file.

## 1. Project Overview & Current Status
- **Product:** Standalone flagship **Next.js 16 (App Router)** website for **EyeKoa** featuring an interactive 3D optical eye + Koa story, Desktop + Mobile Sync demo, multilingual `EN` / `UZ` / `RU` routes, and modular Paddle Billing checkout readiness.
- **Repo:** `https://github.com/cto-mindset/EyeKoa-Web.git` (`branch: main`)
- **Latest Code Commit:** `2219a4a` (`feat: add 60fps procedural Canvas 2D optical eye fallback for non-GPU and software-WebGL browsers`) — **note: `b12b8a4` and `2219a4a` were ahead of `origin/main` before this handoff push and are now pushed together.**
- **Companion Desktop Repo:** `https://github.com/cto-mindset/EyeKoa.git` (separate repo).

## 2. What Has Been Completed
- **Visual System & Multi-Page Startup Hub:** Redesigned into *Optical Atlas x Cinema Iris* (`d7c408b`) with full-site Eucalyptus Dark & Light themes, aligned hero baseline across locales, scalable navbar locale dropdown, and interactive download/pricing cards (`524cb2d`, `5526390`).
- **3-Tier Optical Eye Rendering Pipeline (`b12b8a4`, `2219a4a`):**
  1. Hardware WebGL (Three.js + R3F v9 custom GLSL iris shader)
  2. **60 FPS procedural Canvas 2D optical eye** (`HeroEyeCanvas2D.tsx` + `canvas2dPainter.ts`) for non-GPU / disabled hardware-acceleration / software-WebGL browsers
  3. Static SSR/reduced-motion SVG fallback
- **SEO & AI-Search Optimization (`cda38b7`, `27010b5`):** Multilingual metadata, hreflang sitemap, `robots.txt`, JSON-LD structured data, and localized OpenGraph cards.
- **URL Validation & Safety (`cb758f3`):** Validated release/social URLs and interpolated `siteConfig` tokens across locales.

## 3. What Needs To Be Done Next
- [ ] **Connect Production Paddle Billing:** Configure real Paddle Billing environment variables / webhook secrets and test sandbox checkout (`src/app/api/webhooks/paddle/route.ts`).
- [ ] **Wire Production Backend Adapters:** Replace stubbed waitlist/licensing hooks under `src/lib/backend/*` with the real backend API.
- [ ] **Deploy to Production Domain:** Set production environment variables (from `.env.example`) on hosting platform and verify HTTPS, sitemap, OG cards, and webhook delivery.
- [ ] **Sync Download Links & Checksums:** Point `/download` to official signed EyeKoa desktop release artifacts once published.

## 4. Fresh Windows Setup & Verification Commands
Install: **Bun** (`1.4.5+`) and **Node.js** (`22+` / `26+`), **Git**.

```powershell
git clone https://github.com/cto-mindset/EyeKoa-Web.git
Set-Location EyeKoa-Web
bun install --frozen-lockfile

# Local dev & quality gates
bun run dev
bun run typecheck
bun run lint
bun run test
bun run build
```

## 5. Key Architecture Rules & Docs to Read First
- **`PROJECT_BLUEPRINT.md`**: Full architecture, folder tree, Next.js 16 `src/proxy.ts` convention, and milestones.
- **`AGENTS.md`**: Repository agent conventions.
- **`DESIGN.md`** & **`PRODUCT.md`**: Brand tokens, Koa character rules, and product messaging.
- Never commit `.env` files or Paddle/webhook secrets.
