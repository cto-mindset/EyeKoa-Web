// TDD tests for POST /api/webhooks/paddle secret checks, HMAC validation, and idempotency.
import { createHmac } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/webhooks/paddle/route";
import { resetIdempotencyStore } from "@/lib/backend/idempotencyStore";

const TEST_SECRET = "pdl_ntfset_webhook_route_secret";

function buildSignedWebhookRequest(rawBody: string, secret = TEST_SECRET): Request {
  const ts = Math.floor(Date.now() / 1000);
  const h1 = createHmac("sha256", secret).update(`${ts}:${rawBody}`, "utf8").digest("hex");
  return new Request("https://eyekoa.com/api/webhooks/paddle", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Paddle-Signature": `ts=${ts};h1=${h1}`,
    },
    body: rawBody,
  });
}

describe("POST /api/webhooks/paddle", () => {
  beforeEach(() => {
    resetIdempotencyStore();
    vi.stubEnv("PADDLE_WEBHOOK_SECRET", TEST_SECRET);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("returns 503 when PADDLE_WEBHOOK_SECRET is missing", async () => {
    vi.stubEnv("PADDLE_WEBHOOK_SECRET", "");
    const rawBody = JSON.stringify({ event_id: "evt_00", event_type: "transaction.completed" });
    const res = await POST(buildSignedWebhookRequest(rawBody));

    expect(res.status).toBe(503);
    expect(await res.json()).toEqual({ error: "webhook_not_configured" });
  });

  it("returns 401 for missing or crafted invalid Paddle-Signature without throwing", async () => {
    const rawBody = JSON.stringify({ event_id: "evt_01", event_type: "transaction.completed" });
    const missingSigReq = new Request("https://eyekoa.com/api/webhooks/paddle", {
      method: "POST",
      body: rawBody,
    });
    expect((await POST(missingSigReq)).status).toBe(401);

    const craftedReq = new Request("https://eyekoa.com/api/webhooks/paddle", {
      method: "POST",
      headers: { "Paddle-Signature": `ts=${Math.floor(Date.now() / 1000)};h1=short` },
      body: rawBody,
    });
    const res = await POST(craftedReq);
    expect(res.status).toBe(401);
    expect(await res.json()).toEqual({ error: "invalid_signature" });
  });

  it("returns 400 for malformed JSON or missing event_id after valid signature", async () => {
    const malformedRes = await POST(buildSignedWebhookRequest("{bad json"));
    expect(malformedRes.status).toBe(400);
    expect(await malformedRes.json()).toEqual({ error: "invalid_payload" });

    const missingIdRes = await POST(
      buildSignedWebhookRequest(JSON.stringify({ event_type: "transaction.completed" })),
    );
    expect(missingIdRes.status).toBe(400);
    expect(await missingIdRes.json()).toEqual({ error: "invalid_payload" });
  });

  it("processes valid transaction.completed once and flags duplicate replays with duplicate: true", async () => {
    const rawBody = JSON.stringify({
      event_id: "evt_txn_123",
      event_type: "transaction.completed",
      data: { id: "txn_abc", status: "completed" },
    });

    const first = await POST(buildSignedWebhookRequest(rawBody));
    expect(first.status).toBe(200);
    expect(await first.json()).toEqual({ received: true, eventId: "evt_txn_123" });

    const replay = await POST(buildSignedWebhookRequest(rawBody));
    expect(replay.status).toBe(200);
    expect(await replay.json()).toEqual({
      received: true,
      eventId: "evt_txn_123",
      duplicate: true,
    });
  });

  it("deduplicates concurrent webhook deliveries atomically via claim()", async () => {
    const rawBody = JSON.stringify({
      event_id: "evt_concurrent_01",
      event_type: "transaction.completed",
    });

    const [resA, resB] = await Promise.all([
      POST(buildSignedWebhookRequest(rawBody)),
      POST(buildSignedWebhookRequest(rawBody)),
    ]);

    expect(resA.status).toBe(200);
    expect(resB.status).toBe(200);

    const bodies = [
      (await resA.json()) as { received: boolean; eventId: string; duplicate?: boolean },
      (await resB.json()) as { received: boolean; eventId: string; duplicate?: boolean },
    ];
    expect(bodies.filter((b) => b.duplicate === undefined)).toHaveLength(1);
    expect(bodies.filter((b) => b.duplicate === true)).toHaveLength(1);
  });

  it("handles subscription.activated and subscription.canceled hooks cleanly", async () => {
    for (const eventType of ["subscription.activated", "subscription.canceled"] as const) {
      const eventId = `evt_${eventType}`;
      const res = await POST(
        buildSignedWebhookRequest(JSON.stringify({ event_id: eventId, event_type: eventType })),
      );
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({ received: true, eventId });
    }
  });
});
