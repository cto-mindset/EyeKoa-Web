// English copy for /privacy and /terms Paddle-compliant legal pages using siteConfig tokens.
import type { LegalDocumentCopy } from "@/lib/i18n/pages.types";
import { pagesTokens as t } from "@/lib/i18n/pagesConfigValues";

export const privacyEn: LegalDocumentCopy = {
  eyebrow: "Privacy Charter",
  title: "100% Local-First Privacy Charter",
  subtitle:
    "EyeKoa is engineered so your screen habits, break schedule, and paired phone activity stay on your own devices.",
  effectiveLabel: "Effective date",
  operatorLabel: "Operator",
  jurisdictionLabel: "Country",
  contactLabel: "Privacy contact",
  sections: [
    {
      id: "local-only",
      heading: "1. Zero telemetry & local-only desktop storage",
      paragraphs: [
        `${t.operatorName} (operated from ${t.operatorCountry}) builds the desktop companion to run completely offline. We do not collect screen captures, keystrokes, window titles, app usage logs, or behavioral analytics.`,
        "Your break timers, strictness choices, font selection, and theme polarity are stored strictly in local configuration files on your computer.",
      ],
      bullets: [
        "No account creation required for EyeKoa Desktop.",
        "No third-party analytics SDKs, ad pixels, or crash beacons enabled silently.",
        "Uninstalling the app removes local application files directly from your device.",
      ],
    },
    {
      id: "local-wifi-sync",
      heading: "2. Local Wi-Fi Phone Sync (no cloud relay)",
      paragraphs: [
        "Upcoming Phone Sync v2 links your desktop and mobile companion directly inside your local Wi-Fi network. Break start, pause, and shield-status signals move device-to-device without passing through cloud servers.",
        "No screenshots, messages, notifications, or in-app content from Instagram, Telegram, TikTok, or YouTube are ever read, transmitted, or stored by EyeKoa.",
      ],
    },
    {
      id: "waitlist-rights",
      heading: "3. Waitlist email handling & deletion rights",
      paragraphs: [
        "If you voluntarily submit your email on our website to join a release or Early Bird notification list, we use that address solely to send updates about EyeKoa releases and Early Bird availability.",
        `We never sell, rent, or trade email addresses. You may request access to, correction of, or permanent deletion of your waitlist email at any time by writing to ${t.contactEmail}.`,
      ],
    },
    {
      id: "payments",
      heading: "4. Payment processing privacy (Paddle Billing)",
      paragraphs: [
        `When live checkout is enabled for ${t.brandName} Companion Pro, orders are processed by Paddle Billing acting as our Merchant of Record. Paddle handles billing details, tax calculation, invoices, and Express Checkout methods (such as Google Pay, Apple Pay, and cards).`,
        `${t.operatorName} never receives or stores your full payment card number, CVV, or bank credentials. Paddle processes payment data in accordance with its own privacy policy and applicable PCI-DSS requirements.`,
      ],
    },
    {
      id: "contact-updates",
      heading: "5. Contact & policy updates",
      paragraphs: [
        `This Privacy Charter is effective as of ${t.effectiveDate}. If our data practices evolve (for example when optional sync or account services launch), we will update this page with a new effective date before collecting any additional information.`,
        `For privacy questions or data deletion requests, contact ${t.operatorName} at ${t.contactEmail}.`,
      ],
    },
  ],
};

export const termsEn: LegalDocumentCopy = {
  eyebrow: "Terms & Refunds",
  title: "Terms of Service & Refund Policy",
  subtitle: `Clear licensing terms, acceptable use guidelines, and our ${t.refundDays}-day refund policy for ${t.brandName}.`,
  effectiveLabel: "Effective date",
  operatorLabel: "Operator",
  jurisdictionLabel: "Governing law",
  contactLabel: "Support contact",
  refundBadgeLabel: `${t.refundDays}-day refund policy`,
  sections: [
    {
      id: "license-grant",
      heading: "1. License grant",
      paragraphs: [
        `Subject to these Terms, ${t.operatorName} grants you a personal, non-exclusive, non-transferable license to install and use ${t.brandName} Desktop free of charge for personal or internal work use.`,
        `Companion Pro (${t.proPrice} Early Bird one-time license when live billing opens) grants a personal license to unlock Phone Sync v2 and multi-device companion features across your own paired devices. Do not resell, redistribute, or sublicense license keys.`,
      ],
    },
    {
      id: "acceptable-use",
      heading: "2. Acceptable use & no medical advice disclaimer",
      paragraphs: [
        "You agree not to reverse engineer, bypass licensing mechanisms, or use EyeKoa software or website infrastructure in a way that disrupts service availability or violates applicable law.",
        `${t.brandName} is an ergonomic wellness and break-reminder tool grounded in the general 20-20-20 habit. It is not a medical device, does not diagnose or treat eye disease, and is not a substitute for professional optometric or medical care.`,
      ],
    },
    {
      id: "refund-policy",
      heading: `3. ${t.refundDays}-day refund policy`,
      paragraphs: [
        `Purchases of ${t.brandName} Companion Pro are backed by a straightforward ${t.refundDays}-day refund guarantee from the original purchase date.`,
        `To request a refund within ${t.refundDays} days, email ${t.contactEmail} with your order receipt email or Paddle transaction ID. Refunds are processed back to the original payment method in accordance with Paddle Billing Merchant of Record procedures.`,
      ],
      bullets: [
        "Free EyeKoa Desktop downloads carry no payment obligation and can be uninstalled anytime.",
        `Refund requests sent within ${t.refundDays} days of purchase require no complicated survey or penalty fee.`,
      ],
    },
    {
      id: "liability-updates",
      heading: "4. Availability & limitation of liability",
      paragraphs: [
        `${t.brandName} is provided "as is" without warranties beyond those required by applicable law. To the maximum extent permitted by law, ${t.operatorName} is not liable for indirect or consequential damages arising from software use or interruption.`,
        `Release dates for upcoming platforms (such as macOS ${t.macosTarget} or mobile Phone Sync v2 ${t.mobileTarget}) are roadmap targets rather than binding delivery guarantees.`,
      ],
    },
    {
      id: "governing-law",
      heading: "5. Governing law & contact",
      paragraphs: [
        `These Terms are governed by the laws of the ${t.jurisdiction}, except where mandatory consumer protection laws in your country of residence apply. Any billing transaction processed through Paddle Billing is also subject to Paddle's Buyer Terms.`,
        `Questions about licensing, refunds, or these Terms can be sent to ${t.operatorName} at ${t.contactEmail}. Effective ${t.effectiveDate}.`,
      ],
    },
  ],
};