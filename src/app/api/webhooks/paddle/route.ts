// Paddle Billing webhook handler enforcing raw HMAC-SHA256 verification and event idempotency.
import { NextResponse } from "next/server";
import { z } from "zod";
import { getDefaultIdempotencyStore } from "@/lib/backend/idempotencyStore";
import { getServerRuntimeConfig } from "@/lib/config";
import { verifyPaddleSignature } from "@/lib/payments/verifyPaddleSignature";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const paddleWebhookPayloadSchema = z.object({
  event_id: z.string().trim().min(1),
  event_type: z.string().trim().min(1),
  data: z.unknown().optional(),
});

function handleVerifiedEvent(eventType: string, eventId: string): void {
  switch (eventType) {
    case "transaction.completed":
      // One-time Companion Pro license fulfillment hook for future backend adapter.
      console.info(`Paddle webhook processed: event_type=${eventType} event_id=${eventId}`);
      break;
    case "subscription.activated":
    case "subscription.canceled":
      // Extensibility hooks kept clean for future recurring billing plans.
      console.info(`Paddle webhook hook received: event_type=${eventType} event_id=${eventId}`);
      break;
    default:
      break;
  }
}

export async function POST(request: Request): Promise<NextResponse> {
  const { paddleWebhookSecret } = getServerRuntimeConfig();
  if (!paddleWebhookSecret) {
    return NextResponse.json(
      { error: "webhook_not_configured" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  const rawBody = await request.text();
  const signatureHeader = request.headers.get("paddle-signature");
  const verification = verifyPaddleSignature(rawBody, signatureHeader, paddleWebhookSecret);
  if (!verification.valid) {
    return NextResponse.json(
      { error: "invalid_signature" },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { error: "invalid_payload" },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const parsedPayload = paddleWebhookPayloadSchema.safeParse(parsedJson);
  if (!parsedPayload.success) {
    return NextResponse.json(
      { error: "invalid_payload" },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const { event_id: eventId, event_type: eventType } = parsedPayload.data;
  const idempotencyStore = getDefaultIdempotencyStore();

  const claimed = await idempotencyStore.claim(eventId);
  if (!claimed) {
    return NextResponse.json(
      { received: true, eventId, duplicate: true },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    handleVerifiedEvent(eventType, eventId);
  } catch {
    await idempotencyStore.release(eventId);
    console.error(`Paddle webhook handler error: event_type=${eventType} event_id=${eventId}`);
    return NextResponse.json(
      { error: "webhook_processing_error" },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }

  return NextResponse.json(
    { received: true, eventId },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
