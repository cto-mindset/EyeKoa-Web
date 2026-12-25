// Uzbek UI dictionary for EyeKoa-Web shared layout, metadata, and bootstrap shell.
import type { Dictionary } from "@/lib/i18n/types";
import { landingUz } from "@/lib/i18n/landing.uz";
import { pagesUz } from "@/lib/i18n/pages.uz";
import { pagesTokens as t } from "@/lib/i18n/pagesConfigValues";
import { waitlistUz } from "@/lib/i18n/waitlist";

export const uz: Dictionary = {
  meta: {
    siteName: t.brandName,
    defaultTitle: `${t.brandName} — Ko'zingizga dam bering. Faqat kompyuterga emas.`,
    defaultDescription:
      "Rust'da qurilgan sokin 20-20-20 ko'z himoyachisi: dasturlash muhiti uchun Dynamic Island va tanaffusda doomscrolling'ni to'xtatadigan lokal Wi-Fi Phone Sync.",
  },
  nav: {
    homeLabel: `${t.brandName} bosh sahifa`,
    ecosystem: "Ekotizim",
    download: "Yuklab olish",
    pricing: "Narxlar",
    account: "Hisob",
    downloadCta: `Yuklab olish ${t.winVersion}`,
    themeToLight: "Yorug' Soft Light mavzusiga o'tish",
    themeToDark: "Qorong'i Eucalyptus Dark mavzusiga o'tish",
    openMenu: "Menyuni ochish",
    closeMenu: "Menyuni yopish",
    languageLabel: "Til",
  },
  footer: {
    tagline: "Chuqur fokusni hurmat qiluvchi, kompyuter va telefon uchun sokin 20-20-20 ko'z hamrohi.",
    productHeading: "Mahsulot",
    legalHeading: "Ishonch va huquq",
    contactHeading: "Aloqa",
    ecosystem: "Ekotizim va Sync",
    download: "Yuklab olish markazi",
    pricing: "Narxlar",
    account: "Shaxsiy kabinet",
    privacy: "Maxfiylik nizomi",
    terms: "Shartlar va qaytarish",
    refundSummary: `Companion Pro litsenziyalari uchun ${t.refundDays} kunlik qaytarish kafolati.`,
    operatorLine: `${t.operatorName} (${t.operatorCountry}) tomonidan boshqariladi.`,
    rights: `Copyright © 2026 ${t.brandName}. Barcha huquqlar himoyalangan.`,
    scienceNote: "AAO 20-20-20 tavsiyalari va ilmiy pirpirash tadqiqotlariga asoslangan.",
  },
  notFound: {
    eyebrow: "404 · Sahifa topilmadi",
    title: "Bu yo'l qo'riqxonadan tashqariga chiqib ketdi",
    description:
      `Siz izlagan sahifa mavjud emas yoki ko'chirilgan. ${t.brandName} bosh sahifasiga qayting yoki yuklab olish bo'limiga o'ting.`,
    primaryCta: "Bosh sahifaga qaytish",
    secondaryCta: "Yuklab olish markazi",
  },
  heroShell: {
    badge: `${t.brandName} ${t.winVersion} · Windows uchun tayyor`,
    title: "Ko'zingizga dam bering. Faqat kompyuterga emas.",
    subtitle:
      "Rust'da qurilgan sokin 20-20-20 ko'z himoyachisi. Yumshoq tanaffuslar, dasturlash muhiti uchun Dynamic Island va yaqinlashayotgan lokal Wi-Fi Phone Sync.",
    primaryCta: "Windows uchun yuklab olish",
    secondaryCta: "Ekotizimni ko'rish",
    meta: `${t.winSize} o'rnatgich · ${t.winRam} RAM · 100% lokal · Akkauntsiz`,
  },
  roadmap: {
    windows: {
      title: `Windows ${t.winVersion} tayyor`,
      summary: "Dynamic Island, Aqlli pauza va 6 ta ko'zga qulay shriftga ega Rust/Tauri desktop ilovasi.",
    },
    macos: {
      title: "macOS Native va imzolangan yangilanishlar",
      summary: "Apple Silicon va Intel uchun notarial tasdiqlangan o'rnatgich va avtomatik yangilanishlar.",
    },
    mobile: {
      title: "Android va iOS Phone Sync v2",
      summary: "Tanaffusda Instagram, Telegram, TikTok va YouTube'ni sokin to'suvchi lokal Wi-Fi sinxronizatsiyasi.",
    },
    enterprise: {
      title: "Jamoalar va korxonalar uchun ko'z salomatligi",
      summary: "Maxfiylikni saqlovchi o'rnatish paketlari va dasturchi jamoalar uchun ergonomik sozlamalar.",
    },
  },
  common: {
    live: "Ishlamoqda",
    comingSoon: "Tez kunda",
    skipToContent: "Asosiy kontentga o'tish",
    localLabel: "100% lokal",
  },
  landing: landingUz,
  pages: pagesUz,
  waitlist: waitlistUz,
};
