// English copy for /ecosystem, /download, and /pricing pages using siteConfig tokens.
import type { PagesDictionary } from "@/lib/i18n/pages.types";
import { pagesTokens as t } from "@/lib/i18n/pagesConfigValues";
import { privacyEn, termsEn } from "@/lib/i18n/legal.en";

export const pagesEn: PagesDictionary = {
  ecosystem: {
    eyebrow: "Ecosystem & Science",
    title: "One calm rhythm across desktop and phone",
    subtitle:
      "EyeKoa pairs a featherweight Rust desktop companion with local Wi-Fi mobile sync so resting your monitor does not turn into 20 seconds of phone scrolling.",
    archHeading: "Local Wi-Fi Sync Architecture",
    archSubtitle:
      "Pairing happens directly on your local network. Zero cloud relay, zero mandatory accounts, and zero screen content leaving the room.",
    diagramAriaLabel:
      "Architecture diagram showing Desktop Tauri v2 plus Rust connected via Local Wi-Fi Pairing with Zero Cloud to Mobile Companion Shield Lock",
    diagramNodes: {
      desktopTitle: "Desktop Companion",
      desktopSub: `Tauri v2 + Rust · ${t.winSize} installer · ${t.winRam} idle RAM`,
      desktopBadge: `${t.winVersion} Live`,
      linkTitle: "Local Wi-Fi Pairing",
      linkSub: "Direct LAN break & pause signals",
      linkBadge: "Zero Cloud",
      mobileTitle: "Mobile Companion",
      mobileSub: "Shield Lock keeps breaks calm on Android & iOS",
      mobileBadge: "Shield Lock",
      mobileApps: "Instagram · Telegram · TikTok · YouTube",
    },
    comparisonHeading: "Desktop-Only Timers vs. EyeKoa Ecosystem",
    comparisonSubtitle:
      "An honest breakdown of where simple reminder utilities stop and cross-device eye care begins.",
    colCriterion: "Capability",
    colDesktopTimers: "Desktop-Only Timers",
    colEyeKoa: "EyeKoa Ecosystem",
    comparisonRows: [
      {
        criterion: "IDE Dynamic Island",
        desktopTimers: "Often steals keyboard focus with modal popups",
        eyekoa: "Top-center non-blocking pill keeps code flow intact",
      },
      {
        criterion: "Game / Call Smart Pause",
        desktopTimers: "Manual snooze during Zoom, Meet, or fullscreen play",
        eyekoa: "Auto-detects active calls and fullscreen sessions silently",
      },
      {
        criterion: "Phone Sync Anti-Doomscrolling",
        desktopTimers: "Not supported — PC locks while phone stays wide open",
        eyekoa: `Local Wi-Fi Shield Lock planned in ${t.mobileTarget}`,
      },
      {
        criterion: "Local-First Privacy",
        desktopTimers: "Frequently relies on cloud sync or account sign-in",
        eyekoa: "100% local storage, zero telemetry, zero required account",
      },
      {
        criterion: "Native Rust Footprint",
        desktopTimers: "Heavy Electron runtimes often exceed 150 MB RAM",
        eyekoa: `Tauri v2 + Rust: ${t.winSize} installer and ${t.winRam} idle RAM`,
      },
    ],
    scienceHeading: "Clinical & Scientific Grounding",
    scienceBody:
      "The American Academy of Ophthalmology recommends the 20-20-20 habit: every 20 minutes, look at an object at least 20 feet away for 20 seconds to relax focusing muscles. Peer-reviewed research also documents reduced and incomplete blinking during prolonged screen tasks, contributing to dry-eye discomfort.",
    scienceDisclaimer:
      "EyeKoa translates established ergonomic habits into calm software reminders. It is a wellness tool, not a medical device, and makes no diagnostic or therapeutic claims.",
    sources: {
      aao: "AAO — Computers, Digital Devices and Eye Strain (20-20-20)",
      blinkRate: "Patel et al. (1991) — Blink rate during visual display unit use",
      incompleteBlinks: "Portello et al. (2013) — Incomplete blinks & computer vision",
    },
    galleryHeading: "Inside the real EyeKoa interface",
    gallerySubtitle:
      "Calibrated eucalyptus glass surfaces built for low glare across late-night coding and daylight work.",
    galleryItems: [
      {
        id: "phone-sync",
        title: "Phone Sync pairing",
        caption: "Pair your smartphone over local Wi-Fi so social feeds pause in step with your desktop break.",
        alt: "EyeKoa Phone Sync interface showing local Wi-Fi device pairing and app shields",
      },
      {
        id: "smart-pause",
        title: "Smart Pause detection",
        caption: "Quietly steps aside for fullscreen games, video calls, and screen-sharing sessions.",
        alt: "EyeKoa Smart Pause rules screen for automatic call and fullscreen detection",
      },
      {
        id: "strict-mode",
        title: "Break strictness modes",
        caption: "Choose Mild, 5-second hold-to-skip Strict, or Uncompromising break protection.",
        alt: "EyeKoa Strict Mode settings showing Mild, Strict, and Uncompromising levels",
      },
      {
        id: "statistics",
        title: "Local-only statistics",
        caption: "Calm break consistency tracking stored strictly on your own device with zero telemetry.",
        alt: "EyeKoa local statistics screen displaying completed daily eye breaks",
      },
    ],
    ctaTitle: "Ready to experience calmer breaks?",
    ctaSubtitle: `Install ${t.brandName} Desktop free on Windows (${t.winVersion}) or review Companion Pro Early Bird details.`,
    ctaPrimary: `Download ${t.winVersion}`,
    ctaSecondary: "View Pricing",
  },
  download: {
    eyebrow: "Download Hub",
    title: "Install EyeKoa on your device",
    subtitle:
      "OS-aware downloads backed by native Rust performance. Start free on Windows today and follow upcoming notarized builds below.",
    detectedBadge: "Recommended for your device",
    liveBadge: "Live now",
    upcomingBadge: "Upcoming",
    sizeLabel: "Installer",
    ramLabel: "Idle RAM",
    versionLabel: "Version",
    releasedLabel: "Released",
    downloadWindowsBtn: `Download Windows ${t.winVersion}`,
    unavailableLabel: "Coming soon",
    shaLabel: "SHA-256 checksum",
    copySha: "Copy SHA-256",
    copiedSha: "Copied",
    copyShaError: "Clipboard unavailable — select and copy manually.",
    smartScreenTitle: "Windows SmartScreen notice (early build)",
    smartScreenBody:
      `This early build is not yet EV code-signed, so Windows Defender SmartScreen may display an 'Unknown publisher' prompt. Choose More info → Run anyway only after verifying the download source matches ${t.domain}.`,
    notifyAnchorLabel: "Join release waitlist",
    waitlistHeading: "Release notifications for macOS, Android & iOS",
    waitlistSubtitle:
      "No accounts or spam — just one concise email when notarized macOS builds or Phone Sync v2 open for your platform.",
    waitlistSlotNote:
      `Interactive waitlist sign-up connects here in the next release wave. Until then, reach us anytime at ${t.contactEmail}.`,
    waitlistEmailLabel: "Direct contact",
    platforms: {
      windows: {
        name: "Windows",
        tagline: "Native Tauri v2 + Rust desktop app (x64).",
        statusLabel: "Live",
        etaNote: `Released ${t.winReleasedAt}`,
      },
      macos: {
        name: "macOS",
        tagline: "Apple Silicon & Intel builds with notarized updates.",
        statusLabel: "Planned",
        etaNote: `Target: ${t.macosTarget}`,
      },
      android: {
        name: "Android",
        tagline: "Local Wi-Fi Phone Sync & Shield Lock companion.",
        statusLabel: "Planned",
        etaNote: `Target: ${t.mobileTarget}`,
      },
      ios: {
        name: "iOS",
        tagline: "Calm break mirror & Screen Time companion sync.",
        statusLabel: "Planned",
        etaNote: `Target: ${t.mobileTarget}`,
      },
    },
    changelogHeading: "Release Notes",
    changelogSubtitle: "Transparent build notes for every shipped EyeKoa release.",
    changelog: [
      {
        version: t.winVersion,
        date: t.winReleasedAt,
        badge: "Initial public release",
        highlights: [
          `Compact ${t.winSize} native Rust/Tauri installer averaging ${t.winRam} idle RAM.`,
          "Non-blocking Dynamic Island pill for IDEs and editors.",
          "Smart Pause detection for fullscreen apps and video calls.",
          "Three strictness modes: Mild, Strict (Hold 5s), and Uncompromising.",
          "Six offline bundled eye-comfort fonts with Eucalyptus Dark & Soft Light themes.",
        ],
      },
    ],
  },
  pricing: {
    eyebrow: "Transparent Pricing",
    title: "Free desktop core. One-time Companion Pro.",
    subtitle:
      "No dark-pattern subscriptions or paywalled health timers. Keep EyeKoa Desktop free forever, and upgrade once when Phone Sync v2 ships.",
    free: {
      name: "EyeKoa Desktop",
      badge: "Free forever",
      billingLabel: "No credit card · No account",
      description: "Everything you need for calm 20-20-20 breaks while coding, designing, or reading on PC.",
      features: [
        "Dynamic Island non-blocking break pill",
        "Smart Pause for fullscreen games & video calls",
        "Mild, Strict (Hold 5s), and Uncompromising modes",
        "6 offline bundled eye-comfort fonts & 2 themes",
        "100% local storage with zero telemetry",
      ],
      cta: `Download Free (${t.winVersion})`,
    },
    pro: {
      name: "Companion Pro",
      badge: "Early Bird · One-Time",
      billingLabel: `One-time license · ${t.refundDays}-day refund`,
      description:
        "Adds cross-device protection so your phone rests alongside your workstation with zero cloud relay.",
      features: [
        "Everything included in EyeKoa Desktop Free",
        "Android & iOS Phone Sync v2 over local Wi-Fi",
        "Shield Lock for Instagram, Telegram, TikTok & YouTube",
        "Personal license across your paired devices",
        `${t.refundDays}-day straightforward refund guarantee`,
      ],
      cta: "Reserve Early Bird Access",
    },
    expressBadgeTitle: "Express Checkout via Paddle Billing",
    expressBadgeNote:
      "Paddle Billing acts as Merchant of Record when live checkout activates — enabling native wallet express checkout and local tax invoices without storing card details on EyeKoa.",
    paymentMethods: {
      googlePay: "Google Pay",
      applePay: "Apple Pay",
      cards: "Major Cards",
      mor: "Paddle Billing MoR",
    },
    previewNoticeTitle: "Early Bird Preview Mode",
    previewNoticeBody:
      `Live checkout opens alongside Phone Sync v2 (${t.mobileTarget}). You are not charged today — leave your interest through our release waitlist or email ${t.contactEmail} for early-access inquiries.`,
    previewNoticeCta: "Go to Release Waitlist",
    previewNoticeContactLabel: `Email ${t.contactEmail}`,
    liveCheckoutHint: "Express checkout is enabled via Paddle Billing.",
    faqHeading: "Billing & Licensing FAQ",
    faqSubtitle: "Straightforward answers about Paddle Billing, Express Checkout, and refunds.",
    faq: [
      {
        id: "one-time",
        question: `Is Companion Pro (${t.proPrice}) really a one-time payment?`,
        answer:
          `Yes. Early Bird Companion Pro is modeled as a one-time ${t.proPrice} license for v2 cross-device Phone Sync features, with no recurring monthly charge.`,
      },
      {
        id: "wallets",
        question: "Will Google Pay and Apple Pay be supported?",
        answer:
          "Yes. When live billing opens, Paddle Billing Express Checkout automatically surfaces Google Pay on supported Android/Chrome devices and Apple Pay on iOS/Safari alongside cards.",
      },
      {
        id: "paddle-mor",
        question: "Who processes payments and tax invoices?",
        answer:
          "Paddle Billing acts as our Merchant of Record, handling checkout security, VAT/sales tax calculation, receipts, and payment compliance. EyeKoa never touches raw card details.",
      },
      {
        id: "refunds",
        question: `How does the ${t.refundDays}-day refund policy work?`,
        answer:
          `Send your order email or Paddle transaction ID to ${t.contactEmail} within ${t.refundDays} days of purchase and we will process a full refund back to your original payment method.`,
      },
    ],
  },
  privacy: privacyEn,
  terms: termsEn,
};