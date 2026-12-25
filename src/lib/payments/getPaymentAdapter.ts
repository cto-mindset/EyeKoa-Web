// Runtime factory selecting Paddle Express Checkout when configured or Early Bird preview otherwise.
import { getPublicRuntimeConfig } from "@/lib/config";
import { PaddleExpressAdapter } from "@/lib/payments/paddleAdapter";
import { EarlyBirdPreviewAdapter } from "@/lib/payments/previewAdapter";
import type { PaymentAdapter } from "@/lib/payments/types";

export function getPaymentAdapter(): PaymentAdapter {
  const pub = getPublicRuntimeConfig();
  if (pub.paddleClientToken && pub.paddleProPriceId) {
    return new PaddleExpressAdapter({
      environment: pub.paddleEnv,
      clientToken: pub.paddleClientToken,
      priceId: pub.paddleProPriceId,
    });
  }
  return new EarlyBirdPreviewAdapter();
}
