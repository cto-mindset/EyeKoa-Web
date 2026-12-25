// Strongly typed dictionary contract shared by en, uz, and ru localization modules.
import type { LandingDictionary } from "@/lib/i18n/landingTypes";
import type { PagesDictionary } from "@/lib/i18n/pages.types";
import type { WaitlistCopy } from "@/lib/i18n/waitlist";

export interface Dictionary {
  meta: {
    siteName: string;
    defaultTitle: string;
    defaultDescription: string;
  };
  nav: {
    homeLabel: string;
    ecosystem: string;
    download: string;
    pricing: string;
    account: string;
    downloadCta: string;
    themeToLight: string;
    themeToDark: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  footer: {
    tagline: string;
    productHeading: string;
    legalHeading: string;
    contactHeading: string;
    ecosystem: string;
    download: string;
    pricing: string;
    account: string;
    privacy: string;
    terms: string;
    refundSummary: string;
    operatorLine: string;
    rights: string;
    scienceNote: string;
  };
  notFound: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
  heroShell: {
    badge: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    meta: string;
  };
  roadmap: {
    windows: { title: string; summary: string };
    macos: { title: string; summary: string };
    mobile: { title: string; summary: string };
    enterprise: { title: string; summary: string };
  };
  common: {
    live: string;
    comingSoon: string;
    skipToContent: string;
    localLabel: string;
  };
  landing: LandingDictionary;
  pages: PagesDictionary;
  waitlist: WaitlistCopy;
}
