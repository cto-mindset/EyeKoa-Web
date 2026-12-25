# Design System — EyeKoa-Web

<!-- impeccable:design-schema 1 -->

**Visual World:** **Optical Atlas × Cinema Iris** (user-pinned replacement world, 2026-12-25)  
**Product Reference:** [PRODUCT.md](file:///C:/Users/Pigeon/Documents/EyeKoa-Web/PRODUCT.md)  
**Source Tokens:** [src/app/globals.css](file:///C:/Users/Pigeon/Documents/EyeKoa-Web/src/app/globals.css)

## 1. Visual Thesis & Rhythm

EyeKoa-Web rejects monotonous dark-green SaaS card soup in favor of **alternating full-bleed architectural tonal plates**:

1. **Obsidian Optical Plate (`.ek-plate-obsidian`, `#060f0c`)** — dramatic precision framing for the 3D optical eye hero, synchronized Desktop+Mobile stage, ruled specification ledger, closing invitation, and sub-page header bands.
2. **Mineral Eucalyptus Daylight Plate (`.ek-plate-paper`, `#edf3ee`)** — crisp sunlit contrast for the Dual Problem comparison, interactive Feature Lab, FAQ accordion, and sub-page content bodies (`/download`, `/pricing`, `/ecosystem`, `/privacy`, `/terms`).
3. **Botanical Mist Plate (`.ek-plate-mist`, `#f7faf8`)** — quiet daylight gallery ground where transparent matte-3D **Koa** studio renders float completely borderless with soft contact shadows.

Every plate scopes the semantic CSS variables (`--ek-void`, `--ek-window`, `--ek-text`, `--ek-text-secondary`, `--ek-text-muted`, `--ek-divider`, `--ek-mint`, `--ek-btn-text`) locally so all nested UI controls preserve **>= 4.5:1 WCAG AA contrast** automatically regardless of user theme preference.

## 2. Color Palette

### Obsidian Optical Plate (Dark)
- Ground: `#060f0c` (`--ek-void`)
- Inset surface: `#0b1813` (`--ek-window`)
- Deep forest: `#122920` (`--ek-forest`)
- Primary text: `#eef4f0` (`--ek-text`)
- Secondary text: `#a8c4b6` (`--ek-text-secondary`)
- Muted metadata: `#84a495` (`--ek-text-muted`)
- Primary action / mint: `#98e0bc` (`--ek-mint`) with `#05100c` ink (`--ek-btn-text`)
- Hairline rule: `rgba(238, 244, 240, 0.13)` (`--ek-divider`)

### Mineral Eucalyptus Daylight Plate (Light)
- Ground: `#edf3ee` (`--ek-void`) / `#f7faf8` (`--ek-plate-mist`)
- Inset tint: `#e4ede6` (`--ek-window`)
- Primary ink: `#0d1f18` (`--ek-text`)
- Secondary ink: `#2e4b3f` (`--ek-text-secondary`)
- Muted metadata: `#4a6659` (`--ek-text-muted`)
- Primary action / leaf: `#1b5a40` (`--ek-mint`) with `#f4f9f6` ink (`--ek-btn-text`)
- Hairline rule: `rgba(13, 31, 24, 0.13)` (`--ek-divider`)

### Optical Iris Luminance Accents (3D Shader & Blink Optics Only)
- Abyssal shadow: `#050c09` (`--ek-iris-abyss`)
- Bioluminescent emerald: `#3fa67c` (`--ek-iris-emerald`)
- Seafoam caustic: `#9ef0c8` (`--ek-iris-seafoam`)
- Organic amber collarette: `#d9b574` (`--ek-iris-amber`)

## 3. Typography

- **Display (`--ek-font-display`):** `Bricolage Grotesque Variable` (`@fontsource-variable/bricolage-grotesque@6.0.0`), tight optical tracking (`-0.04em` on `h1`, `-0.025em` on `h2`/`h3`), balanced wrapping (`text-wrap: balance`). Falls back seamlessly to `Onest Variable` for Cyrillic.
- **Body & UI (`--ek-font-sans`):** `Onest Variable` (`@fontsource-variable/onest@6.0.0`), native Latin + Cyrillic + Uzbek support, `16px` base, `1.58` line height, `65ch–68ch` measure cap.
- **Eye-Comfort Font Lab (live user switcher):** `Figtree`, `Atkinson Hyperlegible Next`, `IBM Plex Sans`, `Nunito Sans`, `Manrope`, and `System UI`.
- **Numeric discipline:** `font-variant-numeric: tabular-nums` on every timer, RAM metric, installer size, price, and date.

## 4. Layout, Geometry & Component Grammar

- **Full-bleed seamless Hero:** Giant unboxed 3D optical eye (`EyeSceneCanvas` + transparent `HeroEyeFallback`) masked via radial gradient seamlessly into `#060f0c`, paired with flush-left `h1` (zero eyebrow pill) and a ruled full-width bottom baseline locking primary CTA, `Blink Now` trigger, and fixed-cell specs (`5.2 MB`, `~15 MB RAM`, `0 trackers`).
- **Hairline rules over card soup:** Prefer `1px` horizontal/vertical dividers (`border-y`, `divide-y`, `lg:divide-x`) over nested rounded translucent boxes.
- **Transparent 3D Koa staging:** All 8 matte-3D Koa WebPs carry alpha transparency (`hasAlpha=true`) and render borderlessly with calibrated drop-shadows (`drop-shadow-[0_32px_44px_rgba(13,31,24,0.22)]`).
- **Navigation (`SiteHeader`):** Flat full-width `h-16 / lg:h-[72px]` translucent obsidian hairline bar, underline active state, minimal `EN UZ RU` text links, crisp rectangular primary CTA (`rounded-none`), `lg:` desktop breakpoint.
- **Motion:** Asymmetric natural eye blink (`~85ms` close, `~35ms` hold, `~190ms` cushioned reopen) firing CSS `--ek-blink-wave` atmospheric glow; `<MotionConfig reducedMotion="user">` wraps the entire app; `IntersectionObserver` pauses WebGL offscreen.

## 5. Asset Provenance

- **Koa 3D renders** (`public/images/koala/*.webp`): optimized lossless/high-quality WebPs derived read-only from `C:\Users\Pigeon\Documents\EyeKoa\design\masters\koala\*.png`.
- **UI mockups** (`public/images/screens/*.webp`): optimized WebPs derived read-only from `C:\Users\Pigeon\Documents\EyeKoa\design\*.jpeg`.
- **App icon** (`public/images/app-icon.png`): copied read-only from `C:\Users\Pigeon\Documents\EyeKoa\public\images\app-icon.png`.
- **Iris silhouette** (`public/brand/koa-silhouette.svg`): vector asset authored for EyeKoa-Web `sanctuary` blink reflection.
