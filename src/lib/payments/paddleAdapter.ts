// Lazy-loaded Paddle Billing Express Checkout adapter supporting Google Pay and Apple Pay.
import type { Paddle } from "@paddle/paddle-js";
import type { PaddleEnvMode } from "@/lib/config";
import type { CheckoutRequest, CheckoutResult, PaymentAdapter } from "@/lib/payments/types";

export interface PaddleAdapterConfig {
  environment: PaddleEnvMode;
  clientToken: string;
  priceId: string;
}

let cachedInitKey: string | null = null;
let cachedPaddlePromise: Promise<Paddle | undefined> | null = null;

async function getInitializedPaddle(config: PaddleAdapterConfig): Promise<Paddle | undefined> {
  const initKey = `${config.environment}:${config.clientToken}`;
  if (cachedPaddlePromise && cachedInitKey === initKey) {
    return cachedPaddlePromise;
  }

  cachedInitKey = initKey;
  const pendingPromise = (async () => {
    const { initializePaddle } = await import("@paddle/paddle-js");
    return initializePaddle({
      environment: config.environment,
      token: config.clientToken,
    });
  })();
  cachedPaddlePromise = pendingPromise;

  try {
    const instance = await pendingPromise;
    if (!instance && cachedInitKey === initKey && cachedPaddlePromise === pendingPromise) {
      cachedPaddlePromise = null;
      cachedInitKey = null;
    }
    return instance;
  } catch (error) {
    if (cachedInitKey === initKey && cachedPaddlePromise === pendingPromise) {
      cachedPaddlePromise = null;
      cachedInitKey = null;
    }
    throw error;
  }
}

export class PaddleExpressAdapter implements PaymentAdapter {
  public readonly mode = "paddle" as const;
  private readonly config: PaddleAdapterConfig;

  constructor(config: PaddleAdapterConfig) {
    this.config = config;
  }

  isConfigured(): boolean {
    return this.config.clientToken.trim().length > 0 && this.config.priceId.trim().length > 0;
  }

  async openCheckout(request: CheckoutRequest): Promise<CheckoutResult> {
    if (!this.isConfigured()) {
      return {
        mode: this.mode,
        status: "error",
        message: "Paddle Express Checkout is not configured.",
      };
    }

    if (request.planId !== "companion_pro") {
      return {
        mode: this.mode,
        status: "error",
        message: "Only Companion Pro requires checkout.",
      };
    }

    try {
      const paddle = await getInitializedPaddle(this.config);
      if (!paddle) {
        return {
          mode: this.mode,
          status: "error",
          message: "Unable to initialize checkout. Please try again.",
        };
      }

      // Paddle Checkout supports "en" and "ru" (not "uz"); fall back to "en" for Uzbek.
      const paddleLocale = request.locale === "ru" ? "ru" : "en";

      paddle.Checkout.open({
        items: [{ priceId: this.config.priceId, quantity: 1 }],
        ...(request.customerEmail ? { customer: { email: request.customerEmail } } : {}),
        settings: {
          variant: "express",
          locale: paddleLocale,
        },
      });

      return { mode: this.mode, status: "opened" };
    } catch {
      return {
        mode: this.mode,
        status: "error",
        message: "Unable to launch checkout. Please try again.",
      };
    }
  }
}
