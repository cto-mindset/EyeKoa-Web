# PROJECT_BLUEPRINT.md — EyeKoa-Web

> **Holat:** Tasdiqlangan (2026-12-25) — Implementatsiya rejasi tayyorlanmoqda  
> **Bog‘liq Dizayn Spetsifikatsiyasi:** [2026-12-25-eyekoa-web-design.md](file:///C:/Users/Pigeon/Documents/EyeKoa-Web/docs/superpowers/specs/2026-12-25-eyekoa-web-design.md)  
> **Yaratilgan sana:** 2026-12-25

---

## 1. Maqsad (Goal)

EyeKoa uchun alohida, startup va grant darajasidagi flagman Next.js veb-saytini yaratish — bu sayt markazida Three.js orqali qurilgan 3D optik inson ko‘zi pirpirashi bilan **Koa (koala)** hikoyasini bog‘laydi, **Desktop + Mobile Sync** raqobat ustunligini jonli namoyish etadi va `EN/UZ/RU` tillarida kuchli SEO bilan ishlaydi. Sayt **Paddle Billing Express Checkout (Google Pay / Apple Pay)** ga tayyor modulli to‘lov qatlami hamda barcha qurilmalarda yuqori tezlik va UX bilan loyihalanadi.

---

## 2. Texnologik Stack va Aniq Versiyalar

| Qatlam | Texnologiya | Versiya / Talab |
|---|---|---|
| **Runtime & Package Manager** | Node.js / Bun | Node `26.12.1+` / Bun `1.4.5+` *(muhitda tasdiqlangan)* |
| **Framework** | Next.js (App Router, Turbopack) | `next@^16.5.3`, `react@^19.1.0`, `react-dom@^19.1.0` |
| **Language** | TypeScript | `typescript@^5.8.0` (`strict: true`) |
| **Styling** | Tailwind CSS v4 | `tailwindcss@^4.1.0`, `@tailwindcss/postcss@^4.1.0`, `clsx`, `tailwind-merge` |
| **Offline Bundled Fonts** | Fontsource Variable | `@fontsource-variable/figtree`, `@fontsource-variable/atkinson-hyperlegible-next`, `@fontsource-variable/ibm-plex-sans`, `@fontsource-variable/nunito-sans`, `@fontsource-variable/manrope` |
| **3D Graphics & Shaders** | Three.js + R3F v9 | `three@^0.188.0`, `@types/three@^0.188.0`, `@react-three/fiber@^9.8.2`, `@react-three/drei@^10.7.9` |
| **UI Motion & Icons** | Motion + Lucide | `motion@^12.x` *(M1 da npm latest bilan aniq versiya pin qilinadi)*, `lucide-react` |
| **State Management** | Zustand | `zustand@^5.1.0` (`useEyeBlinkStore`, theme/font preview state) |
| **Validation** | Zod | `zod@^3.24.0` *(yoki M1 da pin qilinadigan barqaror `^4.x`)* |
| **Payments** | Paddle Billing JS | `@paddle/paddle-js` *(dinamik lazy import faqat `/pricing` va checkout da)* |
| **Testing & Quality** | Vitest + Testing Library + ESLint | `vitest@^3.x`, `@testing-library/react`, `@testing-library/jest-dom`, `eslint`, `eslint-config-next` |

> **Muhim eslatma (Next.js 16):** Rasmiy Next.js 16 konvensiyasiga ko‘ra `middleware.ts` o‘rniga **`src/proxy.ts`** (`export function proxy()`, Node.js runtime) ishlatiladi. Lemon Squeezy 2027-yil 31-martda yopilishi sababli ro‘yxatga kiritilmagan. Kelajakdagi haqiqiy backend (Node.js yoki Rust) va admin dashboard `src/lib/backend/*` adapterlari orqali ulanadi.

---

## 3. To‘liq Papka Strukturasi Daraxti

```text
C:\Users\Pigeon\Documents\EyeKoa-Web\
├── PROJECT_BLUEPRINT.md
├── docs/
│   └── superpowers/
│       ├── specs/
│       │   └── 2026-12-25-eyekoa-web-design.md
│       └── plans/                          # Tasdiqdan keyin writing-plans yaratadi
├── .env.example
├── .gitignore
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
├── vitest.config.ts
├── package.json
├── public/
│   ├── images/
│   │   ├── app-icon.png
│   │   ├── koala/                          # Optimizatsiya qilingan 8 ta 3D Koa pozasi
│   │   │   ├── FOCUS.webp
│   │   │   ├── LOOK_FAR.webp
│   │   │   ├── PAUSE.webp
│   │   │   ├── PEEK.webp
│   │   │   ├── PHONE_REST.webp
│   │   │   ├── REST.webp
│   │   │   ├── REWARD.webp
│   │   │   └── STRICT_BLOCK.webp
│   │   └── screens/                        # EyeKoa/design/ dan optimizatsiya qilingan maketlar
│   │       ├── ui-mockup.webp
│   │       ├── overview.webp
│   │       ├── overlay.webp
│   │       ├── phone-sync.webp
│   │       ├── smart-pause.webp
│   │       ├── strict-mode.webp
│   │       ├── statistics.webp
│   │       ├── settings.webp
│   │       └── breaks.webp
│   └── brand/
│       └── koa-silhouette.svg              # Iris State 2 dagi nozik refleksiya uchun
├── src/
│   ├── proxy.ts                            # Next.js 16 Node.js proxy: locale redirect (en/uz/ru)
│   ├── app/
│   │   ├── globals.css                     # Tailwind v4 + Eucalyptus Dark/Light tokenlari + fontlar
│   │   ├── layout.tsx                      # Minimal root layout
│   │   ├── robots.ts                       # SEO robots.txt
│   │   ├── sitemap.ts                      # 18 ta lokalizatsiya qilingan URL + hreflang
│   │   ├── api/
│   │   │   ├── health/route.ts
│   │   │   ├── waitlist/route.ts
│   │   │   └── webhooks/
│   │   │       └── paddle/route.ts
│   │   └── [locale]/
│   │       ├── layout.tsx                  # Locale HTML lang, ThemeProvider, Navbar, Footer, Org JSON-LD
│   │       ├── opengraph-image.tsx         # Dinamik 1200x630 Eucalyptus OG rasm
│   │       ├── not-found.tsx
│   │       ├── page.tsx                    # Flagship Cinema Landing (8 bo‘lim)
│   │       ├── ecosystem/page.tsx          # Desktop + Mobile Sync + 20-20-20 Science
│   │       ├── download/page.tsx           # OS-aware Download Hub + SHA-256 + Changelog
│   │       ├── pricing/page.tsx            # Free vs Companion Pro + Paddle/Google Pay Checkout
│   │       ├── privacy/page.tsx            # 100% Local-First Privacy Charter
│   │       └── terms/page.tsx              # Terms of Service + 14-Day Refund Policy
│   ├── components/
│   │   ├── three/                          # Har bir fayl < 300 satr, bitta javobgarlik
│   │   │   ├── EyeSceneCanvas.tsx          # Yagona <Canvas>, IntersectionObserver GPU pause, error boundary
│   │   │   ├── OpticalIrisMesh.tsx         # Glass cornea + procedural shader material + pointer/touch NDC
│   │   │   ├── EyelidRig.tsx               # Asimmetrik prujinali kiprik/qovoq blink rig
│   │   │   ├── EucalyptusSpores.tsx        # Desktop <=1200, mobile <=300 botanical zarrachalar
│   │   │   ├── irisShader.ts               # GLSL vertex/fragment shaderlar (FBM stroma + amber collarette)
│   │   │   ├── blinkMath.ts                # Sof TS: asimmetrik blink curve + state cycle helpers (testlanadi)
│   │   │   └── HeroEyeFallback.tsx         # SSR SVG/CSS optik ko‘z fallback (zero CLS, reduced-motion)
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── DualProblemSection.tsx
│   │   │   ├── EyeKoaBridgeSection.tsx     # Inson ko‘zi ↔ Koa hikoya ko‘prigi
│   │   │   ├── EcosystemSyncSection.tsx    # Jonli Desktop + Mobile sinxron sahna
│   │   │   ├── FeatureLabSection.tsx       # Interaktiv sandbox konteyneri
│   │   │   ├── CredibilityRoadmapSection.tsx
│   │   │   ├── FaqSection.tsx
│   │   │   └── FinalCtaSection.tsx
│   │   ├── interactive/
│   │   │   ├── SyncDeviceStage.tsx         # Laptop + telefon umumiy 00:20 taymer simulyatori
│   │   │   ├── DynamicIslandLab.tsx        # VS Code / Cursor / Figma / Zoom interaktiv namoyish
│   │   │   ├── StrictModeHoldLab.tsx       # Mild / Strict (Hold 5s) / Uncompromising sinov
│   │   │   ├── FontThemeLab.tsx            # 6 shrift + Eucalyptus Dark/Light jonli almashtirgich
│   │   │   ├── WaitlistForm.tsx            # Honeypot + Zod client feedback + POST /api/waitlist
│   │   │   └── EarlyBirdModal.tsx          # Paddle kalitlari bo‘lmaganda ochiladigan honestsandbox modal
│   │   ├── layout/
│   │   │   ├── SiteHeader.tsx              # Sticky frosted nav + Lang/Theme switch + mobile drawer
│   │   │   └── SiteFooter.tsx              # Ko‘p ustunli footer + legal havolalar + hello@eyekoa.com
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── GlassCard.tsx
│   │       ├── Badge.tsx
│   │       ├── Accordion.tsx
│   │       ├── ThemeProvider.tsx
│   │       └── JsonLd.tsx
│   ├── lib/
│   │   ├── cn.ts
│   │   ├── siteConfig.ts                   # Yagona tahrirlanadigan config: operator, legal, account.eyekoa.com, release, pricing
│   │   ├── config.ts                       # Server env o‘zgaruvchilari va xavfsiz defaultlar
│   │   ├── backend/
│   │   │   ├── waitlistStore.ts            # WaitlistStoreAdapter (backend/webhook/dev JSONL sink)
│   │   │   └── idempotencyStore.ts         # EventIdempotencyStore (webhook deduplication interface)
│   │   ├── i18n/
│   │   │   ├── config.ts                   # locales: ['en', 'uz', 'ru'], defaultLocale: 'en'
│   │   │   ├── types.ts
│   │   │   ├── en.ts
│   │   │   ├── uz.ts
│   │   │   └── ru.ts
│   │   ├── payments/
│   │   │   ├── types.ts                    # PaymentAdapter, CheckoutRequest, CheckoutResult
│   │   │   ├── paddleAdapter.ts            # Paddle.js lazy load + variant: 'express' (Google/Apple Pay)
│   │   │   ├── previewAdapter.ts           # Early Bird waitlist fallback
│   │   │   ├── getPaymentAdapter.ts        # Env asosida adapter tanlovchi factory
│   │   │   └── verifyPaddleSignature.ts    # Sof HMAC-SHA256 + timestamp skew + timingSafeEqual
│   │   ├── seo/
│   │   │   ├── metadata.ts                 # generatePageMetadata helper (canonical + hreflang)
│   │   │   └── structuredData.ts           # Organization, SoftwareApplication, Product, FAQPage
│   │   └── validation/
│   │       └── waitlistSchema.ts           # Shared Zod schema (client & server)
│   └── store/
│       ├── useEyeBlinkStore.ts             # Hero 3D blink cycle, wave pulse, pause state
│       └── usePreferencesStore.ts          # Preview font & theme preferences
└── tests/
    ├── blinkMath.test.ts
    ├── i18nCompleteness.test.ts
    ├── verifyPaddleSignature.test.ts
    ├── waitlistRoute.test.ts
    ├── paddleWebhookRoute.test.ts
    └── seoHelpers.test.ts
```

---

## 4. Ma’lumotlar Modeli va Asosiy Turlar (Data Models)

```ts
export type Locale = "en" | "uz" | "ru";
export type ThemeMode = "dark" | "light";
export type ComfortFont = "figtree" | "atkinson" | "plex" | "nunito" | "manrope" | "system";
export type PlatformInterest = "windows" | "macos" | "android" | "ios" | "all";

/** Hero 3D eye blink state cycle (0 -> 1 -> 2 -> 0) */
export type EyeAtmosphereMode = "strain" | "reset" | "sanctuary";

export interface EyeBlinkState {
  mode: EyeAtmosphereMode;
  blinkCount: number;
  isBlinking: boolean;
  autoBlinkEnabled: boolean;
  lastBlinkAt: number;
  triggerBlink: (source: "auto" | "pointer" | "button" | "keyboard") => void;
  completeBlink: () => void;
  setAutoBlinkEnabled: (enabled: boolean) => void;
}

export interface WaitlistEntry {
  email: string;
  locale: Locale;
  platformInterest: PlatformInterest;
  earlyBird: boolean;
  source: "hero" | "pricing_modal" | "download" | "footer";
  website?: string; // honeypot — bo‘sh bo‘lishi shart
}

export interface PricingPlan {
  id: "desktop_free" | "companion_pro";
  priceUsd: number;
  billingCycle: "free" | "one_time"; // [Architect Call] v1 UI is one-time only; adapter stays extensible
  paddlePriceIdEnvKey?: "NEXT_PUBLIC_PADDLE_PRO_PRICE_ID";
  highlighted?: boolean;
}

export interface ReleaseChannel {
  version: string;
  platform: "windows" | "macos" | "android" | "ios";
  status: "live" | "coming_soon" | "beta";
  downloadUrl: string | null;
  sha256: string | null;
  sizeLabel: string;
  releasedAt: string;
}

export interface PaddleWebhookEvent {
  event_id: string;
  event_type: "transaction.completed" | "subscription.activated" | "subscription.canceled" | string;
  occurred_at: string;
  data: Record<string, unknown>;
}
```

---

## 5. API va Komponent Kontraktlari

### `GET /api/health`
- **Response `200 OK`:**
  ```json
  { "status": "ok", "timestamp": "2026-12-25T17:30:00.000Z", "paymentMode": "preview" }
  ```

### `POST /api/waitlist`
- **Request JSON:** `WaitlistEntry` (Zod bilan qat'iy tekshiriladi).
- **Responses:**
  - `201 Created`: `{ ok: true, id: string, messageKey: "waitlist.success" }`
  - `400 Bad Request`: `{ ok: false, error: "validation_error", issues: [...] }` (noto‘g‘ri email, noma'lum locale/platforma, buzilgan JSON)
  - `429 Too Many Requests`: `{ ok: false, error: "rate_limited" }`
  - `503 Service Unavailable`: `{ ok: false, error: "waitlist_not_configured" }` (`[Architect Call]` — `NODE_ENV=production` da real persistence/webhook o‘rnatilmagan bo‘lsa jim yutmasdan xato qaytaradi)
  - `200 OK` (honeypot to‘ldirilgan bo‘lsa — botga jim rad etish, yozilmaydi)
- **Xavfsizlik:** Email kichik harfga normallashtiriladi, uzunligi cheklanadi (`<= 254`), `Retry-After` sarlavhasi bilan rate-limit qo‘llanadi. Development muhitida lokal JSONL/memory dev sink ishlaydi; production sink (Resend/Supabase/Webhook) tasdiqlangach ulanadi.

### `POST /api/webhooks/paddle`
- **Required Header:** `Paddle-Signature: ts=<unix_seconds>;h1=<hex_hmac_sha256>`
- **Tekshiruv:** Xom `request.text()` tanasi `${ts}:${rawBody}` formatida `PADDLE_WEBHOOK_SECRET` bilan HMAC-SHA256 qilinib `crypto.timingSafeEqual` orqali solishtiriladi; timestamp farqi `> 300s` bo‘lsa rad etiladi.
- **Responses:**
  - `200 OK`: `{ received: true, eventId: string, duplicate?: boolean }`
  - `400 Bad Request`: `{ error: "invalid_payload" }`
  - `401 Unauthorized`: `{ error: "invalid_signature" }`
  - `503 Service Unavailable`: `{ error: "webhook_not_configured" }` (agar `PADDLE_WEBHOOK_SECRET` o‘rnatilmagan bo‘lsa)

### `PaymentAdapter` Kontrakti (`src/lib/payments/types.ts`)
```ts
export interface CheckoutRequest {
  planId: PricingPlan["id"];
  locale: Locale;
  customerEmail?: string;
}

export interface CheckoutResult {
  mode: "paddle" | "preview";
  status: "opened" | "preview_modal" | "error";
  message?: string;
}

export interface PaymentAdapter {
  readonly mode: "paddle" | "preview";
  isConfigured(): boolean;
  openCheckout(request: CheckoutRequest): Promise<CheckoutResult>;
}
```
- **Muhim:** `PaddleExpressAdapter` faqat `variant: 'express'` bilan ishga tushiriladi, shunda Android/Chrome'da **Google Pay**, iOS/Safari'da **Apple Pay** avtomatik birinchi chiqadi.

### Environment Variables (`.env.example`)
```env
NEXT_PUBLIC_SITE_URL=https://eyekoa.com
NEXT_PUBLIC_ACCOUNT_URL=https://account.eyekoa.com
NEXT_PUBLIC_ACCOUNT_PORTAL_ENABLED=false
NEXT_PUBLIC_RELEASE_WINDOWS_URL=https://releases.eyekoa.com/EyeKoa_0.1.0_x64-setup.exe
NEXT_PUBLIC_RELEASE_WINDOWS_SHA256=
NEXT_PUBLIC_WINDOWS_CODE_SIGNED=false
NEXT_PUBLIC_PADDLE_ENV=sandbox
NEXT_PUBLIC_PADDLE_CLIENT_TOKEN=
NEXT_PUBLIC_PADDLE_PRO_PRICE_ID=
PADDLE_WEBHOOK_SECRET=
BACKEND_API_URL=
BACKEND_API_KEY=
WAITLIST_WEBHOOK_URL=
```

---

## 6. Test va Verifikatsiya Protokoli

### Buyruqlar
```powershell
bun run typecheck   # tsc --noEmit
bun run lint        # eslint .
bun test            # vitest run
bun run build       # next build
```

### Qamrab olinadigan asosiy va edge-case testlar
- **`blinkMath.test.ts`:** `0..1..0` asimmetrik blink curve chegaralari, `strain -> reset -> sanctuary -> strain` sikli, manfiy/katta vaqt qiymatlari.
- **`i18nCompleteness.test.ts`:** `en`, `uz`, `ru` lug‘atlaridagi barcha kalitlar 100% bir xil tuzilishga ega ekanligi, bo‘sh matn yo‘qligi.
- **`verifyPaddleSignature.test.ts`:** To‘g‘ri imzo (`true`), o‘zgartirilgan body (`false`), noto‘g‘ri/bo‘sh header (`false`), eskirgan timestamp (`>300s`, `false`), turlicha uzunlikdagi hex bufferlar crash bermasligi.
- **`waitlistRoute.test.ts`:** To‘g‘ri so‘rov (`201`), bo‘sh/noto‘g‘ri email (`400`), juda uzun email (`>254`, `400`), buzilgan JSON (`400`), honeypot (`200`, saqlanmaydi), rate-limit (`429`).
- **`paddleWebhookRoute.test.ts`:** Secret yo‘q (`503`), noto‘g‘ri imzo (`401`), to‘g‘ri `transaction.completed` (`200`), qayta yuborilgan `event_id` idempotentligi (`duplicate: true`).
- **`seoHelpers.test.ts`:** `alternates.languages` (`en`, `uz`, `ru`, `x-default`), canonical URL formatlash, JSON-LD validligi.
- **Qo‘lda / Visual Tekshiruv:** `375px`, `768px`, `1024px`, `1440px` ekranlarda gorizontal skroll yo‘qligi; `prefers-reduced-motion` da SSR SVG ko‘z fallback; Dark/Light kontrast `>= 4.5:1`; WebGL offscreen pause; konsolda 0 xato.

---

## 7. Mustaqil Tekshiriladigan Milestone’lar (M1–M7)

| Milestone | Nima qilinadi | Tekshirish mezoni |
|---|---|---|
| **M1: Foundation & Assets** | Next.js 16 + Tailwind v4 + Eucalyptus Dark/Light tokenlari + 5 bundled Fontsource shriftlari + `en`/`uz`/`ru` routing (`proxy.ts`/`middleware.ts` tekshirilgan) + Koa/mockup aktivlarini optimizatsiya qilib ko‘chirish. | `bun run typecheck`, `bun run build`, `/en`, `/uz`, `/ru` javob beradi. |
| **M2: 3D Optical Eye Engine** | `irisShader.ts` (GLSL FBM + amber collarette + caustic wave), `OpticalIrisMesh.tsx`, `EyelidRig.tsx`, `EucalyptusSpores.tsx` (1200/300 ceiling), `EyeSceneCanvas.tsx` (single `<Canvas>` + `IntersectionObserver` pause), `HeroEyeFallback.tsx`, `useEyeBlinkStore.ts`. | `blinkMath.test.ts` pass; WebGL va SVG fallback ikkalasi silliq; touch + pointer + button blink ishlaydi. |
| **M3: Flagship Landing Page** | `/[locale]/page.tsx` da 8 ta to‘liq bo‘lim: Hero, Dual Problem, **Human Eye ↔ Koa Bridge**, **Desktop + Mobile Sync Stage**, **Interactive Feature Lab** (Dynamic Island, Strict Hold 5s, Font/Theme Lab), Science/Metrics/Grant Roadmap, FAQ, Final CTA. | `i18nCompleteness.test.ts` pass; barcha interaktiv lablar va responsive layout 375–1440px tekshirilgan. |
| **M4: Multi-Page Startup Hub** | `/ecosystem`, `/download` (OS-aware + SHA-256 + Changelog), `/pricing` (Free vs Companion Pro), `/privacy`, `/terms` (14 kunlik refund) sahifalari `EN`/`UZ`/`RU` va Dark/Light da. | `bun run build` barcha 18 lokalizatsiya qilingan routeni xatosiz yig‘adi. |
| **M5: Payments & API Layer** | `PaymentAdapter` (`PaddleExpressAdapter` Google Pay/Apple Pay + `EarlyBirdPreviewAdapter`), `/api/health`, `/api/waitlist`, `/api/webhooks/paddle` HMAC tekshiruvi, `.env.example`. | `verifyPaddleSignature`, `waitlistRoute`, `paddleWebhookRoute` testlari 100% pass. |
| **M6: Technical SEO & Perf** | `generateMetadata` + `hreflang`, `sitemap.ts`, `robots.ts`, dinamik `opengraph-image.tsx`, JSON-LD (`Organization`, `SoftwareApplication`, `Product`, `FAQPage`), bundle/LCP/CLS optimizatsiyasi. | `seoHelpers.test.ts` pass; `/sitemap.xml`, `/robots.txt`, OG rasm `200 OK`; `bun run build` clean. |
| **M7: Final QA & Audit** | To‘liq `typecheck` + `lint` + `test` + `build` + dev/prod serverda vizual va konsol tekshiruvi (desktop + mobile + reduced-motion). | Nol TS/lint/build xato, nol console error, barcha testlar yashil. |
