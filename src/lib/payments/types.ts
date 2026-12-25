// Provider-agnostic checkout interfaces decoupling pricing UI from payment gateways.
import type { Locale } from "@/lib/i18n/config";

export type PlanId = "desktop_free" | "companion_pro";
export type PaymentMode = "paddle" | "preview";
export type CheckoutStatus = "opened" | "preview_modal" | "error";

export interface CheckoutRequest {
  planId: PlanId;
  locale: Locale;
  customerEmail?: string;
}

export interface CheckoutResult {
  mode: PaymentMode;
  status: CheckoutStatus;
  message?: string;
}

export interface PaymentAdapter {
  readonly mode: PaymentMode;
  isConfigured(): boolean;
  openCheckout(request: CheckoutRequest): Promise<CheckoutResult>;
}
