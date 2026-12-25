// Shared dynamic siteConfig values interpolated into localized landing dictionaries.
import { siteConfig } from "@/lib/siteConfig";

function getRoadmapTarget(titleKey: string): string {
  return siteConfig.roadmap.find((item) => item.titleKey === titleKey)?.target ?? "";
}

export const landingTokens = {
  contactEmail: siteConfig.contactEmail,
  proPrice: `$${siteConfig.pricing.pro.priceUsd}`,
  refundDays: siteConfig.legal.refundDays,
  winVersion: `v${siteConfig.releases.windows.version}`,
  winSize: siteConfig.releases.windows.sizeLabel,
  winRam: siteConfig.releases.windows.ramLabel ?? "~15 MB",
  macosTarget: getRoadmapTarget("macos"),
  mobileTarget: getRoadmapTarget("mobile"),
} as const;
