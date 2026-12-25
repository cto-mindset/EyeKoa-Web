// Static /llms.txt summary endpoint providing verified facts for AI search crawlers (GEO).
import { LOCALES } from "@/lib/i18n/config";
import { buildLocalizedUrl, normalizeSiteUrl } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/siteConfig";

export const dynamic = "force-static";

export function GET(): Response {
  const siteUrl = normalizeSiteUrl(siteConfig.urls.site);
  const { windows } = siteConfig.releases;
  const { free, pro } = siteConfig.pricing;

  const localizedPages = [
    { path: "", label: "Flagship landing page" },
    { path: "/ecosystem", label: "Local Wi-Fi Phone Sync architecture & comparison" },
    { path: "/download", label: "OS-aware Download Hub & release notes" },
    { path: "/pricing", label: "Free Desktop & Companion Pro pricing" },
    { path: "/privacy", label: "Local-first Privacy Charter" },
    { path: "/terms", label: "Terms of Service & refund policy" },
  ] as const;

  const lines: string[] = [
    `# ${siteConfig.brand.name}`,
    "",
    `> ${siteConfig.brand.tagline}.`,
    "",
    `${siteConfig.brand.name} is a local-first 20-20-20 eye-care companion built with Tauri v2 and Rust for developers, designers, and heavy-screen workers.`,
    "",
    "## Verified Desktop Specs",
    `- Windows release: v${windows.version} (${windows.status})`,
    `- Installer size: ${windows.sizeLabel}`,
    ...(windows.ramLabel ? [`- Idle RAM: ${windows.ramLabel}`] : []),
    "- Telemetry / trackers: 0 (100% local storage, no account required)",
    "- Key desktop features: non-blocking Dynamic Island for IDEs, Silent Pause for fullscreen games and video calls, Mild / Strict (5s hold) / Uncompromising modes, 6 bundled eye-comfort fonts, dark & light themes",
    "",
    "## Ecosystem & Phone Sync v2 (Upcoming)",
    "- Local Wi-Fi pairing between desktop and mobile (Android / iOS) without cloud relay",
    "- Synchronized 20-second break countdown and Shield Lock for break-time distractions (Instagram, Telegram, TikTok, YouTube)",
    "- Zero cloud tracking and zero accounts required for local break sync",
    "",
    "## Pricing",
    `- Desktop Free: $${free.priceUsd} (free forever, no account)`,
    `- Companion Pro (Early Bird): $${pro.priceUsd} one-time license (upcoming Phone Sync v2)`,
    `- Refund window: ${siteConfig.legal.refundDays} days (Paddle Billing Merchant of Record when live checkout is enabled)`,
    "",
    "## Localized Routes",
    `Supported locales: ${LOCALES.join(", ")}`,
    ...LOCALES.flatMap((locale) =>
      localizedPages.map(
        (page) => `- [${locale.toUpperCase()} ${page.label}](${buildLocalizedUrl(locale, page.path, siteUrl)})`,
      ),
    ),
    "",
    "## Scientific References",
    `- AAO 20-20-20 computer usage guidance: ${siteConfig.urls.aao202020}`,
    `- Blink rate during visual display terminal use (Patel et al., 1991): ${siteConfig.urls.blinkRateStudy}`,
    `- Incomplete blinks and computer vision symptoms (Portello et al., 2013): ${siteConfig.urls.incompleteBlinksStudy}`,
    "",
    "## Contact",
    `- Website: ${siteUrl}`,
    `- Email: ${siteConfig.contactEmail}`,
    `- Operator: ${siteConfig.operator.name} (${siteConfig.operator.city}, ${siteConfig.operator.country})`,
    "",
  ];

  return new Response(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
