// Pre-launch Early Bird preview payment adapter opening the waitlist reservation modal.
import type { CheckoutResult, PaymentAdapter } from "@/lib/payments/types";

export class EarlyBirdPreviewAdapter implements PaymentAdapter {
  public readonly mode = "preview" as const;

  isConfigured(): boolean {
    return true;
  }

  async openCheckout(): Promise<CheckoutResult> {
    return {
      mode: this.mode,
      status: "preview_modal",
    };
  }
}
