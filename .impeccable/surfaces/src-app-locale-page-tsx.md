---
version: 1
slug: "src-app-locale-page-tsx"
primary_target: "src/app/[locale]/page.tsx"
related_targets: ["src/app/globals.css","src/components/layout/SiteHeader.tsx","src/components/sections/HeroSection.tsx"]
---

# Surface Brief: EyeKoa Flagship Website (`/en`, `/uz`, `/ru` + Hub)

- **Scope:** Full visual-world replacement across the flagship landing page (`src/app/[locale]/page.tsx`) and shared design system/shell (`globals.css`, `SiteHeader`, `SiteFooter`, Hero 3D eye stage, and hub sub-pages `/ecosystem`, `/download`, `/pricing`, `/privacy`, `/terms`).
- **Mode:** Persuade
- **Audience:** Global software developers, designers, and heavy-screen knowledge workers (secondary: grant committees & early investors).
- **Job:** Capture attention in the first 5 seconds with Apple-grade flagship craft, prove Desktop+Mobile Sync + local Rust engineering, and drive Windows `v0.1.0` downloads + Phone Sync v2 Early Bird waitlist signups.
- **Proof:** Real `5.2 MB` / `~15 MB RAM` / `0 trackers` metrics, live blinking 3D optical human eye, 8 matte-3D Koa poses, 9 desktop/mobile UI mockups, working Dynamic Island / Strict Hold 5s / SyncDeviceStage / Font-Theme labs, AAO 20-20-20 & blink-rate citations.
- **Constraints:** Preserve EyeKoa brand commitments (Human Eye blink, Koa mascot, Eucalyptus green), all working features, `EN/UZ/RU` parity, `src/lib/siteConfig.ts`, APIs, SEO, 87 Vitest tests, `<300 LOC` per file, WCAG AA (`>= 4.5:1`), `prefers-reduced-motion`. Fix live dev hydration warnings (`HeroEyeFallback` float rounding, `<Image>` loading attr, `THREE.Clock` deprecation).

## Direction contract

- **THESIS:** EyeKoa is a precision optical-grade desktop and mobile rest instrument — NOT a dark-green SaaS card template. Its opening viewport gives the human eye full monumental scale on deep obsidian, then breaks dramatically onto crisp sunlit eucalyptus mineral paper where Koa and synchronized devices shine at museum clarity.
- **OWN-WORLD:** Optical Atlas × Cinema Iris hybrid: edge-to-edge Obsidian Optical Plate (`#060f0c`, subtle emerald-amber iris optics `#3fa67c` / `#9ef0c8` / `#d9b574`) alternating decisively with crisp Mineral Eucalyptus Daylight Plates (`#edf3ee`, `#0d1f18` forest ink, `#235c44` accent). Zero eyebrow/kicker pills, zero rounded card soup, zero nested glass boxes — razor hairline dividers (`1px solid`), full-bleed tonal plates, subtle offset studio shadows, tabular numeric discipline, and sharp zero-serif tech grotesk display typography (`Bricolage Grotesque Variable` / `Onest Variable` with native Cyrillic support).
- **STORY:** Within seconds a developer feels the quiet biological truth (*"eyes made to blink, not endure"*), clicks/taps the living eye to trigger an optical reset ripple, discovers why Koa is the unhurried guardian on alternating crisp daylight plates, tests real Desktop+Mobile Sync and IDE Dynamic Island protection, checks verifiable Rust/privacy proof, and clicks **Download for Windows** or reserves **Phone Sync v2**.
- **FIRST VIEWPORT:** Full-bleed edge-to-edge `#060f0c` obsidian viewport (`min-h-[100svh]`): clean single-row translucent obsidian nav bar (no floating rounded pill!), massive optical 3D blinking human eye bleeding generously across the right/center two-thirds of the canvas (NO box around the eye!), monumental flush-left sans-serif display `<h1>` (`clamp(3.25rem, 6.8vw, 6rem)`, tight `-0.04em` tracking, zero kicker/eyebrow above it), sharp 2-line subtitle, and a ruled full-width bottom baseline locking primary **Download for Windows** CTA, **Blink to Reset** optical trigger, and crisp fixed-cell specs (`5.2 MB` · `~15 MB RAM` · `0 trackers`) right above the fold.
- **FORM:** Hybrid Optical Atlas (Candidate 6 from round 1) × Cinema Iris (Candidate 4), sharp sans-serif tech typography, Apple-grade silky choreography; `seed: none (pinned)` — user pinned: *"Avvalgi 1-to'plamdagi Optical Atlas + Cinema Iris gibridi — ulkan 3D ko'z + chuqur qorong'i-yorug' kontrast, lekin o'tkir texnologik shrift (serifsiz) va Apple darajasidagi silliqlikda"*.
- **FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
