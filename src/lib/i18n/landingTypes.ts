// Typed dictionary contract for EyeKoa-Web's 8-section flagship landing page and interactive labs.
import type { EyeAtmosphereMode } from "@/components/three/blinkMath";
import type { ComfortFont } from "@/store/usePreferencesStore";

export type KoaPoseId =
  | "FOCUS"
  | "PEEK"
  | "REST"
  | "LOOK_FAR"
  | "PAUSE"
  | "PHONE_REST"
  | "STRICT_BLOCK"
  | "REWARD";

export type SyncAppId = "instagram" | "telegram" | "tiktok" | "youtube";
export type LabAppId = "vscode" | "cursor" | "figma" | "zoom" | "meet";
export type StrictLevel = "mild" | "strict" | "uncompromising";

export interface LandingFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface LandingHeroCopy {
  badge: string;
  title: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  blinkButton: string;
  blinkAria: string;
  autoBlinkOn: string;
  autoBlinkOff: string;
  blinksLabel: string;
  trackersLabel: string;
  eyeAriaLabel: string;
  statesAriaLabel: string;
  meta: string;
  states: Record<
    EyeAtmosphereMode,
    { label: string; caption: string }
  >;
}

export interface LandingProblemCopy {
  title: string;
  subtitle: string;
  desktop: {
    tag: string;
    title: string;
    body: string;
    points: string[];
    imageAlt: string;
  };
  mobile: {
    tag: string;
    title: string;
    body: string;
    points: string[];
    imageAlt: string;
  };
}

export interface LandingBridgeCopy {
  title: string;
  subtitle: string;
  eyePillarTitle: string;
  eyePillarBody: string;
  koaPillarTitle: string;
  koaPillarBody: string;
  focusAlt: string;
  galleryHeading: string;
  poses: Record<
    Exclude<KoaPoseId, "FOCUS">,
    { title: string; trigger: string; alt: string }
  >;
}

export interface LandingSyncCopy {
  title: string;
  subtitle: string;
  mockupAlt: string;
  laptopLabel: string;
  phoneLabel: string;
  localBadge: string;
  breakActive: string;
  breakReady: string;
  breakComplete: string;
  shieldHeading: string;
  shieldedStatus: string;
  allowedStatus: string;
  shieldedAppsCount: string;
  startBreak: string;
  pauseBreak: string;
  resetBreak: string;
  hint: string;
  cta: string;
}

export interface LandingIslandLabCopy {
  title: string;
  description: string;
  selectLabel: string;
  pillModeLabel: string;
  pillModeSummary: string;
  silentModeLabel: string;
  silentModeSummary: string;
  islandCountdownLabel: string;
  islandCountdownHint: string;
  silentBadge: string;
  focusSafeNote: string;
  apps: Record<LabAppId, { name: string; context: string; isCall: boolean }>;
}

export interface LandingStrictLabCopy {
  title: string;
  description: string;
  modeSelectorLabel: string;
  activeStateLabel: string;
  skippedStateLabel: string;
  lockedNotice: string;
  mildSkipBtn: string;
  strictHoldBtn: string;
  strictHoldingBtn: string;
  strictHint: string;
  uncompromisingBtn: string;
  resetBtn: string;
  modes: Record<StrictLevel, { label: string; summary: string }>;
}

export interface LandingFontLabCopy {
  title: string;
  description: string;
  fontLabel: string;
  themeLabel: string;
  darkTheme: string;
  lightTheme: string;
  previewEyebrow: string;
  previewHeadline: string;
  previewBody: string;
  previewMeta: string;
  fonts: Record<ComfortFont, { label: string; note: string }>;
}

export interface LandingFeatureLabCopy {
  title: string;
  subtitle: string;
  tabs: {
    island: string;
    strict: string;
    fonts: string;
  };
  island: LandingIslandLabCopy;
  strict: LandingStrictLabCopy;
  fonts: LandingFontLabCopy;
}

export interface LandingCredibilityCopy {
  title: string;
  subtitle: string;
  metrics: Array<{ value: string; label: string; detail: string }>;
  scienceHeading: string;
  scienceBody: string;
  sources: {
    aao: string;
    blinkRate: string;
    incompleteBlinks: string;
  };
  roadmapHeading: string;
  roadmapSubtitle: string;
  statusLabels: {
    live: string;
    next: string;
    planned: string;
    future: string;
  };
}

export interface LandingFaqCopy {
  title: string;
  subtitle: string;
  items: LandingFaqItem[];
}

export interface LandingFinalCtaCopy {
  title: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  waitlistNote: string;
  koaAlt: string;
}

export interface LandingDictionary {
  hero: LandingHeroCopy;
  problem: LandingProblemCopy;
  bridge: LandingBridgeCopy;
  sync: LandingSyncCopy;
  featureLab: LandingFeatureLabCopy;
  credibility: LandingCredibilityCopy;
  faq: LandingFaqCopy;
  finalCta: LandingFinalCtaCopy;
}
