// Shared dynamic siteConfig values interpolated into localized startup hub and legal pages.
import { siteConfig } from "@/lib/siteConfig";

function getRoadmapTarget(titleKey: string): string {
  return siteConfig.roadmap.find((item) => item.titleKey === titleKey)?.target ?? "";
}

export const pagesTokens = {
  brandName: siteConfig.brand.name,
  domain: siteConfig.brand.domain,
  operatorName: siteConfig.operator.name,
  operatorCountry: siteConfig.operator.country,
  operatorCity: siteConfig.operator.city,
  jurisdiction: siteConfig.legal.jurisdiction,
  effectiveDate: siteConfig.legal.effectiveDate,
  refundDays: siteConfig.legal.refundDays,
  contactEmail: siteConfig.contactEmail,
  freePrice: `$${siteConfig.pricing.free.priceUsd}`,
  proPrice: `$${siteConfig.pricing.pro.priceUsd}`,
  winVersion: `v${siteConfig.releases.windows.version}`,
  winSize: siteConfig.releases.windows.sizeLabel,
  winRam: siteConfig.releases.windows.ramLabel ?? "~15 MB",
  winReleasedAt: siteConfig.releases.windows.releasedAt ?? siteConfig.legal.effectiveDate,
  macosVersion: `v${siteConfig.releases.macos.version}`,
  androidVersion: `v${siteConfig.releases.android.version}`,
  iosVersion: `v${siteConfig.releases.ios.version}`,
  macosTarget: getRoadmapTarget("macos"),
  mobileTarget: getRoadmapTarget("mobile"),
} as const;