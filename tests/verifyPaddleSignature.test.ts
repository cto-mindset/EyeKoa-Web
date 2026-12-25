// TDD tests for Paddle-Signature HMAC-SHA256 verification, key rotation, and replay protection.
import { createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import { verifyPaddleSignature } from "@/lib/payments/verifyPaddleSignature";

function signPaddlePayload(rawBody: string, ts: number, secret: string): string {
  return createHmac("sha256", secret).update(`${ts}:${rawBody}`, "utf8").digest("hex");
}

describe("verifyPaddleSignature", () => {
  const secret = "pdl_ntfset_test_secret_value";
  const now = 1_766_685_600;
  const rawBody = JSON.stringify({ event_id: "evt_01", event_type: "transaction.completed" });

  it("accepts a valid HMAC-SHA256 ts=<now>;h1=<hex> signature", () => {
    const sig = signPaddlePayload(rawBody, now, secret);
    const result = verifyPaddleSignature(rawBody, `ts=${now};h1=${sig}`, secret, now);

    expect(result).toEqual({ valid: true });
  });

  it("accepts multiple h1 signatures for key rotation", () => {
    const validSig = signPaddlePayload(rawBody, now, secret);
    const oldHexSig = "0".repeat(64);
    const rotatedWithShort = `ts=${now};h1=bad_short_sig;h1=${validSig}`;
    const rotatedWithHex = `ts=${now};h1=${oldHexSig};h1=${validSig}`;

    expect(verifyPaddleSignature(rawBody, rotatedWithShort, secret, now)).toEqual({ valid: true });
    expect(verifyPaddleSignature(rawBody, rotatedWithHex, secret, now)).toEqual({ valid: true });
  });

  it("rejects a tampered body with signature_mismatch", () => {
    const sig = signPaddlePayload(rawBody, now, secret);
    const tampered = JSON.stringify({ event_id: "evt_01", event_type: "subscription.canceled" });
    const result = verifyPaddleSignature(tampered, `ts=${now};h1=${sig}`, secret, now);

    expect(result).toEqual({ valid: false, reason: "signature_mismatch" });
  });

  it("rejects missing secret, missing header, missing ts, non-hex h1, and short h1 without throwing RangeError", () => {
    const validSig = signPaddlePayload(rawBody, now, secret);

    expect(verifyPaddleSignature(rawBody, `ts=${now};h1=${validSig}`, "", now)).toEqual({
      valid: false,
      reason: "missing_secret",
    });
    expect(verifyPaddleSignature(rawBody, null, secret, now)).toEqual({
      valid: false,
      reason: "missing_header",
    });
    expect(verifyPaddleSignature(rawBody, "", secret, now)).toEqual({
      valid: false,
      reason: "missing_header",
    });
    expect(verifyPaddleSignature(rawBody, `h1=${validSig}`, secret, now)).toEqual({
      valid: false,
      reason: "malformed_header",
    });
    expect(verifyPaddleSignature(rawBody, `ts=not-a-number;h1=${validSig}`, secret, now)).toEqual({
      valid: false,
      reason: "malformed_header",
    });
    expect(verifyPaddleSignature(rawBody, `ts=${now};h1=${"z".repeat(64)}`, secret, now)).toEqual({
      valid: false,
      reason: "malformed_header",
    });
    expect(verifyPaddleSignature(rawBody, `ts=${now};h1=abcd1234`, secret, now)).toEqual({
      valid: false,
      reason: "malformed_header",
    });
    expect(verifyPaddleSignature(rawBody, `ts=${now};h1=${validSig}ff`, secret, now)).toEqual({
      valid: false,
      reason: "malformed_header",
    });
  });

  it("rejects stale timestamps (now - ts > 300) and far-future timestamps (ts - now > 300)", () => {
    const staleTs = now - 301;
    const futureTs = now + 301;
    const boundaryTs = now - 300;

    expect(
      verifyPaddleSignature(
        rawBody,
        `ts=${staleTs};h1=${signPaddlePayload(rawBody, staleTs, secret)}`,
        secret,
        now,
      ),
    ).toEqual({ valid: false, reason: "timestamp_expired" });

    expect(
      verifyPaddleSignature(
        rawBody,
        `ts=${futureTs};h1=${signPaddlePayload(rawBody, futureTs, secret)}`,
        secret,
        now,
      ),
    ).toEqual({ valid: false, reason: "timestamp_expired" });

    expect(
      verifyPaddleSignature(
        rawBody,
        `ts=${boundaryTs};h1=${signPaddlePayload(rawBody, boundaryTs, secret)}`,
        secret,
        now,
      ),
    ).toEqual({ valid: true });
  });
});
