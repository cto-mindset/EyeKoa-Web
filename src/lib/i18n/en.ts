// English UI dictionary for EyeKoa-Web shared layout, metadata, and bootstrap shell.
import type { Dictionary } from "@/lib/i18n/types";
import { landingEn } from "@/lib/i18n/landing.en";
import { pagesEn } from "@/lib/i18n/pages.en";
import { pagesTokens as t } from "@/lib/i18n/pagesConfigValues";
import { waitlistEn } from "@/lib/i18n/waitlist";

export const en: Dictionary = {
  meta: {
    siteName: t.brandName,
    defaultTitle: `${t.brandName} — Rest your eyes. Not just your desktop.`,
    defaultDescription:
      "A calm 20-20-20 eye-care companion built in Rust with a non-blocking Dynamic Island for coding apps and local Wi-Fi Phone Sync to stop break-time doomscrolling.",
  },
  nav: {
    homeLabel: `${t.brandName} home`,
    ecosystem: "Ecosystem",
    download: "Download",
    pricing: "Pricing",
    account: "Account",
    downloadCta: `Download ${t.winVersion}`,
    themeToLight: "Switch to Soft Light theme",
    themeToDark: "Switch to Eucalyptus Dark theme",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    languageLabel: "Language",
  },
  footer: {
    tagline: "Calm eye-rest & 20-20-20 companion built to respect deep focus on desktop and mobile.",
    productHeading: "Product",
    legalHeading: "Trust & Legal",
    contactHeading: "Contact",
    ecosystem: "Ecosystem & Sync",
    download: "Download Hub",
    pricing: "Pricing",
    account: "Account Portal",
    privacy: "Privacy Charter",
    terms: "Terms & Refunds",
    refundSummary: `${t.refundDays}-day refund policy for Companion Pro licenses.`,
    operatorLine: `Operated by ${t.operatorName} in ${t.operatorCountry}.`,
    rights: `Copyright © 2026 ${t.brandName}. All rights reserved.`,
    scienceNote: "Grounded in AAO 20-20-20 guidance and published blink-rate research.",
  },
  notFound: {
    eyebrow: "404 · Page not found",
    title: "This path wandered outside the sanctuary",
    description:
      `The page you requested does not exist or moved. Return to the ${t.brandName} flagship page or head straight to downloads.`,
    primaryCta: "Back to Home",
    secondaryCta: "Open Download Hub",
  },
  heroShell: {
    badge: `${t.brandName} ${t.winVersion} · Windows Live`,
    title: "Rest your eyes. Not just your desktop.",
    subtitle:
      "A calm 20-20-20 eye-care companion built in Rust. Gentle breaks, a non-blocking Dynamic Island for coding apps, and upcoming local Wi-Fi Phone Sync.",
    primaryCta: "Download for Windows",
    secondaryCta: "Explore Ecosystem",
    meta: `${t.winSize} installer · ${t.winRam} RAM · 100% local · No account`,
  },
  roadmap: {
    windows: {
      title: `Windows ${t.winVersion} Live`,
      summary: "Native Rust/Tauri desktop app with Dynamic Island, Smart Pause, and 6 eye-comfort fonts.",
    },
    macos: {
      title: "macOS Native & Signed Auto-Updates",
      summary: "Apple Silicon & Intel builds with notarized installers and seamless background updates.",
    },
    mobile: {
      title: "Android & iOS Phone Sync v2",
      summary: "Local Wi-Fi pairing that calmly shields Instagram, Telegram, TikTok, and YouTube during breaks.",
    },
    enterprise: {
      title: "Team & Enterprise Eye Wellness",
      summary: "Privacy-first deployment packs and opt-in ergonomic health defaults for engineering teams.",
    },
  },
  common: {
    live: "Live",
    comingSoon: "Coming soon",
    skipToContent: "Skip to main content",
    localLabel: "100% Local",
  },
  landing: landingEn,
  pages: pagesEn,
  waitlist: waitlistEn,
};
