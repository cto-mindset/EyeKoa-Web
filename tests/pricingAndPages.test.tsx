// TDD tests for PricingCardsClient and all 5 localized startup hub route pages.
import "@testing-library/jest-dom/vitest";
import { renderToString } from "react-dom/server";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { PricingCardsClient } from "@/components/interactive/PricingCardsClient";
import EcosystemPage, {
  generateStaticParams as ecosystemStaticParams,
} from "@/app/[locale]/ecosystem/page";
import DownloadPage, {
  generateStaticParams as downloadStaticParams,
} from "@/app/[locale]/download/page";
import PricingPage, {
  generateStaticParams as pricingStaticParams,
} from "@/app/[locale]/pricing/page";
import PrivacyPage, {
  generateStaticParams as privacyStaticParams,
} from "@/app/[locale]/privacy/page";
import TermsPage, {
  generateStaticParams as termsStaticParams,
} from "@/app/[locale]/terms/page";
import { LOCALES } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { siteConfig } from "@/lib/siteConfig";

describe("PricingCardsClient", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders Free and Pro tiers from siteConfig with Paddle Express readiness and zero Lemon Squeezy text", () => {
    const dict = getDictionary("en");
    const html = renderToString(
      <PricingCardsClient locale="en" copy={dict.pages.pricing} />,
    );

    expect(html).toContain(`$${siteConfig.pricing.free.priceUsd}`);
    expect(html).toContain(`$${siteConfig.pricing.pro.priceUsd}`);
    expect(html).toContain("Google Pay");
    expect(html).toContain("Apple Pay");
    expect(html).toContain("Paddle");
    expect(html.toLowerCase()).not.toContain("lemon squeezy");
  });

  it("opens accessible EarlyBirdModal dialog via payment adapter without fake card fields and closes on Escape", async () => {
    const dict = getDictionary("en");
    render(<PricingCardsClient locale="en" copy={dict.pages.pricing} />);

    const reserveBtn = screen.getByRole("button", { name: dict.pages.pricing.pro.cta });
    expect(reserveBtn.className).toContain("whitespace-normal");
    expect(reserveBtn).toHaveAttribute("aria-controls");
    expect(reserveBtn).toHaveAttribute("aria-haspopup", "dialog");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    fireEvent.click(reserveBtn);

    const dialog = await screen.findByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(reserveBtn.getAttribute("aria-controls")).toBe(dialog.id);
    expect(dialog).toHaveTextContent(siteConfig.contactEmail);
    expect(dialog).toHaveTextContent(`$${siteConfig.pricing.pro.priceUsd}`);
    expect(screen.queryByLabelText(/card number/i)).not.toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });
});

describe("Startup hub localized pages", () => {
  it("exports generateStaticParams for en, uz, and ru on all 5 routes", () => {
    const expected = LOCALES.map((locale) => ({ locale }));
    expect(ecosystemStaticParams()).toEqual(expected);
    expect(downloadStaticParams()).toEqual(expected);
    expect(pricingStaticParams()).toEqual(expected);
    expect(privacyStaticParams()).toEqual(expected);
    expect(termsStaticParams()).toEqual(expected);
  });

  it("renders /en/ecosystem with architecture diagram, comparison matrix, science links, and 4 UI screenshots", async () => {
    const node = await EcosystemPage({ params: Promise.resolve({ locale: "en" }) });
    const html = renderToString(node);

    expect(html).toContain(siteConfig.urls.aao202020);
    expect(html).toContain(siteConfig.urls.blinkRateStudy);
    expect(html).toContain("phone-sync.webp");
    expect(html).toContain("smart-pause.webp");
    expect(html).toContain("strict-mode.webp");
    expect(html).toContain("statistics.webp");
    expect(html.toLowerCase()).toContain("local wi-fi");
  });

  it("renders /en/download with live Windows installer url from siteConfig", async () => {
    const node = await DownloadPage({ params: Promise.resolve({ locale: "en" }) });
    const html = renderToString(node);

    expect(html).toContain(siteConfig.releases.windows.url ?? "");
    expect(html).toContain(siteConfig.releases.windows.sizeLabel);
    expect(html).toContain("v0.1.0");
  });

  it("renders /en/pricing with Accordion FAQ and download link", async () => {
    const node = await PricingPage({ params: Promise.resolve({ locale: "en" }) });
    const html = renderToString(node);

    expect(html).toContain("/en/download");
    expect(html).toContain("Paddle");
    expect(html.toLowerCase()).not.toContain("lemon squeezy");
  });

  it("renders /en/privacy and /en/terms with siteConfig operator, jurisdiction, refund days, effective date, and email", async () => {
    const privacyNode = await PrivacyPage({ params: Promise.resolve({ locale: "en" }) });
    const privacyHtml = renderToString(privacyNode);

    expect(privacyHtml).toContain(siteConfig.operator.name);
    expect(privacyHtml).toContain(siteConfig.operator.country);
    expect(privacyHtml).toContain(siteConfig.legal.effectiveDate);
    expect(privacyHtml).toContain(siteConfig.contactEmail);
    expect(privacyHtml).toContain("Paddle");

    const termsNode = await TermsPage({ params: Promise.resolve({ locale: "en" }) });
    const termsHtml = renderToString(termsNode);

    expect(termsHtml).toContain(siteConfig.operator.name);
    expect(termsHtml).toContain(siteConfig.legal.jurisdiction);
    expect(termsHtml).toContain(String(siteConfig.legal.refundDays));
    expect(termsHtml).toContain(siteConfig.legal.effectiveDate);
    expect(termsHtml).toContain(siteConfig.contactEmail);
  });

  it("renders Uzbek and Russian routes cleanly including localized mobile diagram badge", async () => {
    for (const locale of ["uz", "ru"] as const) {
      const expectedBadge = getDictionary(locale).pages.ecosystem.diagramNodes.mobileBadge;
      const ecoHtml = renderToString(await EcosystemPage({ params: Promise.resolve({ locale }) }));
      expect(ecoHtml).toContain("phone-sync.webp");
      expect(ecoHtml).toContain(expectedBadge);
      expect(renderToString(await DownloadPage({ params: Promise.resolve({ locale }) }))).toContain(
        siteConfig.releases.windows.sizeLabel,
      );
      expect(renderToString(await PricingPage({ params: Promise.resolve({ locale }) }))).toContain(
        `$${siteConfig.pricing.pro.priceUsd}`,
      );
      expect(renderToString(await PrivacyPage({ params: Promise.resolve({ locale }) }))).toContain(
        siteConfig.contactEmail,
      );
      expect(renderToString(await TermsPage({ params: Promise.resolve({ locale }) }))).toContain(
        siteConfig.legal.jurisdiction,
      );
    }
  });
});
