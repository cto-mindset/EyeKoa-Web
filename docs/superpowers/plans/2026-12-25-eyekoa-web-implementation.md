# EyeKoa-Web Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the standalone Next.js 16 flagship website for EyeKoa (`C:\Users\Pigeon\Documents\EyeKoa-Web`) featuring a blink-reactive 3D optical human eye hero bridging into Koa the Koala, an interactive Desktop+Mobile Sync showcase & Feature Lab, full `EN/UZ/RU` SEO routing, centralized editable config, and backend/Paddle-ready modular APIs.

**Architecture:** App Router SSR/SSG multi-page hub under `src/app/[locale]/` (`en`, `uz`, `ru`) with Next.js 16 `src/proxy.ts` locale negotiation and `output: "standalone"` portability (Vercel Node runtime now, custom Node/Docker VPS later). Exactly one lazy-loaded WebGL `<Canvas>` (`@react-three/fiber@9` + `three@0.188`) powers the hero optical eye with `IntersectionObserver` offscreen pause and SSR SVG fallback; payment and waitlist flows go through provider-agnostic adapters (`PaymentAdapter`, `WaitlistStoreAdapter`, `EventIdempotencyStore`) ready for a future Node.js or Rust backend.

**Tech Stack:** Node.js `26.12.1+`, Bun `1.4.5+`, Next.js `16.5.x`, React `19.x`, TypeScript `5.8+`, Tailwind CSS `v4` (`@tailwindcss/postcss`), Fontsource Variable fonts (5 bundled), `three@^0.188.0`, `@react-three/fiber@^9.8.2`, `@react-three/drei@^10.7.9`, `motion` (`motion/react`), `lucide-react`, `zustand@^5.1.0`, `zod`, `@paddle/paddle-js`, `vitest`, `@testing-library/react`.

**Spec:** [2026-12-25-eyekoa-web-design.md](file:///C:/Users/Pigeon/Documents/EyeKoa-Web/docs/superpowers/specs/2026-12-25-eyekoa-web-design.md) and [PROJECT_BLUEPRINT.md](file:///C:/Users/Pigeon/Documents/EyeKoa-Web/PROJECT_BLUEPRINT.md)

## Global Constraints

- Target directory: `C:\Users\Pigeon\Documents\EyeKoa-Web` (standalone git repo); `C:\Users\Pigeon\Documents\EyeKoa` stays **100% read-only**.
- Runtime & shell: Windows PowerShell 5.1 (use `;` and check `$LASTEXITCODE`, never `&&`/`||`), Node `26.12.1+`, Bun `1.4.5+`.
- Next.js 16 conventions: `src/proxy.ts` (`export function proxy(request: NextRequest)`) for locale redirect; App Router `params` typed as `Promise<{ locale: Locale }>` and awaited; `output: "standalone"` in `next.config.ts`.
- React 19 compatibility: **`@react-three/fiber@^9.8.2`** (never v8), **`motion/react`** imports (never `framer-motion`) inside `"use client"` components.
- 3D performance: Single `<Canvas>` on landing hero, `ACESFilmicToneMapping`, `SRGBColorSpace`, `dpr={[1, 2]}`, `IntersectionObserver` pausing `frameloop` when offscreen, particle ceiling **1,200** desktop / **300** mobile, instant SSR SVG fallback (`HeroEyeFallback`) respecting `prefers-reduced-motion`.
- Light Mode Hero Chamber: In `Soft Light` (`#e6efe9`), the Hero 3D eye remains framed in an **Obsidian Optical Chamber** (`#0a1410`) with smooth transition into `#e6efe9` sections below.
- Payments: **Never** use Lemon Squeezy (shuts down `2027-03-31`). Use Paddle Billing Express Checkout (`variant: 'express'`) with `EarlyBirdPreviewAdapter` fallback at launch; Companion Pro `$15` is `one_time` in v1 UI.
- Centralized editable config: Operator/legal details (`EyeKoa`, Uzbekistan, `hello@eyekoa.com`, 14-day refund policy), release URLs, SHA-256, SmartScreen flag, socials, and pricing live in `src/lib/siteConfig.ts` with env overrides.
- Code discipline: `<300 LOC` per file, 1–2 line purpose header comment in every new file, zero emoji UI icons (use `lucide-react`), no secrets in source, `.env.example` committed, minimum `4.5:1` contrast, `tabular-nums` for numbers/timers, zero horizontal overflow across `375px`, `768px`, `1024px`, `1440px`.

## Review Focus

- **RF-1 — Invalid locale URLs & malformed `Accept-Language`:** Requests like `/`, `/fr/pricing`, `/en-US`, or `Accept-Language: *;;q=bad` must negotiate cleanly to `/en` (or render localized `notFound()`) with zero exceptions or redirect loops → pinned in **Task 1** (`tests/localeProxy.test.ts`).
- **RF-2 — WebGL context loss, missing GPU & `prefers-reduced-motion`:** Environments without WebGL, triggering `webglcontextlost`, or preferring reduced motion must cleanly display `HeroEyeFallback` without crashing error boundaries or leaving blank hero space → pinned in **Task 2** (`tests/eyeFallback.test.tsx`).
- **RF-3 — React 19 hydration mismatches on preferences & timers:** Reading `localStorage`, `window`, or `Date.now()` during initial SSR render causes hydration warnings/errors → pinned in **Task 3** (`tests/interactiveLabs.test.tsx` + client-mount guard checks).
- **RF-4 — Crafted Paddle webhook signatures & replay attacks:** `Paddle-Signature` headers with missing `ts`, non-hex or wrong-length `h1`, or stale timestamp (`> 300s`) must return `401` safely without throwing `RangeError` from `crypto.timingSafeEqual` → pinned in **Task 5** (`tests/verifyPaddleSignature.test.ts`, `tests/paddleWebhookRoute.test.ts`).
- **RF-5 — Unconfigured production waitlist sink & upstream failure:** When `NODE_ENV === "production"` and neither `BACKEND_API_URL` nor `WAITLIST_WEBHOOK_URL` is configured, `POST /api/waitlist` must fail closed with `503` (never fake `201`); upstream timeouts/5xx must return `502` with clean JSON error → pinned in **Task 5** (`tests/waitlistRoute.test.ts`).

---

### Task 1: Project Bootstrap, Editable `siteConfig`, Design Tokens, Assets & `src/proxy.ts` Routing

**Files:**
- Create: `package.json`, `next.config.ts`, `postcss.config.mjs`, `tsconfig.json`, `vitest.config.ts`, `.gitignore`, `.env.example`
- Create: `src/lib/cn.ts`, `src/lib/siteConfig.ts`, `src/lib/config.ts`
- Create: `src/lib/i18n/config.ts`, `src/lib/i18n/types.ts`, `src/lib/i18n/en.ts`, `src/lib/i18n/uz.ts`, `src/lib/i18n/ru.ts`
- Create: `src/proxy.ts`, `src/lib/i18n/negotiateLocale.ts`
- Create: `src/app/globals.css`, `src/app/layout.tsx`, `src/app/[locale]/layout.tsx`, `src/app/[locale]/not-found.tsx`
- Create: `src/store/usePreferencesStore.ts`, `src/components/ui/ThemeProvider.tsx`, `src/components/ui/Button.tsx`, `src/components/ui/GlassCard.tsx`, `src/components/ui/Badge.tsx`, `src/components/ui/Accordion.tsx`
- Create: `src/components/layout/SiteHeader.tsx`, `src/components/layout/SiteFooter.tsx`
- Copy & optimize (read-only from `C:\Users\Pigeon\Documents\EyeKoa\design\`): `public/images/app-icon.png`, `public/images/koala/*.webp` (8 poses), `public/images/screens/*.webp` (9 screens), `public/brand/koa-silhouette.svg`
- Test: `tests/localeProxy.test.ts`, `tests/i18nCompleteness.test.ts`, `tests/siteConfig.test.ts`

**Interfaces:**
- Produces:
  - `LOCALES = ["en", "uz", "ru"] as const`, `type Locale = (typeof LOCALES)[number]`, `DEFAULT_LOCALE: Locale = "en"`, `isLocale(value: string): value is Locale`
  - `negotiateLocale(acceptLanguage: string | null, cookieLocale?: string | null): Locale`
  - `siteConfig` (typed object containing `brand`, `operator`, `legal`, `contactEmail`, `urls` including `account: "https://account.eyekoa.com"`, `releases`, `pricing`, `roadmap`, `features` including `accountPortalLinkEnabled: false`)
  - `getDictionary(locale: Locale): Dictionary`
  - `usePreferencesStore` (`theme: "dark" | "light"`, `font: ComfortFont`, `setTheme`, `setFont`, SSR-safe hydrate action)

- [ ] **Step 1: Initialize `EyeKoa-Web` git repo, `package.json`, `next.config.ts`, `postcss.config.mjs`, `tsconfig.json`, `vitest.config.ts`, `.gitignore`, `.env.example` and install pinned dependencies**
  - Configure `next.config.ts` with `output: "standalone"` and `images: { unoptimized: false, formats: ["image/avif", "image/webp"] }`.
  - Add scripts: `"dev": "next dev --turbopack"`, `"build": "next build"`, `"start": "next start"`, `"typecheck": "tsc --noEmit"`, `"lint": "eslint ."`, `"test": "vitest run"`.
  - Install dependencies via `bun install` (verify exact installed `three`, `@react-three/fiber@9`, `@react-three/drei@10`, `next@16`, `react@19`, `motion`, `zod`, `lucide-react`, `zustand`, `@paddle/paddle-js`, Fontsource packages).

- [ ] **Step 2: Copy & optimize assets from `C:\Users\Pigeon\Documents\EyeKoa\design\` without modifying source repo**
  - Convert 8 Koa master PNGs (`FOCUS`, `LOOK_FAR`, `PAUSE`, `PEEK`, `PHONE_REST`, `REST`, `REWARD`, `STRICT_BLOCK`) and 9 UI mockups (`UI Mockup.jpeg`, `overview`, `overlay`, `Phone Sync`, `Smart Pause`, `Strict Mode`, `Statistics`, `Settings`, `breaks`) into crisp `.webp` assets under `public/images/koala/` and `public/images/screens/` (copy `app-icon.png` directly). Create clean vector `public/brand/koa-silhouette.svg` for iris State 2 reflection.

- [ ] **Step 3: Write failing tests (`tests/localeProxy.test.ts`, `tests/i18nCompleteness.test.ts`, `tests/siteConfig.test.ts`)**
  - `localeProxy.test.ts` covers **RF-1**:
    - `negotiateLocale("uz-UZ,uz;q=0.9,en;q=0.8")` → `"uz"`
    - `negotiateLocale("ru-RU,ru;q=0.9")` → `"ru"`
    - `negotiateLocale("*;;q=bad,fr-FR;q=0.9")` → `"en"` (no throw)
    - `negotiateLocale("en-US", "uz")` → `"uz"` (cookie precedence)
    - `negotiateLocale(null, "invalid")` → `"en"`
    - `isLocale("en-US")` → `false`, `isLocale("fr")` → `false`, `isLocale("uz")` → `true`
  - `i18nCompleteness.test.ts`: asserts recursive key parity across `en`, `uz`, `ru` dictionaries and checks no leaf string is empty or `"TBD"`.
  - `siteConfig.test.ts`: asserts `siteConfig.contactEmail`, `siteConfig.legal.jurisdiction`, `siteConfig.urls.account === "https://account.eyekoa.com"`, `siteConfig.features.accountPortalLinkEnabled === false` by default, `siteConfig.pricing.pro.priceUsd === 15`, `siteConfig.pricing.pro.billingCycle === "one_time"`, and env override fallback behavior.

- [ ] **Step 4: Run tests to verify failure**
  - Run: `bun test tests/localeProxy.test.ts tests/i18nCompleteness.test.ts tests/siteConfig.test.ts`
  - Expected: FAIL (modules not yet created).

- [ ] **Step 5: Implement `siteConfig.ts`, `config.ts`, `i18n/*`, `negotiateLocale.ts`, `src/proxy.ts`, `globals.css`, layouts, UI primitives, `ThemeProvider`, `SiteHeader`, `SiteFooter`**
  - `src/proxy.ts` exports `proxy(request: NextRequest)` redirecting non-locale paths (excluding `/api`, `/_next`, `/images`, `/brand`, `/sitemap.xml`, `/robots.txt`, and static extensions) with `307` to `/${locale}${pathname}` and sets no redirect loop for already-prefixed `/en`, `/uz`, `/ru` paths.
  - `src/app/globals.css` defines Tailwind v4 `@import "tailwindcss";`, `@fontsource-variable/*` imports (5 comfort fonts), exact Eucalyptus Dark (`:root`) & Soft Light (`[data-theme="light"]`) CSS tokens, `[data-font="..."]` overrides, `.ek-glass`, `.ek-glass-soft`, `.tabular-nums`, and `prefers-reduced-motion`.
  - `src/app/[locale]/layout.tsx` awaits `params`, validates `isLocale(locale)` calling `notFound()` if invalid, sets `<html lang={locale}>`, mounts `ThemeProvider`, `SiteHeader`, `<main>`, and `SiteFooter`. `SiteHeader` and `SiteFooter` conditionally show the external `account.eyekoa.com` portal link only when `siteConfig.features.accountPortalLinkEnabled` is `true` (so auth stays out of this repo and launches cleanly with one env flag).

- [ ] **Step 6: Verify tests pass and commit**
  - Run: `bun test tests/localeProxy.test.ts tests/i18nCompleteness.test.ts tests/siteConfig.test.ts; bun run typecheck`
  - Expected: All PASS, 0 TS errors.
  - Commit: `git add -A; git commit -m "feat: bootstrap next16 eyekoa-web with config, tokens, i18n, and proxy"`

---

### Task 2: 3D Optical Human Eye Engine (Three.js + R3F v9 + Custom GLSL + Blink Bus + SSR Fallback)

**Files:**
- Create: `src/components/three/blinkMath.ts`
- Create: `src/store/useEyeBlinkStore.ts`
- Create: `src/components/three/irisShader.ts`
- Create: `src/components/three/OpticalIrisMesh.tsx`
- Create: `src/components/three/EyelidRig.tsx`
- Create: `src/components/three/EucalyptusSpores.tsx`
- Create: `src/components/three/HeroEyeFallback.tsx`
- Create: `src/components/three/EyeSceneCanvas.tsx`
- Test: `tests/blinkMath.test.ts`, `tests/eyeFallback.test.tsx`

**Interfaces:**
- Consumes: `EyeAtmosphereMode = "strain" | "reset" | "sanctuary"`
- Produces:
  - `computeBlinkAmount(elapsedMs: number): number` (returns `0..1` asymmetric curve: ~85ms close, ~35ms hold, ~190ms cushioned open)
  - `computeRipplePhase(elapsedMs: number): number` (returns `0..1` expanding caustic ring fired after lid reopen)
  - `nextAtmosphereMode(current: EyeAtmosphereMode): EyeAtmosphereMode` (`strain → reset → sanctuary → strain`)
  - `clampParticleCount(viewportWidth: number, lowPower?: boolean): number` (`<= 1200` desktop, `<= 300` mobile)
  - `useEyeBlinkStore` (`mode`, `blinkCount`, `isBlinking`, `autoBlinkEnabled`, `lastBlinkAt`, `triggerBlink(source)`, `completeBlink()`, `setAutoBlinkEnabled(enabled)`)
  - `EyeSceneCanvas` (`className?: string`, `onBlink?: () => void`, zero-CLS SSR fallback + single `<Canvas>` + `IntersectionObserver` pause + `webglcontextlost` recovery)

- [ ] **Step 1: Write failing tests (`tests/blinkMath.test.ts`, `tests/eyeFallback.test.tsx`)**
  - `blinkMath.test.ts`:
    - `computeBlinkAmount(-10)` === `0`
    - `computeBlinkAmount(0)` === `0`
    - `computeBlinkAmount(85)` is close to `1` (`> 0.95`)
    - `computeBlinkAmount(105)` === `1` (hold phase)
    - `computeBlinkAmount(310)` === `0` and `computeBlinkAmount(99999)` === `0`
    - `nextAtmosphereMode` cycles `strain → reset → sanctuary → strain`
    - `clampParticleCount(1440)` <= `1200` and `clampParticleCount(375)` <= `300`
  - `eyeFallback.test.tsx` covers **RF-2**:
    - Renders `HeroEyeFallback` cleanly with accessible label and SVG blink geometry
    - Triggers `onBlink` when clicked/pressed via Enter/Space
    - Displays static crisp state when `reducedMotion={true}` without auto-blink timers

- [ ] **Step 2: Run tests to verify failure**
  - Run: `bun test tests/blinkMath.test.ts tests/eyeFallback.test.tsx`
  - Expected: FAIL.

- [ ] **Step 3: Implement `blinkMath.ts`, `useEyeBlinkStore.ts`, `irisShader.ts`, `OpticalIrisMesh.tsx`, `EyelidRig.tsx`, `EucalyptusSpores.tsx`, `HeroEyeFallback.tsx`, `EyeSceneCanvas.tsx`**
  - `irisShader.ts`: polar domain-warped FBM radial stroma fibers, limbal dark ring, warm amber-gold collarette (`#d9b574`) merging into emerald (`#3fa67c`) & seafoam (`#9ef0c8`) caustics, dual specular cornea reflections, dynamic uniforms (`uTime`, `uBlinkProgress`, `uPupilDilation`, `uAtmosphereMix`, `uPointer`, `uRipplePhase`, `uKoaMaskTex`).
  - `EyeSceneCanvas.tsx`: dynamically imports Three scene with `ssr: false`; checks WebGL support and `prefers-reduced-motion`; listens to `webglcontextlost` on the canvas element and switches cleanly to `HeroEyeFallback` without throwing; pauses R3F `frameloop` to `"never"` when scrolled offscreen via `IntersectionObserver`; handles normalized mouse AND `touchstart`/`touchmove` coordinates.

- [ ] **Step 4: Run tests + typecheck and commit**
  - Run: `bun test tests/blinkMath.test.ts tests/eyeFallback.test.tsx; bun run typecheck`
  - Expected: All PASS, 0 TS errors.
  - Commit: `git add src/components/three src/store/useEyeBlinkStore.ts tests/blinkMath.test.ts tests/eyeFallback.test.tsx; git commit -m "feat: add 3d optical human eye engine with glsl iris and blink fallback"`

---

### Task 3: Flagship Landing Page Storyline (`/[locale]/page.tsx` — 8 Sections + Interactive Labs)

**Files:**
- Create: `src/components/sections/HeroSection.tsx`
- Create: `src/components/sections/DualProblemSection.tsx`
- Create: `src/components/sections/EyeKoaBridgeSection.tsx`
- Create: `src/components/interactive/SyncDeviceStage.tsx`
- Create: `src/components/sections/EcosystemSyncSection.tsx`
- Create: `src/components/interactive/DynamicIslandLab.tsx`
- Create: `src/components/interactive/StrictModeHoldLab.tsx`
- Create: `src/components/interactive/FontThemeLab.tsx`
- Create: `src/components/sections/FeatureLabSection.tsx`
- Create: `src/components/sections/CredibilityRoadmapSection.tsx`
- Create: `src/components/sections/FaqSection.tsx`
- Create: `src/components/sections/FinalCtaSection.tsx`
- Create: `src/app/[locale]/page.tsx`
- Test: `tests/interactiveLabs.test.tsx`

**Interfaces:**
- Consumes: `getDictionary(locale)`, `siteConfig`, `EyeSceneCanvas`, `useEyeBlinkStore`, `usePreferencesStore`, `WaitlistForm` (wired in Task 5; stub-free clean slot or build `WaitlistForm` with real fetch to `/api/waitlist` in Task 5 — note: render a clean `FinalCtaSection` linking to `/[locale]/download` & `/[locale]/pricing` plus mounting `WaitlistForm` once created in Task 5)
- Produces: Complete 8-section landing route rendered statically via `generateStaticParams` for `en`, `uz`, `ru`

- [ ] **Step 1: Write failing tests (`tests/interactiveLabs.test.tsx`)**
  - Covers **RF-3** (no `window`/`localStorage`/`Date.now()` mismatch during SSR render via `renderToString`) and interactive behavior:
    - `DynamicIslandLab`: switching active mock app from `VS Code` to `Zoom` updates status text from non-blocking Dynamic Island to Silent Pause.
    - `StrictModeHoldLab`: selecting `Strict` mode requires sustained hold (`5000ms` simulated with fake timers) to mark break skipped; releasing early resets progress to `0`.
    - `SyncDeviceStage`: clicking an app shield chip (`Instagram`, `Telegram`, `TikTok`, `YouTube`) toggles its shielded state and keeps laptop + phone countdown synchronized on one state value.

- [ ] **Step 2: Run tests to verify failure**
  - Run: `bun test tests/interactiveLabs.test.tsx`
  - Expected: FAIL.

- [ ] **Step 3: Implement all 8 landing sections and 4 interactive lab components**
  - `HeroSection.tsx`: **Obsidian Optical Chamber** (`#0a1410` dark frame even in `Soft Light` mode), centered 3D Eye, SSR headline/subtitle, live blink-state caption pill (`Digital Strain` / `Optical Reset` / `Koa Sanctuary`), accessible `"Blink Now"` trigger button, CTAs (`Download v0.1.0`, `Explore Ecosystem`), trust metrics strip (`5.2 MB`, `~15 MB RAM`, `100% Local`, `No Account`).
  - `EyeKoaBridgeSection.tsx`: explicit narrative explaining **Human Eye ↔ Koa**, showcasing all 3D Koa poses (`PEEK`, `REST`, `LOOK_FAR`, `PAUSE`, `PHONE_REST`, `STRICT_BLOCK`, `REWARD`) matched to calm eye-rest roles.
  - `EcosystemSyncSection.tsx` + `SyncDeviceStage.tsx`: `ui-mockup.webp` hero visual + live dual-device `00:20` synced break simulator with clickable shield chips (`Instagram`, `Telegram`, `TikTok`, `YouTube`).
  - `FeatureLabSection.tsx`: tabbed interactive sandbox combining `DynamicIslandLab`, `StrictModeHoldLab`, and `FontThemeLab` (all 6 eye-comfort fonts + Dark/Light switch).
  - `CredibilityRoadmapSection.tsx`: Rust/Tauri verified metrics, AAO 20-20-20 & blink-rate scientific grounding with external authoritative links, and 4-phase grant/product roadmap.
  - `FaqSection.tsx`: accessible accordion matching the FAQ keys used by Task 6's `FAQPage` JSON-LD.

- [ ] **Step 4: Run tests + typecheck and commit**
  - Run: `bun test tests/interactiveLabs.test.tsx; bun run typecheck`
  - Expected: All PASS, 0 TS errors.
  - Commit: `git add src/components/sections src/components/interactive src/app/[locale]/page.tsx tests/interactiveLabs.test.tsx; git commit -m "feat: build 8-section flagship landing page and interactive feature labs"`

---

### Task 4: Multi-Page Startup Hub (`/ecosystem`, `/download`, `/pricing`, `/privacy`, `/terms`)

**Files:**
- Create: `src/app/[locale]/ecosystem/page.tsx`
- Create: `src/app/[locale]/download/page.tsx`
- Create: `src/components/interactive/DownloadHubClient.tsx`
- Create: `src/app/[locale]/pricing/page.tsx`
- Create: `src/components/interactive/PricingCardsClient.tsx`
- Create: `src/app/[locale]/privacy/page.tsx`
- Create: `src/app/[locale]/terms/page.tsx`

**Interfaces:**
- Consumes: `siteConfig`, `getDictionary(locale)`, `GlassCard`, `Button`, `Badge`, `Accordion`, `getPaymentAdapter` (integrated in Task 5; initial CTA cleanly triggers preview flow or callback)
- Produces: All 5 localized startup hub sub-pages statically generated for `en`, `uz`, `ru`

- [ ] **Step 1: Implement `/ecosystem/page.tsx` & `/download/page.tsx` + `DownloadHubClient.tsx`**
  - `/ecosystem`: Deep-dive local Wi-Fi pairing diagram (pure SVG/CSS, crisp contrast), competitor comparison table (Desktop-only timers vs EyeKoa Ecosystem), and scientific references.
  - `/download`: Client-side OS detection (SSR-safe inside `useEffect`), live `Windows v0.1.0` download card reading `siteConfig.releases.windows` (size, SHA-256 copy button when set, honest SmartScreen notice when `codeSigned === false`), plus `macOS`, `Android`, and `iOS` notify cards and release changelog.

- [ ] **Step 2: Implement `/pricing/page.tsx`, `PricingCardsClient.tsx`, `/privacy/page.tsx`, `/terms/page.tsx`**
  - `/pricing`: `EyeKoa Desktop ($0 Forever)` vs `Companion Pro ($15 Early Bird · One-Time License)` with Google Pay / Apple Pay Express Checkout readiness badge and billing FAQ.
  - `/privacy`: Plain-language 100% Local-First Privacy Charter citing `siteConfig.operator`, local Wi-Fi sync architecture, waitlist email policy, and Paddle MoR disclosure.
  - `/terms`: Terms of Service, license scope, and explicit **14-day refund policy** citing `siteConfig.legal` & `siteConfig.contactEmail`.

- [ ] **Step 3: Verify typecheck and Next.js build across all 18 localized routes**
  - Run: `bun run typecheck; bun run build`
  - Expected: Clean build emitting `/en`, `/uz`, `/ru` and all 5 sub-routes per locale.
  - Commit: `git add src/app/[locale] src/components/interactive/DownloadHubClient.tsx src/components/interactive/PricingCardsClient.tsx; git commit -m "feat: add ecosystem, download, pricing, privacy, and terms pages"`

---

### Task 5: Modular Payment Layer (Paddle Express + Preview Fallback) & Backend-Ready APIs

**Files:**
- Create: `src/lib/validation/waitlistSchema.ts`
- Create: `src/lib/backend/waitlistStore.ts`
- Create: `src/lib/backend/idempotencyStore.ts`
- Create: `src/lib/payments/types.ts`
- Create: `src/lib/payments/verifyPaddleSignature.ts`
- Create: `src/lib/payments/paddleAdapter.ts`
- Create: `src/lib/payments/previewAdapter.ts`
- Create: `src/lib/payments/getPaymentAdapter.ts`
- Create: `src/components/interactive/WaitlistForm.tsx`
- Create: `src/components/interactive/EarlyBirdModal.tsx`
- Modify: `src/components/sections/FinalCtaSection.tsx` (mount `WaitlistForm`)
- Modify: `src/components/interactive/PricingCardsClient.tsx` (wire `getPaymentAdapter()` + `EarlyBirdModal`)
- Modify: `src/components/interactive/DownloadHubClient.tsx` (wire `WaitlistForm` for macOS/Android/iOS notifications)
- Create: `src/app/api/health/route.ts`
- Create: `src/app/api/waitlist/route.ts`
- Create: `src/app/api/webhooks/paddle/route.ts`
- Test: `tests/verifyPaddleSignature.test.ts`, `tests/waitlistRoute.test.ts`, `tests/paddleWebhookRoute.test.ts`

**Interfaces:**
- Produces:
  - `waitlistSchema` (Zod schema validating `email`, `locale`, `platformInterest`, `earlyBird`, `source`, optional honeypot `website`)
  - `verifyPaddleSignature(rawBody: string, signatureHeader: string | null, secret: string, nowUnixSec?: number): { valid: boolean; reason?: string }`
  - `getPaymentAdapter(): PaymentAdapter` (`PaddleExpressAdapter` when live env keys exist, else `EarlyBirdPreviewAdapter`)
  - `WaitlistStoreAdapter` (`save(entry: NormalizedWaitlistEntry): Promise<{ id: string }>`) selecting `BACKEND_API_URL` → `WAITLIST_WEBHOOK_URL` → dev-only in-memory/JSONL sink, or throwing `WaitlistNotConfiguredError` in production (**RF-5**)
  - `EventIdempotencyStore` (`has(eventId: string): Promise<boolean>`, `record(eventId: string): Promise<void>`)

- [ ] **Step 1: Write failing tests (`tests/verifyPaddleSignature.test.ts`, `tests/waitlistRoute.test.ts`, `tests/paddleWebhookRoute.test.ts`)**
  - Covers **RF-4**:
    - Valid HMAC-SHA256 `ts=<now>;h1=<hex>` returns `{ valid: true }`
    - Tampered body returns `{ valid: false, reason: "signature_mismatch" }`
    - Missing header / missing `ts` / non-hex `h1` / short `h1` returns `{ valid: false }` without throwing `RangeError`
    - Stale timestamp (`now - ts > 300`) returns `{ valid: false, reason: "timestamp_expired" }`
    - Webhook route returns `503` when secret unset, `401` on invalid signature, `200 { received: true }` on valid `transaction.completed`, `200 { received: true, duplicate: true }` on duplicate `event_id`.
  - Covers **RF-5**:
    - Valid payload returns `201 { ok: true, id, messageKey: "waitlist.success" }` (dev sink or mocked webhook)
    - Invalid email / oversized email (`> 254`) / malformed JSON returns `400`
    - Filled honeypot `website` returns `200` without calling store `save`
    - Exceeding rate limit returns `429` with `Retry-After`
    - `NODE_ENV=production` with neither `BACKEND_API_URL` nor `WAITLIST_WEBHOOK_URL` returns `503 { ok: false, error: "waitlist_not_configured" }`
    - Upstream webhook returning `500` or aborting/timing out returns `502 { ok: false, error: "upstream_unavailable" }`

- [ ] **Step 2: Run tests to verify failure**
  - Run: `bun test tests/verifyPaddleSignature.test.ts tests/waitlistRoute.test.ts tests/paddleWebhookRoute.test.ts`
  - Expected: FAIL.

- [ ] **Step 3: Implement validation, backend adapters, payment adapters, `WaitlistForm`, `EarlyBirdModal`, and all 3 API routes**
  - `paddleAdapter.ts` dynamically imports `@paddle/paddle-js` only on click/open and passes `settings: { variant: "express" }` for native Google Pay / Apple Pay.
  - `waitlistStore.ts` enforces a `5000ms` `AbortController` timeout on outbound `fetch` calls to `BACKEND_API_URL` or `WAITLIST_WEBHOOK_URL` and sends `Authorization: Bearer ${BACKEND_API_KEY}` when configured.
  - `WaitlistForm.tsx` renders accessible visible/aria labels, inline field validation, honest `503`/`502`/`429` user messages, and hidden honeypot input (`aria-hidden="true"`, `tabIndex={-1}`).

- [ ] **Step 4: Run tests + typecheck and commit**
  - Run: `bun test tests/verifyPaddleSignature.test.ts tests/waitlistRoute.test.ts tests/paddleWebhookRoute.test.ts; bun run typecheck`
  - Expected: All PASS.
  - Commit: `git add src/lib/validation src/lib/backend src/lib/payments src/app/api src/components/interactive tests/verifyPaddleSignature.test.ts tests/waitlistRoute.test.ts tests/paddleWebhookRoute.test.ts; git commit -m "feat: add modular paddle express adapter, backend-ready waitlist, and webhook verification"`

---

### Task 6: Technical SEO, Dynamic OpenGraph Images & Structured Data

**Files:**
- Create: `src/lib/seo/metadata.ts`
- Create: `src/lib/seo/structuredData.ts`
- Create: `src/components/ui/JsonLd.tsx`
- Create: `src/app/sitemap.ts`
- Create: `src/app/robots.ts`
- Create: `src/app/[locale]/opengraph-image.tsx`
- Modify: `src/app/[locale]/layout.tsx`, `page.tsx`, `ecosystem/page.tsx`, `download/page.tsx`, `pricing/page.tsx`, `privacy/page.tsx`, `terms/page.tsx` (export `generateMetadata`, `generateStaticParams`, and mount `JsonLd`)
- Test: `tests/seoHelpers.test.ts`

**Interfaces:**
- Produces:
  - `buildPageMetadata(locale: Locale, routePath: string, title: string, description: string): Metadata` (canonical + `alternates.languages` for `en`, `uz`, `ru`, `x-default` + OpenGraph + Twitter Card)
  - `buildOrganizationJsonLd()`, `buildSoftwareAppJsonLd(locale)`, `buildProductOfferJsonLd(locale)`, `buildFaqJsonLd(items)`

- [ ] **Step 1: Write failing tests (`tests/seoHelpers.test.ts`)**
  - Asserts canonical URL matches `${siteUrl}/en/pricing` without double slashes
  - Asserts `alternates.languages` includes `en`, `uz`, `ru`, and `x-default` pointing to English route
  - Asserts `buildProductOfferJsonLd` outputs `@type: "Product"`, price `"15"`, currency `"USD"`, and `https://schema.org/PreOrder` during waitlist/preview mode
  - Asserts `buildFaqJsonLd` escapes no raw script-breaking `</script>` sequences when serialized by `JsonLd`

- [ ] **Step 2: Run tests to verify failure**
  - Run: `bun test tests/seoHelpers.test.ts`
  - Expected: FAIL.

- [ ] **Step 3: Implement SEO helpers, `JsonLd`, `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, and wire across all 6 routes**
  - `sitemap.ts` returns all 18 localized URLs (`3 locales × 6 routes`) with `alternates.languages`.
  - `robots.ts` allows `/` and disallows `/api/`, referencing `${siteUrl}/sitemap.xml`.
  - `opengraph-image.tsx` renders a crisp `1200×630` Eucalyptus Dark branded card using `next/og` `ImageResponse`.
  - `JsonLd.tsx` safely replaces `<` with `\u003c` before injecting into `application/ld+json`.

- [ ] **Step 4: Run tests + typecheck and commit**
  - Run: `bun test tests/seoHelpers.test.ts; bun run typecheck`
  - Expected: All PASS.
  - Commit: `git add src/lib/seo src/components/ui/JsonLd.tsx src/app/sitemap.ts src/app/robots.ts src/app/[locale] tests/seoHelpers.test.ts; git commit -m "feat: add multilingual seo metadata, json-ld, sitemap, robots, and og images"`

---

### Task 7: End-to-End Quality Audit, Production Build & Runtime Verification

**Files:**
- Modify: none unless a defect is discovered during verification

- [ ] **Step 1: Run full automated verification suite**
  - Run: `bun run typecheck; bun run lint; bun test; bun run build`
  - Expected: Exit code `0` on every command; all unit/route tests green; all 18 localized routes compiled cleanly.

- [ ] **Step 2: Verify live production server endpoints**
  - Start `bun run start` briefly (cleanly terminated afterward) and verify HTTP status codes + bodies:
    - `/` → `307` redirecting to `/en` (or negotiated locale)
    - `/en`, `/uz`, `/ru`, `/en/ecosystem`, `/en/download`, `/en/pricing`, `/en/privacy`, `/en/terms` → `200 OK`
    - `/fr/pricing` → `307` or `404` (never `500`)
    - `/sitemap.xml` → `200 OK` containing 18 localized `<loc>` entries
    - `/robots.txt` → `200 OK` disallowing `/api/`
    - `/api/health` → `200 OK` with `{ status: "ok", paymentMode: "preview" }`
    - `/en/opengraph-image` → `200 OK` (`image/png`)

- [ ] **Step 3: Perform responsive & visual sanity check**
  - Verify CSS tokens, Dark/Light contrast, reduced-motion SVG eye fallback, and zero horizontal overflow across `375px`, `768px`, `1024px`, `1440px` viewports (using Playwright/browser tool if available, otherwise document exact manual check checklist).

- [ ] **Step 4: Commit any QA fixes and verify clean git status**
  - Run: `git status --short`
  - Expected: Clean working tree.

---

## Self-Review Check (Completed)
- **Spec Coverage:** Every spec section maps cleanly to Tasks 1–7 (Visual tokens/assets → Task 1, 3D Eye & Koa fallback → Task 2, 8-section landing + Bridge + Sync Stage + Feature Lab → Task 3, Multi-page Hub + Privacy/Terms → Task 4, Paddle Express + Backend-ready Waitlist + HMAC → Task 5, SEO/OG/JSON-LD → Task 6, QA/Build → Task 7).
- **Review Focus:** All 5 uncovered failure modes (RF-1..RF-5) have explicit test assertions in Tasks 1, 2, 3, and 5.
- **Type Consistency:** `Locale`, `siteConfig`, `EyeAtmosphereMode`, `EyeBlinkState`, `WaitlistEntry`, `PaymentAdapter`, and `WaitlistStoreAdapter` match identically between Blueprint, Spec, and Plan.
- **Proportion:** Concise task steps with exact interfaces, assertions, and verification commands — zero bloat or transcript code dumps.
