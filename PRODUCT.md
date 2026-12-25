# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Global software developers, designers, and heavy-screen knowledge workers on Windows (upcoming macOS) and smartphones who experience digital eye strain, forget to blink under screen glare, and lose breaks to phone doomscrolling.
- **Secondary:** Startup grant committees and early investors evaluating EyeKoa's technical credibility, privacy-first Rust footprint, and cross-device defensible moat.

## Product Purpose

Convert first-time visitors within the first five seconds through unmistakable flagship craft into downloading EyeKoa Windows `v0.1.0` and joining the Early Bird waitlist for Phone Sync v2, while providing a credible multilingual startup hub (`/ecosystem`, `/download`, `/pricing`, `/privacy`, `/terms`) in English (`en`), Uzbek (`uz`), and Russian (`ru`).

## Positioning

Desktop-only eye-care timers fail twice: they interrupt fullscreen games, video calls, and deep IDE focus, and the moment they lock a PC screen the user reaches for Instagram, Telegram, or TikTok on their phone. EyeKoa combines an app-aware Tauri v2 + Rust desktop companion (`5.2 MB` installer, `~15 MB` idle RAM, non-blocking IDE Dynamic Island, Silent Pause for games/calls) with upcoming local Wi-Fi **Phone Sync** that shields mobile distractions during PC breaks — 100% local with zero cloud tracking.

## Operating Context

- Developers and creators moving between VS Code, Cursor, IntelliJ, Figma, Zoom/Google Meet, fullscreen games, and smartphones across dark studios and bright daytime rooms.
- Grant reviewers and users inspecting trust, privacy charter, release checksums, and pricing readiness across desktop and mobile viewports (`375px` to `1440px+`).

## Capabilities and Constraints

- Standalone Next.js `16.5.3` (`output: "standalone"`), React `19.3.1`, Three.js + `@react-three/fiber@9.8.2`, Tailwind CSS v4, `motion/react`, Zustand, Zod.
- Multilingual routes under `/en`, `/uz`, `/ru` via `src/proxy.ts` with full SEO (`generateMetadata`, `hreflang`, `sitemap.xml`, `robots.txt`, SSG OpenGraph PNGs, JSON-LD).
- Centralized editable config in `src/lib/siteConfig.ts`; Paddle Billing Express Checkout (`variant: "express"`, Google Pay / Apple Pay) + Early Bird waitlist preview mode (never Lemon Squeezy); future Node.js/Rust backend and `account.eyekoa.com` portal.
- All existing interactive capabilities (`EyeSceneCanvas` blink rig, `SyncDeviceStage`, `DynamicIslandLab`, `StrictModeHoldLab`, `FontThemeLab`, `WaitlistForm`, `EarlyBirdModal`, `/api/health`, `/api/waitlist`, `/api/webhooks/paddle`) and 87 automated Vitest tests must remain working.
- Desktop reference repository `C:\Users\Pigeon\Documents\EyeKoa` stays 100% read-only.

## Brand Commitments

- Brand name: **EyeKoa**.
- Signature story symbols: **Human Eye blink** (biology that forgets to blink on screens) + **Koa** (matte-3D bespectacled koala guardian resting in eucalyptus leaves).
- Brand color family: **Eucalyptus green** (full visual world, lighting, tonal architecture, typography, 3D scale, composition, and UI craft are open for complete replacement — the old monotonous dark-green rounded-card-grid look is explicitly rejected).

## Evidence on Hand

- Verified Windows `v0.1.0` specs: `5.2 MB` installer, `~15 MB` idle RAM, `0` cloud trackers, `6` offline bundled eye-comfort fonts (`Figtree`, `Atkinson Hyperlegible Next`, `IBM Plex Sans`, `Nunito Sans`, `Manrope`, `System`), `3` languages (`en`, `uz`, `ru`).
- 8 matte-3D clay Koa renders in `public/images/koala/`: `FOCUS.webp`, `LOOK_FAR.webp`, `PAUSE.webp`, `PEEK.webp`, `PHONE_REST.webp`, `REST.webp`, `REWARD.webp`, `STRICT_BLOCK.webp`.
- 9 desktop/mobile UI mockups in `public/images/screens/`: `ui-mockup.webp`, `overview.webp`, `overlay.webp`, `phone-sync.webp`, `smart-pause.webp`, `strict-mode.webp`, `statistics.webp`, `settings.webp`, `breaks.webp`.
- Vector iris silhouette mark: `public/brand/koa-silhouette.svg`.
- Scientific references: American Academy of Ophthalmology 20-20-20 guidance, Patel et al. (1991), Portello et al. (2013).
- **Absences not to fabricate:** No invented testimonials, customer counts, company logos, or exaggerated medical claims.

## Product Principles

1. **Earn trust with unmistakable craft and live proof** rather than generic SaaS templates or inflated claims.
2. **Make Human Eye blink ↔ Koa one memorable visual story** — not two unrelated graphics glued onto cards.
3. **Protect focus and privacy without friction** — 100% local, zero interruptions in games/calls, no doomscrolling gap.
4. **Ship real, responsive, testable interactions** across desktop, tablet, and phone viewports.

## Accessibility & Inclusion

- WCAG AA contrast (`>= 4.5:1` body/placeholder, `>= 3:1` large text), visible keyboard focus rings, full `prefers-reduced-motion` support, and sharp `EN`/`UZ`/`RU` typography including Cyrillic legibility.
