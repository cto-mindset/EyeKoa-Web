// Waitlist API endpoint with rate limiting, Zod validation, honeypot drop, and fail-closed sinks.
import { NextResponse } from "next/server";
import {
  checkWaitlistRateLimit,
  extractClientIp,
} from "@/lib/backend/rateLimiter";
import {
  WaitlistNotConfiguredError,
  WaitlistUpstreamError,
  createWaitlistStore,
} from "@/lib/backend/waitlistStore";
import {
  formatWaitlistIssues,
  normalizeWaitlistEntry,
  waitlistSchema,
} from "@/lib/validation/waitlistSchema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request): Promise<NextResponse> {
  const clientIp = extractClientIp(request);
  const limit = checkWaitlistRateLimit(clientIp);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "rate_limited" },
      {
        status: 429,
        headers: {
          "Retry-After": String(limit.retryAfterSec),
          "Cache-Control": "no-store",
        },
      },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid_json" },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const parsed = waitlistSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "validation_error",
        issues: formatWaitlistIssues(parsed.error),
      },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json(
      { ok: true, messageKey: "waitlist.success" },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const store = createWaitlistStore();
    const entry = normalizeWaitlistEntry(parsed.data);
    const saved = await store.save(entry);
    return NextResponse.json(
      { ok: true, id: saved.id, messageKey: "waitlist.success" },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    if (error instanceof WaitlistNotConfiguredError) {
      return NextResponse.json(
        { ok: false, error: "waitlist_not_configured" },
        { status: 503, headers: { "Cache-Control": "no-store" } },
      );
    }
    if (error instanceof WaitlistUpstreamError) {
      return NextResponse.json(
        { ok: false, error: "upstream_unavailable" },
        { status: 502, headers: { "Cache-Control": "no-store" } },
      );
    }
    console.error("Unexpected waitlist persistence error.");
    return NextResponse.json(
      { ok: false, error: "upstream_unavailable" },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
