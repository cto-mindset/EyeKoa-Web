// Strongly typed dictionary contracts for /ecosystem, /download, /pricing, /privacy, and /terms.

export interface ComparisonRow {
  criterion: string;
  desktopTimers: string;
  eyekoa: string;
}

export interface GalleryItemCopy {
  id: "phone-sync" | "smart-pause" | "strict-mode" | "statistics";
  title: string;
  caption: string;
  alt: string;
}

export interface EcosystemPageCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  archHeading: string;
  archSubtitle: string;
  diagramAriaLabel: string;
  diagramNodes: {
    desktopTitle: string;
    desktopSub: string;
    desktopBadge: string;
    linkTitle: string;
    linkSub: string;
    linkBadge: string;
    mobileTitle: string;
    mobileSub: string;
    mobileBadge: string;
    mobileApps: string;
  };
  comparisonHeading: string;
  comparisonSubtitle: string;
  colCriterion: string;
  colDesktopTimers: string;
  colEyeKoa: string;
  comparisonRows: ComparisonRow[];
  scienceHeading: string;
  scienceBody: string;
  scienceDisclaimer: string;
  sources: {
    aao: string;
    blinkRate: string;
    incompleteBlinks: string;
  };
  galleryHeading: string;
  gallerySubtitle: string;
  galleryItems: GalleryItemCopy[];
  ctaTitle: string;
  ctaSubtitle: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

export interface DownloadPlatformCopy {
  name: string;
  tagline: string;
  statusLabel: string;
  etaNote: string;
}

export interface ChangelogEntry {
  version: string;
  date: string;
  badge: string;
  highlights: string[];
}

export interface DownloadPageCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  detectedBadge: string;
  liveBadge: string;
  upcomingBadge: string;
  sizeLabel: string;
  ramLabel: string;
  versionLabel: string;
  releasedLabel: string;
  downloadWindowsBtn: string;
  unavailableLabel: string;
  shaLabel: string;
  copySha: string;
  copiedSha: string;
  copyShaError: string;
  smartScreenTitle: string;
  smartScreenBody: string;
  notifyAnchorLabel: string;
  waitlistHeading: string;
  waitlistSubtitle: string;
  waitlistSlotNote: string;
  waitlistEmailLabel: string;
  platforms: {
    windows: DownloadPlatformCopy;
    macos: DownloadPlatformCopy;
    android: DownloadPlatformCopy;
    ios: DownloadPlatformCopy;
  };
  changelogHeading: string;
  changelogSubtitle: string;
  changelog: ChangelogEntry[];
}

export interface PricingTierCopy {
  name: string;
  badge: string;
  billingLabel: string;
  description: string;
  features: string[];
  cta: string;
}

export interface PricingFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PricingPageCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  free: PricingTierCopy;
  pro: PricingTierCopy;
  expressBadgeTitle: string;
  expressBadgeNote: string;
  paymentMethods: {
    googlePay: string;
    applePay: string;
    cards: string;
    mor: string;
  };
  previewNoticeTitle: string;
  previewNoticeBody: string;
  previewNoticeCta: string;
  previewNoticeContactLabel: string;
  liveCheckoutHint: string;
  faqHeading: string;
  faqSubtitle: string;
  faq: PricingFaqItem[];
}

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDocumentCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  effectiveLabel: string;
  operatorLabel: string;
  jurisdictionLabel: string;
  contactLabel: string;
  refundBadgeLabel?: string;
  sections: LegalSection[];
}

export interface PagesDictionary {
  ecosystem: EcosystemPageCopy;
  download: DownloadPageCopy;
  pricing: PricingPageCopy;
  privacy: LegalDocumentCopy;
  terms: LegalDocumentCopy;
}