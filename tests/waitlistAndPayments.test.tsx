// Focused tests for /api/health, payment adapter selection, Paddle Express options, and WaitlistForm states.
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { GET as getHealth } from "@/app/api/health/route";
import { WaitlistForm } from "@/components/interactive/WaitlistForm";
import { getPaymentAdapter } from "@/lib/payments/getPaymentAdapter";
import { PaddleExpressAdapter } from "@/lib/payments/paddleAdapter";

const mockCheckoutOpen = vi.fn();
const mockInitializePaddle = vi.fn(async () => ({
  Checkout: { open: mockCheckoutOpen },
}));

vi.mock("@paddle/paddle-js", () => ({
  initializePaddle: mockInitializePaddle,
}));

describe("GET /api/health and payment adapters", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    mockCheckoutOpen.mockClear();
    mockInitializePaddle.mockClear();
    cleanup();
    vi.restoreAllMocks();
  });

  it("returns ok health status and active paymentMode without exposing token values", async () => {
    vi.stubEnv("NEXT_PUBLIC_PADDLE_CLIENT_TOKEN", "");
    vi.stubEnv("NEXT_PUBLIC_PADDLE_PRO_PRICE_ID", "");

    const previewRes = await getHealth();
    const previewBody = (await previewRes.json()) as {
      status: string;
      timestamp: string;
      paymentMode: string;
    };
    expect(previewRes.status).toBe(200);
    expect(previewBody.status).toBe("ok");
    expect(previewBody.paymentMode).toBe("preview");
    expect(Number.isNaN(Date.parse(previewBody.timestamp))).toBe(false);

    const tokenValue = "test_client_tok_should_not_leak";
    vi.stubEnv("NEXT_PUBLIC_PADDLE_CLIENT_TOKEN", tokenValue);
    vi.stubEnv("NEXT_PUBLIC_PADDLE_PRO_PRICE_ID", "pri_01test");

    const paddleRes = await getHealth();
    const rawText = await paddleRes.text();
    const paddleBody = JSON.parse(rawText) as { paymentMode: string };
    expect(paddleBody.paymentMode).toBe("paddle");
    expect(rawText).not.toContain(tokenValue);
  });

  it("selects preview vs Paddle Express adapter and passes express variant on checkout", async () => {
    vi.stubEnv("NEXT_PUBLIC_PADDLE_CLIENT_TOKEN", "");
    vi.stubEnv("NEXT_PUBLIC_PADDLE_PRO_PRICE_ID", "");
    const preview = getPaymentAdapter();
    expect(preview.mode).toBe("preview");
    expect(await preview.openCheckout({ planId: "companion_pro", locale: "en" })).toEqual({
      mode: "preview",
      status: "preview_modal",
    });

    vi.stubEnv("NEXT_PUBLIC_PADDLE_ENV", "sandbox");
    vi.stubEnv("NEXT_PUBLIC_PADDLE_CLIENT_TOKEN", "test_tok_123");
    vi.stubEnv("NEXT_PUBLIC_PADDLE_PRO_PRICE_ID", "pri_pro_15");
    const paddle = getPaymentAdapter();
    expect(paddle.mode).toBe("paddle");
    expect(paddle).toBeInstanceOf(PaddleExpressAdapter);

    const result = await paddle.openCheckout({
      planId: "companion_pro",
      locale: "uz",
      customerEmail: "dev@eyekoa.example",
    });
    expect(result).toEqual({ mode: "paddle", status: "opened" });
    expect(mockInitializePaddle).toHaveBeenCalledWith({
      environment: "sandbox",
      token: "test_tok_123",
    });
    expect(mockCheckoutOpen).toHaveBeenCalledWith({
      items: [{ priceId: "pri_pro_15", quantity: 1 }],
      customer: { email: "dev@eyekoa.example" },
      settings: { variant: "express", locale: "en" },
    });

    await paddle.openCheckout({
      planId: "companion_pro",
      locale: "ru",
    });
    expect(mockCheckoutOpen).toHaveBeenLastCalledWith({
      items: [{ priceId: "pri_pro_15", quantity: 1 }],
      settings: { variant: "express", locale: "ru" },
    });
  });

  it("displays honest WaitlistForm feedback for 503, 429 Retry-After, 502, and 201 success", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ ok: false, error: "waitlist_not_configured" }), {
          status: 503,
        }),
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ ok: false, error: "rate_limited" }), {
          status: 429,
          headers: { "Retry-After": "42" },
        }),
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ ok: false, error: "upstream_unavailable" }), {
          status: 502,
        }),
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ ok: true, id: "wl_1", messageKey: "waitlist.success" }), {
          status: 201,
        }),
      );

    render(<WaitlistForm locale="en" source="download" defaultPlatform="android" />);
    const emailInput = screen.getByLabelText(/email address/i);
    const submitBtn = screen.getByRole("button", { name: /join waitlist/i });

    fireEvent.change(emailInput, { target: { value: "alex@eyekoa.example" } });
    fireEvent.click(submitBtn);
    expect(await screen.findByRole("alert")).toHaveTextContent(/temporarily offline/i);

    fireEvent.click(submitBtn);
    expect(await screen.findByRole("alert")).toHaveTextContent(/42s/);
    expect(emailInput).toHaveAttribute("aria-invalid", "false");

    fireEvent.click(submitBtn);
    expect(await screen.findByRole("alert")).toHaveTextContent(/unreachable/i);

    fireEvent.click(submitBtn);
    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent(/you are on the list/i);
    });
    expect(emailInput).toHaveValue("");
    expect(fetchMock).toHaveBeenCalledTimes(4);
  });
});
