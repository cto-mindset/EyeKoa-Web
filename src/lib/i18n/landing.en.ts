// English copy for EyeKoa-Web's 8-section flagship landing page and interactive feature labs.
import type { LandingDictionary } from "@/lib/i18n/landingTypes";
import { landingTokens as t } from "@/lib/i18n/landingConfigValues";

export const landingEn: LandingDictionary = {
  hero: {
    badge: `EyeKoa ${t.winVersion} · Windows Live`,
    title: "Rest your eyes. Not just your desktop.",
    subtitle:
      "A calm 20-20-20 eye-care companion built in Rust. Non-blocking Dynamic Island reminders for coding apps, and upcoming local Wi-Fi Phone Sync that keeps breaks free of doomscrolling.",
    primaryCta: "Download for Windows",
    secondaryCta: "Explore Ecosystem",
    blinkButton: "Blink Now",
    blinkAria: "Trigger a calm optical eye blink and advance the visual state",
    autoBlinkOn: "Auto-blink on",
    autoBlinkOff: "Auto-blink paused",
    blinksLabel: "Blinks",
    eyeAriaLabel: "Interactive optical eye — click, tap, or press Enter to blink",
    statesAriaLabel: "Optical blink narrative states",
    meta: `${t.winSize} installer · ${t.winRam} RAM · 100% local · No account`,
    states: {
      strain: {
        label: "Digital Strain",
        caption: "On screens, blink rate drops drastically — eyes dry out in silence.",
      },
      reset: {
        label: "Optical Blink Reset",
        caption: "20-20-20 reset: relax your ciliary muscles for 20 calm seconds.",
      },
      sanctuary: {
        label: "Koa Sanctuary",
        caption: "Calm eye care meets Koa — quiet canopy rest without breaking your flow.",
      },
    },
  },
  problem: {
    title: "Why eye-care timers fail in real work",
    subtitle:
      "Two quiet friction points break most 20-20-20 tools on day one: aggressive desktop locks and the phone waiting in your pocket.",
    desktop: {
      tag: "Desktop fatigue",
      title: "Aggressive popups wreck deep focus and live calls",
      body: "Most break apps force full-screen walls over ranked games, Zoom presentations, and active debugging sessions. Users disable them within a week.",
      points: [
        "Interrupts fullscreen games, screenshares, and meetings",
        "Steals keyboard focus right in the middle of a line of code",
        "Ships heavy background runtimes for a simple timer",
      ],
      imageAlt: "EyeKoa Smart Pause screen showing automatic detection for calls and fullscreen apps",
    },
    mobile: {
      tag: "The 20-second gap",
      title: "When the PC locks, hands reach straight for the phone",
      body: "Resting a monitor for 20 seconds only to scroll Instagram, Telegram, or TikTok swaps one glowing close-up rectangle for an even closer one.",
      points: [
        "Desktop-only blockers cannot calm mobile habits",
        "Doomscrolling keeps focusing muscles locked near",
        "Cloud timers often demand accounts just to sync a break",
      ],
      imageAlt: "EyeKoa Phone Sync screen illustrating local Wi-Fi pairing between laptop and smartphone",
    },
  },
  bridge: {
    title: "Why a Human Eye and a Koala?",
    subtitle:
      "Two symbols, one contract: biological sensitivity met with unhurried protection inside the eucalyptus canopy.",
    eyePillarTitle: "The Human Eye",
    eyePillarBody:
      "Fragile optics built for sunlit horizons, not glowing panes two feet away. Under deep concentration, blink rate drops and dryness builds unnoticed.",
    koaPillarTitle: "Koa, your calm guardian",
    koaPillarBody:
      "Wearing rounded lenses among eucalyptus leaves, Koa paces your rest without nagging, guilt, or siren alerts — appearing only when your eyes need space.",
    focusAlt: "Koa 3D mascot sitting calmly with glasses during a focused work session",
    galleryHeading: "Every moment of a rest cycle, guided by Koa",
    poses: {
      PEEK: {
        title: "Gentle heads-up",
        trigger: "Peeks softly in the Dynamic Island before a break arrives.",
        alt: "Koa peeking quietly over an edge to preview an upcoming break",
      },
      REST: {
        title: "Canopy break",
        trigger: "Settles in when your 20-second or long break begins.",
        alt: "Koa resting calmly with eyes closed during a scheduled screen break",
      },
      LOOK_FAR: {
        title: "Look 20 feet away",
        trigger: "Reminds your eyes to soften focus toward a distant window or wall.",
        alt: "Koa looking calmly into the distance to encourage far-focus eye relaxation",
      },
      PAUSE: {
        title: "Smart Pause",
        trigger: "Steps aside silently during calls, cinema, or fullscreen games.",
        alt: "Koa holding a calm pause pose when fullscreen apps or calls are active",
      },
      PHONE_REST: {
        title: "Phone Rest Sync",
        trigger: "Appears when paired mobile apps rest alongside your desktop.",
        alt: "Koa resting alongside a silenced smartphone during synchronized breaks",
      },
      STRICT_BLOCK: {
        title: "Strict protection",
        trigger: "Holds steady while you press-and-hold 5 seconds to skip an important rest.",
        alt: "Koa standing firm with glasses to support deliberate strict-mode breaks",
      },
      REWARD: {
        title: "Quiet milestone",
        trigger: "Celebrates healthy completed breaks without noisy confetti or spam.",
        alt: "Koa smiling warmly after a completed cycle of healthy eye breaks",
      },
    },
  },
  sync: {
    title: "One calm break across desktop and phone",
    subtitle:
      "Local Wi-Fi pairing links your workstation and smartphone with zero cloud relay. Test the shared 20-second rest countdown and app shields below.",
    mockupAlt: "EyeKoa desktop interface mockup showing timer, breaks, and eucalyptus glass theme",
    laptopLabel: "Workstation",
    phoneLabel: "Paired phone",
    localBadge: "Local Wi-Fi · Zero cloud",
    breakActive: "Break in progress",
    breakReady: "Ready for 20-20-20",
    breakComplete: "Break complete",
    shieldHeading: "Shielded during break",
    shieldedStatus: "Shielded",
    allowedStatus: "Allowed",
    shieldedAppsCount: "apps paused calmly",
    startBreak: "Start break",
    pauseBreak: "Pause",
    resetBreak: "Reset",
    hint: "Phone Sync v2 runs directly over your local Wi-Fi network so break events never leave your room.",
    cta: "Read Sync Architecture",
  },
  featureLab: {
    title: "Try EyeKoa craft right here",
    subtitle:
      "Three live sandboxes mirroring the real desktop companion — no installer needed to feel how calm eye care behaves.",
    tabs: {
      island: "Dynamic Island",
      strict: "Strict Mode",
      fonts: "Fonts & Theme",
    },
    island: {
      title: "Non-blocking Dynamic Island vs. Smart Pause",
      description:
        "Switch the active foreground app to see how EyeKoa adapts: a gentle top-center pill while coding or designing, and total silence during live meetings.",
      selectLabel: "Simulated foreground app",
      pillModeLabel: "Dynamic Island active",
      pillModeSummary: "Top-center pill surfaces softly without stealing keyboard focus or covering your cursor.",
      silentModeLabel: "Silent Pause active",
      silentModeSummary: "EyeKoa detects an active video call and defers break overlays until your meeting wraps.",
      islandCountdownLabel: "Next eye reset",
      islandCountdownHint: "20s soft break",
      silentBadge: "Deferred for call",
      focusSafeNote: "Keyboard focus untouched",
      apps: {
        vscode: { name: "VS Code", context: "Editing blinkMath.ts — deep coding", isCall: false },
        cursor: { name: "Cursor", context: "Reviewing diff — flow preserved", isCall: false },
        figma: { name: "Figma", context: "Adjusting optical glass frame", isCall: false },
        zoom: { name: "Zoom", context: "Live video call — microphone active", isCall: true },
        meet: { name: "Google Meet", context: "Screen sharing presentation", isCall: true },
      },
    },
    strict: {
      title: "Choose how gently or firmly EyeKoa protects breaks",
      description:
        "Switch strictness levels and test the real 5-second hold-to-skip interaction. Releasing early resets the ring back to zero so skips stay intentional.",
      modeSelectorLabel: "Break strictness mode",
      activeStateLabel: "Break active — look 20 ft away",
      skippedStateLabel: "Break skipped deliberately",
      lockedNotice: "Skip disabled in Uncompromising mode until the timer finishes.",
      mildSkipBtn: "Skip immediately",
      strictHoldBtn: "Hold 5s to skip",
      strictHoldingBtn: "Keep holding...",
      strictHint: "Works with mouse, touch, or Space / Enter. Releasing early resets to 0%.",
      uncompromisingBtn: "Locked until done",
      resetBtn: "Restart break preview",
      modes: {
        mild: {
          label: "Mild",
          summary: "One-click skip whenever a deadline hits. Ideal for first-week onboarding.",
        },
        strict: {
          label: "Strict",
          summary: "Hold for 5 full seconds to bypass — adds calm friction against impulse skips.",
        },
        uncompromising: {
          label: "Uncompromising",
          summary: "Zero skip button. Locks screen calmly until your 20-second reset completes.",
        },
      },
    },
    fonts: {
      title: "6 bundled eye-comfort fonts & polarity parity",
      description:
        "Changes apply live across this entire website using the exact variable font files bundled offline inside EyeKoa desktop.",
      fontLabel: "Eye-comfort typeface",
      themeLabel: "Surface polarity",
      darkTheme: "Eucalyptus Dark",
      lightTheme: "Soft Light",
      previewEyebrow: "Live reading specimen",
      previewHeadline: "Soften your gaze beyond the glass.",
      previewBody:
        "Calm letterforms and calibrated contrast keep long coding and reading sessions comfortable after dusk. In Soft Light mode, the hero optical chamber remains obsidian dark for steady luminance.",
      previewMeta: "Offline @fontsource bundle · tabular-nums 00:20 · 4.5:1+ contrast",
      fonts: {
        figtree: { label: "Figtree", note: "Default geometric warmth" },
        atkinson: { label: "Atkinson Hyperlegible", note: "High character distinction" },
        plex: { label: "IBM Plex Sans", note: "Crisp technical clarity" },
        nunito: { label: "Nunito Sans", note: "Soft rounded rhythm" },
        manrope: { label: "Manrope", note: "Balanced modern reading" },
        system: { label: "System UI", note: "Native OS familiarity" },
      },
    },
  },
  credibility: {
    title: "Built light. Grounded in optics. Shipped transparently.",
    subtitle:
      "No invented testimonials, no inflated user counters, and no medical hype — only measured footprint, published research, and an honest roadmap.",
    metrics: [
      { value: t.winSize, label: "Installer size", detail: `Native Rust/Tauri ${t.winVersion} build` },
      { value: t.winRam, label: "Idle RAM", detail: "Runs quietly beside heavy IDEs" },
      { value: "0", label: "Cloud trackers", detail: "100% local analytics & prefs" },
      { value: "3", label: "Languages", detail: "English, Uzbek, and Russian" },
      { value: "6", label: "Offline fonts", detail: "Bundled locally, zero CDN calls" },
    ],
    scienceHeading: "Clinical grounding (not medical claims)",
    scienceBody:
      "EyeKoa structures reminders around the American Academy of Ophthalmology 20-20-20 habit — looking 20 feet away for 20 seconds every 20 minutes — alongside peer-reviewed findings on reduced and incomplete blinking during prolonged screen use. EyeKoa is a wellness habit tool, not a medical device.",
    sources: {
      aao: "AAO 20-20-20 guidance",
      blinkRate: "Patel et al. (1991) — blink rate during VDU use",
      incompleteBlinks: "Portello et al. (2013) — incomplete blink study",
    },
    roadmapHeading: "Grant & product roadmap",
    roadmapSubtitle: "Clear milestones from our live Windows desktop release through local-first Phone Sync v2.",
    statusLabels: {
      live: "Live",
      next: "Next",
      planned: "Planned",
      future: "Future",
    },
  },
  faq: {
    title: "Common questions",
    subtitle: "Straight answers about privacy, focus protection, Phone Sync v2, and licensing.",
    items: [
      {
        id: "local-privacy",
        question: "Does EyeKoa send my screen contents or usage data to the cloud?",
        answer:
          "No. EyeKoa desktop runs 100% locally with zero telemetry, zero screen recording, and zero account requirement. Upcoming Phone Sync v2 pairs devices directly over your local Wi-Fi network.",
      },
      {
        id: "games-calls",
        question: "Will breaks interrupt fullscreen games, Zoom, or Google Meet calls?",
        answer:
          "Smart Pause automatically detects fullscreen apps and active meeting workflows so EyeKoa stays silent until you return. In coding editors like VS Code, Cursor, or Figma, reminders surface inside a non-focus-stealing Dynamic Island pill.",
      },
      {
        id: "phone-sync-timeline",
        question: "When does Android and iOS Phone Sync v2 launch?",
        answer:
          `Windows ${t.winVersion} is live today. macOS notarized builds are planned for ${t.macosTarget}, followed by Android and iOS Phone Sync v2 in ${t.mobileTarget}. Join the Early Bird waitlist to be notified first.`,
      },
      {
        id: "pricing-google-pay",
        question: "How much does EyeKoa cost and will Google Pay / Apple Pay work?",
        answer:
          `EyeKoa Desktop is free forever. Companion Pro (unlocking Phone Sync v2 and multi-device extras) is planned as a ${t.proPrice} Early Bird one-time license. Checkout runs through Paddle Billing Express Checkout supporting Google Pay, Apple Pay, and major cards once live billing is enabled.`,
      },
      {
        id: "refund-policy",
        question: "What is your refund policy for Companion Pro?",
        answer:
          `Companion Pro purchases are covered by a straightforward ${t.refundDays}-day refund policy. Email ${t.contactEmail} with your receipt and we will take care of it promptly.`,
      },
    ],
  },
  finalCta: {
    title: "Give your eyes a calmer rhythm today",
    subtitle:
      "Start free on Windows in under a minute, or explore the Companion Pro Early Bird offer before Phone Sync v2 arrives.",
    primaryCta: `Download Windows ${t.winVersion}`,
    secondaryCta: "View Pricing & Early Bird",
    waitlistNote: "Early Bird waitlist notifications open here once live sign-up launches — zero spam, unsubscribe anytime.",
    koaAlt: "Koa peeking peacefully above the EyeKoa download invitation card",
  },
};
