# EyeKoa-Web Flagship Website Design Specification

**Date:** 2026-12-25  
**Status:** Approved (2026-12-25)  
**Target Directory:** `C:\Users\Pigeon\Documents\EyeKoa-Web`  
**Reference Desktop Repo (Read-Only):** `C:\Users\Pigeon\Documents\EyeKoa`  
**Selected Approach:** Approach 1 — Flagship Interactive Cinema + Multi-Page Startup Hub

---

## 1. Intent & Why

EyeKoa needs a standalone, startup-grade flagship web platform — separate from the Tauri desktop app — that builds immediate trust, communicates technical mastery, and converts visitors through tactile optical craft rather than generic SaaS templates.

The site must serve **three audiences simultaneously**:
1. **Desktop & mobile knowledge workers / developers** looking for calm, non-intrusive 20-20-20 eye protection that respects coding flows, games, video calls, and prevents break-time phone doomscrolling.
2. **Grant committees, startup accelerators, and early investors** evaluating EyeKoa's technical credibility (pure Rust/Tauri footprint, zero telemetry), cross-device defensible moat (**Desktop + Mobile Sync**), and realistic milestone roadmap.
3. **Global organic search traffic** across English (`en`), Uzbek (`uz`), and Russian (`ru`) via clean, server-rendered, SEO-first multilingual routes.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- **Signature 3D Human Eye Blink Choreography:** Place a sculptural, optically luminous 3D human iris and curved eyelid rig at the center of the hero canvas. Natural and interactive blinks ripple light across the entire hero atmosphere and transition the narrative state seamlessly.
- **Unmistakable Brand Bridge (Human Eye ↔ Koa):** Visually and editorially prove why these two icons belong together — the **human eye** represents fragile biology that forgets to blink under screen glare, while **Koa** (a calm, bespectacled matte-3D koala resting in eucalyptus leaves) represents nature's unhurried recovery guardian.
- **Clear Competitive Moat (Desktop + Mobile Sync):** Highlight EyeKoa's cross-device synchronization (local Wi-Fi pairing that shields Instagram, Telegram, TikTok, and YouTube on your phone during PC breaks) as the decisive differentiator over desktop-only competitors.
- **Interactive In-Browser Feature Lab:** Let visitors directly experience EyeKoa's real craft without installing first — testing the Dynamic Island IDE pill, break strictness modes (`Mild`, `Strict (Hold 5s)`, `Uncompromising`), 6 bundled eye-comfort fonts, and `Eucalyptus Dark` / `Soft Light` themes.
- **High-Ranking Multilingual SEO & Core Web Vitals (95+):** Server-rendered Next.js 16 App Router pages under `/[locale]` (`en`, `uz`, `ru`), full `hreflang`, dynamic Open Graph images, `sitemap.ts`, `robots.ts`, and structured JSON-LD (`Organization`, `SoftwareApplication`, `Product`, `FAQPage`).
- **Modular Payment & Grant-Ready Compliance:** Provider-agnostic payment layer defaulting to **Paddle Billing Express Checkout** (native **Google Pay** on Android/Chrome and **Apple Pay** on iOS/Safari, zero separate merchant account) with an **Early Bird Preview** fallback when keys are unset, plus Paddle-required `/privacy` and `/terms` (including 14-day refund policy) pages.
- **Fluid Cross-Device UX:** Seamless experience from 4K desktop displays through tablets down to 375px mobile touch devices, including touch-normalized 3D interaction and graceful low-end/reduced-motion fallbacks.

### Non-Goals (v1)
- User account registration, OAuth login, or a customer dashboard portal.
- Real-time cloud WebSocket sync backend (the actual desktop-to-phone sync runs over local Wi-Fi inside the native apps).
- Custom PCI card-entry forms or storing payment card details (delegated entirely to Paddle Express Checkout).
- Heavy multi-canvas 3D WebGL scenes across every section down the page (strictly **one** WebGL renderer on the landing hero to protect mobile GPUs and battery life).

### Anti-Goals
- Generic purple/neon "AI SaaS" glowing gradients, floating buzzword cubes, or templated startup cards.
- Creepy, hyper-medical, or uncanny floating eyeball sphere — the hero visual must feel like luxury optical glasswork and calm nature lighting.
- GPU lag, overheating, scroll jank, or WebGL context-lost crashes on mid-range mobile devices.
- Sacrificing SEO crawlability or LCP/CLS by hiding hero headlines or metadata behind client-only SPA bundles.
- Fabricated testimonials, inflated download counters, or unverified medical claims — use real verified engineering metrics (`5.2 MB` installer, `~15 MB` idle RAM, `100%` local), established scientific references (AAO 20-20-20 guidance, published blink-rate drop studies during screen use), and a transparent roadmap.

---

## 3. Constraints

- **Target Project Path:** `C:\Users\Pigeon\Documents\EyeKoa-Web` (standalone repository/project; `C:\Users\Pigeon\Documents\EyeKoa` stays completely untouched and read-only).
- **Local Environment (Verified):** Windows OS, PowerShell 5.1 shell, Node.js `v26.12.1`, Bun `1.4.5`.
- **Framework & Rendering:** Next.js `16.x` (latest stable `16.5.x`, App Router, React `19.x`, async `params` in `page.tsx`, `layout.tsx`, and `generateMetadata`). Tailwind CSS `v4` via `@tailwindcss/postcss`.
- **3D Compatibility:** React 19 requires **`@react-three/fiber@^9.8.2`** (v8 breaks with React 19) paired with `three@^0.188.0` and `@react-three/drei@^10.7.9`.
- **Payments Constraint (Verified):** **Lemon Squeezy is shutting down permanently on March 31, 2027** following its Stripe acquisition and closed new sign-ups — it must NOT be used. **Paddle Billing** is the active Merchant of Record supporting Google Pay and Apple Pay out of the box via `Paddle.js` Express Checkout (`variant: 'express'`).
- **Source Asset Reuse:** Copy/optimize (in implementation phase, never mutate originals) Koa poses and UI mockups from `C:\Users\Pigeon\Documents\EyeKoa\design\`:
  - 8 matte-3D clay Koa poses (`design/masters/koala/`): `FOCUS.png`, `LOOK_FAR.png`, `PAUSE.png`, `PEEK.png`, `PHONE_REST.png`, `REST.png`, `REWARD.png`, `STRICT_BLOCK.png`.
  - 11 UI mockups/backgrounds (`design/`): `UI Mockup.jpeg`, `overview.jpeg`, `overlay.jpeg`, `Phone Sync.jpeg`, `Smart Pause.jpeg`, `Strict Mode.jpeg`, `Statistics.jpeg`, `Settings.jpeg`, `breaks.jpeg`, `Overlay background desktop.jpeg`, `Overlay background mobile.jpeg`.
- **Secrets Hygiene:** All API tokens, price IDs, and webhook secrets live exclusively in environment variables documented in `.env.example`.

---

## 4. Approaches Considered

| Approach | Summary | Tradeoffs | Decision |
|---|---|---|---|
| **1. Flagship Interactive Cinema + Multi-Page Startup Hub** | Next.js 16 App Router (SSR/SSG, `EN/UZ/RU`) + single Three.js R3F v9 hero canvas with custom GLSL iris shader & blink rig + Motion choreography + interactive 2D/optical Feature Lab + dedicated SEO routes (`/ecosystem`, `/download`, `/pricing`, `/privacy`, `/terms`) + Paddle-first adapter. | Requires disciplined GLSL tuning and modular architecture, but delivers maximum visual authority, 95+ SEO/CWV, mobile stability, grant credibility, and Paddle readiness. | **Chosen** |
| **2. Full-Canvas 3D Single-Page World** | Entire website lives inside one full-screen Three.js camera journey flying from eye pupil into a 3D desk and Koa world. | High desktop spectacle, but weak multi-URL SEO, poor readability for grant reviewers, severe mobile battery/thermal risk, and hard maintenance. | Rejected |
| **3. 3D Hero + Static 2D Editorial SaaS** | Three.js restricted to a simple hero ornament; rest of site is standard 2D marketing sections. | Fastest to build and lightest GPU load, but drops optical depth, brand uniqueness, and the visceral Human Eye ↔ Koa narrative continuity. | Rejected |

**Why Approach 1 won:** It unifies the emotional hook (3D blinking optical iris flowing into Koa's eucalyptus sanctuary) with rigorous startup execution (crawlable multilingual SSR hub, interactive Desktop+Mobile Sync proof, clinical/technical transparency, and Paddle Express Checkout compliance).

---

## 5. Visual Design System & Brand Tokens

EyeKoa-Web extends the desktop app's calibrated eucalyptus palette (`C:\Users\Pigeon\Documents\EyeKoa\src\index.css`) with restrained optical iris luminance accents exclusively for the 3D shader and caustic light sweeps.

### Color System

#### Eucalyptus Dark (Primary Cinematic Default)
| Token | Hex / Value | Role |
|---|---|---|
| `--ek-void` | `#0a1410` | Primary page canvas base |
| `--ek-window` | `#101e18` | Elevated section surface |
| `--ek-forest` | `#1d3a2e` | Deep botanical panel fill |
| `--ek-sage` | `#2d5846` | Muted border / scrollbar / secondary chip |
| `--ek-leaf` | `#447c62` | Brand mid-tone accent & borders |
| `--ek-mint` | `#74b293` | Primary interactive accent / active buttons |
| `--ek-sprout` | `#a7d5bc` | High-legibility highlight text & active badges |
| `--ek-text` | `#def2e7` | Primary readable text (high contrast on `#0a1410`) |
| `--ek-text-secondary` | `#a2c5b3` | Body & secondary descriptions |
| `--ek-text-muted` | `#85aa97` | Captions, metadata, helper labels |
| `--ek-btn-text` | `#08120e` | Dark ink on `--ek-mint` primary CTAs |

#### Soft Light (User-Toggleable Parity Mode)
| Token | Hex / Value | Role |
|---|---|---|
| `--ek-void` | `#e6efe9` | Primary light canvas base |
| `--ek-window` | `#f2f7f4` | Elevated light surface |
| `--ek-leaf` | `#235740` | Primary structural green |
| `--ek-mint` | `#2c6b4e` | Primary CTA fill |
| `--ek-text` | `#10231b` | Primary dark botanical ink |
| `--ek-text-secondary` | `#2e4d3f` | Secondary body ink |

#### Optical Iris Luminance Accents (3D Shader & Hero Caustics Only)
| Token | Hex | Role |
|---|---|---|
| `--ek-iris-abyss` | `#050c09` | Deep pupil cavity & vignette shadow |
| `--ek-iris-emerald` | `#3fa67c` | Mid-stroma refraction & caustic energy |
| `--ek-iris-seafoam` | `#9ef0c8` | Specular rim light & blink ripple crest |
| `--ek-iris-amber` | `#d9b574` | Subtle organic collarette ring (gives human warmth, eliminates synthetic AI look) |

### Typography
- **Primary UI & Display:** `Figtree Variable` (`@fontsource-variable/figtree`), tight display tracking (`-0.03em` to `-0.015em`), `text-wrap: balance` on headings.
- **Bundled Eye-Comfort Font Lab (6 fonts):** `Figtree`, `Atkinson Hyperlegible Next`, `IBM Plex Sans`, `Nunito Sans`, `Manrope`, `System UI` — loaded locally via `@fontsource-variable/*` packages matching the desktop app.
- **Numeric Discipline:** `font-variant-numeric: tabular-nums` on every timer (`00:20`), installer size (`5.2 MB`), RAM metric (`~15 MB`), and price.
- **Accessibility Floor:** Base body `16px`, line height `1.5–1.6`, minimum contrast ratio `4.5:1` across both dark and light modes, zero emoji used as UI icons (use `lucide-react` SVGs exclusively).

### Motion Principles
- **Calm Botanical Physics:** Asymmetric blink springs, cushioned deceleration (`[0.22, 1, 0.36, 1]`), never harsh bounces or strobe effects.
- **Compositor-Only Transitions:** Animate `transform`, `opacity`, and shader uniforms — avoid animating layout properties (`width`, `height`, `top`, `left`).
- **Reduced Motion:** Full compliance with `prefers-reduced-motion: reduce` (disables auto-blink cycling & continuous particle drift while keeping manual click/state transitions crisp).

---

## 6. Signature 3D Human Eye Engine & Koa Narrative Choreography

> **[Architect Call — Light Mode Hero Chamber]:** When the user switches the site to `Soft Light` (`#e6efe9`), the Hero 3D optical eye stage remains anchored inside a dedicated **Obsidian Optical Chamber** (`#0a1410` dark glass frame with soft botanical bevel into the `#e6efe9` page below) rather than pasting dark eyelids onto pale mint. This preserves full optical caustic luminance, guarantees `>= 4.5:1` contrast, and keeps the GLSL shader focused on one cinema-grade optical look without doubling shader complexity. *(User can override if a daylight iris palette is preferred.)*

### Architecture (`src/components/three/`)
- **Single WebGLRenderer Lifecycle:** Exactly **one** `<Canvas>` mounted in the hero via `next/dynamic(..., { ssr: false })`. Renderer configured with `outputColorSpace = THREE.SRGBColorSpace`, `toneMapping = THREE.ACESFilmicToneMapping`, `antialias: true`, `alpha: true`, and `dpr={[1, 2]}` clamped.
- **Offscreen GPU Pause:** An `IntersectionObserver` monitors the hero container and switches R3F `frameloop` between `"always"` (visible) and `"never"` (scrolled past) so the rest of the page runs at zero idle GPU cost.
- **Sculptural Macro Optical Iris (NOT a floating eyeball):** Framed tightly like an optical macro lens / luxury watch complication — curved sculptural glass cornea dome, procedural layered iris plane, limbal dark ring, and sleek matte-obsidian curved upper/lower eyelids emerging organically from `#0a1410` darkness.
- **Custom GLSL Iris Fragment Shader (`irisShader.ts`):**
  - Polar-coordinate domain-warped FBM generating radial ciliary stroma fibers and organic crypts.
  - Warm amber-gold collarette (`#d9b574`) blending smoothly into bioluminescent emerald (`#3fa67c`) and seafoam caustic flecks (`#9ef0c8`).
  - Dynamic uniforms: `uTime`, `uBlinkProgress` (0 = open, 1 = closed), `uPupilDilation`, `uAtmosphereMix` (cycles across the 3 narrative states), `uPointer` (normalized NDC mouse/touch look-tracking), `uRipplePhase` (expanding optical caustic ring fired on blink reopen).
  - Soft dual specular cornea highlights + subtle Koa silhouette depth reflection visible inside the iris during State 3.
- **Spring Blink Rig (`EyelidRig.tsx`):**
  - Asymmetric natural blink curve: rapid, soft close (`~85 ms`) → brief optical reset hold (`~35 ms`) → cushioned reopen (`~190 ms`) releasing the caustic wave.
  - Trigger sources:
    1. Calm automatic cadence (`~4.8 s` interval, paused when tab hidden, hovered/paused toggle, or reduced motion active).
    2. Direct click or tap anywhere on the eye canvas (normalized mouse + `touchstart`/`touchmove` NDC tracking).
    3. Explicit accessible `"Blink Now / Experience Relief"` pill button in the hero controls (keyboard focusable + screen-reader labeled).
- **Reactive Page Bus (`useEyeBlinkStore` — Zustand):**
  Every completed blink increments `blinkCount`, pulses `lastBlinkTimestamp` (triggering CSS custom property `--ek-blink-wave` atmospheric glow across hero borders/headings), and cycles smoothly through **3 calibrated optical states**:
  1. **State 0 — Digital Strain:** Cooler desaturated slate-emerald iris tint, slightly constricted pupil, crisp caption: *"On screens, blink rate drops drastically — eyes dry out in silence."*
  2. **State 1 — Optical Blink Reset:** Luminous emerald-seafoam caustic wave expands radially as eyelids reopen, caption: *"20-20-20 reset: relax your ciliary muscles for 20 calm seconds."*
  3. **State 2 — Koa Sanctuary:** Warm amber collarette + soft Koa silhouette reflection inside the iris depth, bridging the viewer straight into the **Human Eye ↔ Koa** chapter below.
- **Ambient Eucalyptus Spores (`EucalyptusSpores.tsx`):**
  - Hard particle budget ceiling: **max 1,200** soft translucent botanical particles on desktop, **max 300** on mobile (`window.innerWidth < 768` or low core count), drifting gently with blink-triggered outward turbulence.
- **Progressive SSR Fallback (`HeroEyeFallback.tsx`):**
  - Instant server-rendered crisp SVG/CSS layered optical iris placeholder reserved at the exact hero aspect ratio (zero CLS, instant LCP paint).
  - Automatically remains active (with smooth CSS/Motion 2D blink animation) when WebGL is unavailable, software-rendered, or `prefers-reduced-motion: reduce` is enabled.

---

## 7. Landing Page Storyline (8 Cohesive Sections on `/[locale]`)

1. **Floating Frosted Navigation Bar:** Brand mark (EyeKoa icon + wordmark), concise links (`Ecosystem`, `Download`, `Pricing`), `EN / UZ / RU` switcher, `Dark / Light` theme toggle, and primary CTA (`Download v0.1.0`).
2. **Hero — Blink-Reactive 3D Optical Eye Stage:** Full-viewport cinematic hero with centered 3D macro eye, crisp SSR headline (*"Rest your eyes. Not just your desktop."*), concise subtitle highlighting Rust speed + Desktop+Mobile Sync, interactive blink state indicator (`Digital Strain` → `Optical Reset` → `Koa Sanctuary`), `"Blink Now"` trigger pill, primary CTA (`Download for Windows`), secondary CTA (`Explore Ecosystem`), and compact trust strip (`5.2 MB · ~15 MB RAM · 100% Local · No Account`).
3. **The Dual Problem Band:** Clean 2-column contrast showing *Why Eye Care Fails Today*:
   - Column A: *Desktop fatigue & aggressive blockers* (interrupts fullscreen games, Zoom/Meet calls, and deep IDE focus).
   - Column B: *The 20-second doomscrolling gap* (when your PC locks, your hand reaches straight for Instagram, Telegram, or TikTok).
4. **Human Eye ↔ Koa Narrative Bridge (Centerpiece Brand Story):** Scroll-choreographed visual link connecting the optical eye motif to Koa's 3D studio world. Explicitly answers *"Why a Human Eye + a Koala?"* — paired 3D poses (`PEEK`, `REST`, `LOOK_FAR`, `PAUSE`, `PHONE_REST`, `STRICT_BLOCK`, `REWARD`) arranged in a calm asymmetric story gallery explaining Koa's role in every eye-rest state.
5. **Desktop + Mobile Sync Flagship Stage (Competitive Moat):** Interactive synchronized mockup featuring `UI Mockup.jpeg` and a live simulated dual-device countdown (Laptop + Smartphone resting together at `00:20 → 00:00`). Visitors can toggle simulated break states and click app shield chips (`Instagram`, `Telegram`, `TikTok`, `YouTube`) to see how **local Wi-Fi pairing** keeps mobile distractions calm during PC breaks with zero cloud data leaving their room.
6. **Interactive In-Browser Feature Lab:** Three tabbed/segmented live sandboxes:
   - *Dynamic Island in IDEs:* Toggle between mock `VS Code`, `Cursor`, `Figma`, and `Zoom` — preview how EyeKoa displays a non-focus-stealing top-center pill while coding vs staying completely silent in calls.
   - *Break Strictness Modes:* Compare `Mild`, `Strict (Hold 5s to Skip)` (with real interactive press-and-hold progress ring!), and `Uncompromising`.
   - *Eye-Comfort Typography & Theme:* Switch live among all 6 bundled fonts (`Figtree`, `Atkinson Hyperlegible Next`, `IBM Plex Sans`, `Nunito Sans`, `Manrope`, `System`) and `Eucalyptus Dark` / `Soft Light`.
7. **Startup Credibility: Architecture, Science & Grant Roadmap:**
   - Verified metrics strip (`5.2 MB` installer, `~15 MB` RAM, `0` cloud trackers, `3` languages, `6` offline fonts).
   - Concise science grounding (AAO 20-20-20 rule, digital eye strain blink-rate context — linked to authoritative sources, zero exaggerated medical promises).
   - Clean 4-phase **Grant & Product Roadmap:** `Phase 1: Windows v0.1.0 (Live)` → `Phase 2: macOS Native & Signed Auto-Updates` → `Phase 3: Android & iOS Phone Sync v2` → `Phase 4: Team & Enterprise Eye Wellness`.
8. **Concise FAQ & Final Conversion Band:** Accordion FAQ (local privacy, gaming/call detection, pricing/Google Pay, Phone Sync timeline, refund policy) synced to `FAQPage` JSON-LD, followed by Koa `PEEK` peeking over a frosted Download / Early Bird Waitlist CTA card and structured multi-column footer (including `Privacy`, `Terms`, `hello@eyekoa.com`).

---

## 8. Multi-Page Information Architecture & SEO Blueprint

### Route Structure (`src/app/[locale]/`)
Root `/` performs locale detection (`Accept-Language` / cookie, fallback `en`) and redirects cleanly to `/en`, `/uz`, or `/ru` (`307` on root negotiation; exact Next.js 16 `proxy.ts` vs `middleware.ts` convention verified against installed docs in M1).

| Route | Purpose | Primary SEO Target |
|---|---|---|
| `/[locale]` | Flagship Interactive Cinema landing (8 sections above) | Brand + 20-20-20 eye-care companion + anti-doomscrolling |
| `/[locale]/ecosystem` | Deep dive into Desktop + Mobile Sync local Wi-Fi architecture, 20-20-20 science, and full feature comparison vs desktop-only timers | Grant/investor proof, technical credibility, long-tail eye-strain queries |
| `/[locale]/download` | OS-aware Download Hub (`Windows v0.1.0` installer link + SHA-256 verification placeholder wired to env/release config + `macOS`, `Android`, `iOS` waitlist notification + Release Notes changelog) | Download EyeKoa Windows / 20-20-20 app download |
| `/[locale]/pricing` | Transparent pricing comparison: **EyeKoa Desktop ($0 Forever)** vs **Companion Pro ($15 Early Bird — One-Time License, subscription-ready schema)**, Paddle Express Checkout (Google Pay / Apple Pay / Cards), and billing FAQ | Pricing & Pro checkout conversion + Paddle site review |
| `/[locale]/privacy` | Plain-language **100% Local-First Privacy Charter** (zero telemetry, local Wi-Fi sync explanation, waitlist email handling, Paddle MoR payment privacy) | Legal trust + Paddle merchant compliance |
| `/[locale]/terms` | **Terms of Service & 14-Day Refund Policy** (desktop license terms, Companion Pro terms, clear contact `hello@eyekoa.com`) | Legal trust + Paddle merchant compliance |

### Technical SEO Checklist
- `generateStaticParams` generating `en`, `uz`, `ru` static segments for all 6 routes where data is static.
- `generateMetadata` per route/locale emitting unique `<title>`, `<meta name="description">`, canonical URL, `alternates.languages` (`en`, `uz`, `ru`, `x-default`), Open Graph, and Twitter Card metadata.
- `src/app/sitemap.ts` outputting all 18 localized URLs with `alternates.languages` cross-links and `lastModified`.
- `src/app/robots.ts` allowing indexing of public routes and disallowing `/api/*`.
- Dynamic `src/app/[locale]/opengraph-image.tsx` generating branded Eucalyptus Dark OG cards (`1200×630`) per locale.
- Structured JSON-LD scripts: `Organization` (global), `SoftwareApplication` (home & download), `Product` + `Offer` (pricing), `FAQPage` (home & pricing).
- Semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`), single `<h1>` per page, descriptive `alt` text on all Koa/UI imagery.

---

## 9. Payment & Backend Architecture (Paddle-First + Modular Adapter)

### Adapter Pattern (`src/lib/payments/`)
Because payment provider selection may evolve as EyeKoa secures grants and expands across regions, all checkout UI depends strictly on a single `PaymentAdapter` interface:
- **`PaddleExpressAdapter` (Live mode):** Active when `NEXT_PUBLIC_PADDLE_CLIENT_TOKEN` and `NEXT_PUBLIC_PADDLE_PRO_PRICE_ID` are defined. Lazily loads `@paddle/paddle-js` only on pricing/checkout interaction (keeping Hero bundle light) and opens checkout with `settings: { variant: 'express' }`, automatically surfacing **Google Pay** (Android/Chrome), **Apple Pay** (iOS/Safari), and cards with zero custom PCI handling.
- **`EarlyBirdPreviewAdapter` (Pre-launch / Sandbox fallback):** Active when live Paddle env vars are missing. Opens an honest, styled Early Bird modal that submits to `POST /api/waitlist` with `earlyBird: true`, clearly stating that live checkout activates upon v2/Paddle approval.
- Future gateways (e.g., Payme/Click for Uzbekistan local cards or Stripe) can be plugged in by implementing the same `PaymentAdapter` interface with zero UI refactoring.

### Server API Endpoints (`src/app/api/`)
- **`POST /api/waitlist`**
  - Zod-validated payload: `{ email, locale, platformInterest, earlyBird?, source? }`.
  - Sanitized inputs, sliding-window rate limiter per IP (in-memory baseline for single Node instance; pluggable external store interface if deployed to serverless/edge), honeypot spam field check.
  - **[Architect Call — Fail-Closed Production Persistence]:** In `NODE_ENV !== "production"`, writes to a local JSONL/memory dev sink for testing. In `NODE_ENV === "production"`, if no persistence sink (`WAITLIST_WEBHOOK_URL` or future DB/Resend adapter) is configured, the endpoint fails closed with `503 Service Unavailable` (`waitlist_not_configured`) — it never pretends to save an email and silently drops it.
- **`POST /api/webhooks/paddle`**
  - Reads raw body string before parsing JSON.
  - Verifies `Paddle-Signature` header (`ts=...;h1=...`) using constant-time HMAC-SHA256 (`crypto.timingSafeEqual`) against `PADDLE_WEBHOOK_SECRET`, rejecting stale timestamps (`> 5 min` skew) and invalid signatures with `401`.
  - **[Architect Call — One-Time v1 Scope]:** Companion Pro `$15` is modeled as a **one-time license** in v1 UI (`transaction.completed` primary handler), while the webhook parser keeps clean extensibility hooks for future `subscription.activated` / `subscription.canceled` events without exposing unbuilt subscription UI. Event ID deduplication uses a pluggable `EventIdempotencyStore` interface (in-memory in dev, swap to persistent DB/Redis in live multi-instance production).
- **`GET /api/health`**
  - Returns `{ status: "ok", timestamp, paymentMode: "paddle" | "preview" }` (never exposes secrets or token prefixes).

---

## 10. Confirmed Launch & Infrastructure Decisions (2026-12-25)

1. **Hosting Runtime & Portability:** Deploy initially on **Vercel (Node.js runtime)** (or Cloudflare alternative if desired later), with `output: "standalone"` enabled in `next.config.ts` so migrating to a custom dedicated Node.js/Docker VPS requires zero code changes.
2. **Launch Monetization Mode:** Start in **Waitlist / Early Bird reservation mode** (no live card charging until Phone Sync v2 and Paddle approval). Both `PaddleExpressAdapter` (`variant: 'express'` — native Google Pay & Apple Pay) and `EarlyBirdPreviewAdapter` remain fully built and switchable via environment variables.
3. **External Backend & Dedicated Account Portal (`account.eyekoa.com`):** The production backend will be built in **Node.js or Rust**, and the future user/admin dashboard will live on a dedicated subdomain **`https://account.eyekoa.com`**. `EyeKoa-Web` keeps auth out of this marketing hub and exposes `siteConfig.urls.account` (`NEXT_PUBLIC_ACCOUNT_URL`) plus feature flag `siteConfig.features.accountPortalLinkEnabled` (default `false` until the portal goes live, flipped to `true` in one line), alongside clean HTTP/adapter boundaries (`BACKEND_API_URL`, `WAITLIST_WEBHOOK_URL`, `WaitlistStoreAdapter`, `EventIdempotencyStore`). In production, `POST /api/waitlist` fails closed with `503` whenever no backend/webhook sink is configured.
4. **Single Editable Operator & Release Config (`src/lib/siteConfig.ts`):** All editable metadata — operator/legal identity (`EyeKoa`, Uzbekistan jurisdiction, `hello@eyekoa.com`, 14-day refund policy), release URLs, SHA-256 checksums, Windows SmartScreen/beta notice flags, social links, and pricing values — live in one typed config file with environment variable overrides for instant updates later.
5. **Next.js 16 Verified Conventions:** Locale negotiation runs in **`src/proxy.ts`** (`export function proxy(request: NextRequest)`, Node.js runtime — Next.js 16 renamed `middleware.ts` to `proxy.ts`), App Router `params` are `Promise<{ locale: Locale }>`, `motion` imports from `"motion/react"`, and React 19 pairs with `@react-three/fiber@^9.8.2`.

---

## 11. What's Left to the Builder

The following low-level decisions are intentionally left to the implementation phase:
- Exact GLSL noise octaves, fiber frequencies, specular exponent, and ambient spore shader math tuning for optimal optical realism at 60fps.
- Micro-animation spring stiffness/damping and easing values across tabs, accordions, and Koa reveal transitions.
- Exact copy polishing across English, Uzbek, and Russian while matching existing terminology from `C:\Users\Pigeon\Documents\EyeKoa\website\src\i18n.ts` and `src\i18n\index.ts`.
- Image conversion parameters (`sharp` / `next/image` WebP/AVIF quality settings) when optimizing copied Koa PNGs and JPEG mockups.
