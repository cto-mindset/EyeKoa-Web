// Server and public runtime environment accessors with safe non-secret defaults.
import { DEFAULT_SITE_URL, readOptionalUrl } from "@/lib/siteConfig";

export type PaddleEnvMode = "sandbox" | "production";

export interface PublicRuntimeConfig {
  siteUrl: string;
  paddleEnv: PaddleEnvMode;
  paddleClientToken: string | null;
  paddleProPriceId: string | null;
}

export interface ServerRuntimeConfig {
  nodeEnv: string;
  paddleWebhookSecret: string | null;
  backendApiUrl: string | null;
  backendApiKey: string | null;
  waitlistWebhookUrl: string | null;
}

function cleanEnv(value: string | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function getPublicRuntimeConfig(): PublicRuntimeConfig {
  const rawPaddleEnv = cleanEnv(process.env.NEXT_PUBLIC_PADDLE_ENV)?.toLowerCase();
  return {
    siteUrl: readOptionalUrl(process.env.NEXT_PUBLIC_SITE_URL, "NEXT_PUBLIC_SITE_URL") ?? DEFAULT_SITE_URL,
    paddleEnv: rawPaddleEnv === "production" ? "production" : "sandbox",
    paddleClientToken: cleanEnv(process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN),
    paddleProPriceId: cleanEnv(process.env.NEXT_PUBLIC_PADDLE_PRO_PRICE_ID),
  };
}

export function getServerRuntimeConfig(): ServerRuntimeConfig {
  return {
    nodeEnv: process.env.NODE_ENV ?? "development",
    paddleWebhookSecret: cleanEnv(process.env.PADDLE_WEBHOOK_SECRET),
    backendApiUrl: cleanEnv(process.env.BACKEND_API_URL),
    backendApiKey: cleanEnv(process.env.BACKEND_API_KEY),
    waitlistWebhookUrl: cleanEnv(process.env.WAITLIST_WEBHOOK_URL),
  };
}

export function getPaymentMode(): "paddle" | "preview" {
  const pub = getPublicRuntimeConfig();
  return pub.paddleClientToken && pub.paddleProPriceId ? "paddle" : "preview";
}
