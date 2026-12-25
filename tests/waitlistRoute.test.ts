// TDD tests for POST /api/waitlist validation, honeypot, rate limiting, fail-closed 503, and upstream 502.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/waitlist/route";
import { resetWaitlistRateLimiter } from "@/lib/backend/rateLimiter";
import {
  getDevWaitlistEntries,
  resetDevWaitlistEntries,
} from "@/lib/backend/waitlistStore";

function makeWaitlistRequest(body: unknown, ip = "198.51.100.10"): Request {
  const payload = typeof body === "string" ? body : JSON.stringify(body);
  return new Request("https://eyekoa.com/api/waitlist", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": ip,
    },
    body: payload,
  });
}

const VALID_PAYLOAD = {
  email: "  Alex@EyeKoa.Example  ",
  locale: "en",
  platformInterest: "macos",
  earlyBird: true,
  source: "download",
};

describe("POST /api/waitlist", () => {
  beforeEach(() => {
    resetWaitlistRateLimiter();
    resetDevWaitlistEntries();
    vi.stubEnv("NODE_ENV", "test");
    vi.stubEnv("BACKEND_API_URL", "");
    vi.stubEnv("BACKEND_API_KEY", "");
    vi.stubEnv("WAITLIST_WEBHOOK_URL", "");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("saves valid payload in dev/test sink and returns 201 with normalized email", async () => {
    const res = await POST(makeWaitlistRequest(VALID_PAYLOAD));
    const data = (await res.json()) as { ok: boolean; id: string; messageKey: string };

    expect(res.status).toBe(201);
    expect(data.ok).toBe(true);
    expect(data.messageKey).toBe("waitlist.success");
    expect(typeof data.id).toBe("string");
    expect(getDevWaitlistEntries()).toHaveLength(1);
    expect(getDevWaitlistEntries()[0]?.email).toBe("alex@eyekoa.example");
  });

  it("returns 400 for invalid email, oversized email, invalid locale, and malformed JSON", async () => {
    const invalidEmailRes = await POST(
      makeWaitlistRequest({ ...VALID_PAYLOAD, email: "not-an-email" }, "198.51.100.11"),
    );
    expect(invalidEmailRes.status).toBe(400);
    expect((await invalidEmailRes.json()).error).toBe("validation_error");

    const hugeEmail = `${"a".repeat(246)}@test.com`;
    expect(hugeEmail.length).toBeGreaterThan(254);
    const oversizedRes = await POST(
      makeWaitlistRequest({ ...VALID_PAYLOAD, email: hugeEmail }, "198.51.100.12"),
    );
    expect(oversizedRes.status).toBe(400);

    const badLocaleRes = await POST(
      makeWaitlistRequest({ ...VALID_PAYLOAD, locale: "fr" }, "198.51.100.13"),
    );
    expect(badLocaleRes.status).toBe(400);

    const badJsonRes = await POST(makeWaitlistRequest("{not valid json", "198.51.100.14"));
    expect(badJsonRes.status).toBe(400);
    expect((await badJsonRes.json()).error).toBe("invalid_json");
  });

  it("drops filled honeypot silently with 200 without saving to store", async () => {
    const res = await POST(
      makeWaitlistRequest({ ...VALID_PAYLOAD, website: "https://spam.example" }),
    );
    const data = (await res.json()) as { ok: boolean; messageKey: string };

    expect(res.status).toBe(200);
    expect(data).toEqual({ ok: true, messageKey: "waitlist.success" });
    expect(getDevWaitlistEntries()).toHaveLength(0);
  });

  it("rate limits repeated requests per IP with 429 and Retry-After header", async () => {
    const ip = "203.0.113.42";
    for (let i = 0; i < 5; i += 1) {
      const res = await POST(makeWaitlistRequest(VALID_PAYLOAD, ip));
      expect(res.status).toBe(201);
    }

    const blocked = await POST(makeWaitlistRequest(VALID_PAYLOAD, ip));
    const body = (await blocked.json()) as { ok: boolean; error: string };

    expect(blocked.status).toBe(429);
    expect(body).toEqual({ ok: false, error: "rate_limited" });
    expect(Number(blocked.headers.get("Retry-After"))).toBeGreaterThan(0);
  });

  it("fails closed with 503 when NODE_ENV=production and no sink env var is configured", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("BACKEND_API_URL", "");
    vi.stubEnv("WAITLIST_WEBHOOK_URL", "");

    const res = await POST(makeWaitlistRequest(VALID_PAYLOAD, "203.0.113.77"));
    const body = (await res.json()) as { ok: boolean; error: string };

    expect(res.status).toBe(503);
    expect(body).toEqual({ ok: false, error: "waitlist_not_configured" });
  });

  it("returns 502 upstream_unavailable when upstream webhook returns 500 or aborts", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("WAITLIST_WEBHOOK_URL", "https://hooks.eyekoa.example/waitlist");

    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(new Response("Upstream error", { status: 500 }))
      .mockRejectedValueOnce(new DOMException("The operation was aborted.", "AbortError"));

    const res500 = await POST(makeWaitlistRequest(VALID_PAYLOAD, "203.0.113.88"));
    expect(res500.status).toBe(502);
    expect(await res500.json()).toEqual({ ok: false, error: "upstream_unavailable" });

    const resAbort = await POST(makeWaitlistRequest(VALID_PAYLOAD, "203.0.113.89"));
    expect(resAbort.status).toBe(502);
    expect(await resAbort.json()).toEqual({ ok: false, error: "upstream_unavailable" });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("prefers BACKEND_API_URL with Bearer token over WAITLIST_WEBHOOK_URL", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("BACKEND_API_URL", "https://api.eyekoa.example/v1/waitlist");
    vi.stubEnv("BACKEND_API_KEY", "ek_test_bearer_token");
    vi.stubEnv("WAITLIST_WEBHOOK_URL", "https://hooks.eyekoa.example/fallback");

    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ id: "wl_backend_42" }), {
          status: 201,
          headers: { "Content-Type": "application/json" },
        }),
      );

    const res = await POST(makeWaitlistRequest(VALID_PAYLOAD, "203.0.113.99"));
    expect(res.status).toBe(201);
    expect(await res.json()).toEqual({
      ok: true,
      id: "wl_backend_42",
      messageKey: "waitlist.success",
    });

    const [url, init] = fetchMock.mock.calls[0] ?? [];
    expect(url).toBe("https://api.eyekoa.example/v1/waitlist");
    expect((init?.headers as Record<string, string>).Authorization).toBe(
      "Bearer ek_test_bearer_token",
    );
  });
});
