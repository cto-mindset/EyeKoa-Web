// Constant-time Paddle-Signature HMAC-SHA256 verifier supporting key rotation and replay limits.
import { createHmac, timingSafeEqual } from "node:crypto";

const SIGNATURE_TOLERANCE_SECONDS = 300;
const DIGITS_ONLY_REGEX = /^\d+$/;
const HEX_SHA256_REGEX = /^[0-9a-fA-F]{64}$/;

export type SignatureFailureReason =
  | "missing_header"
  | "missing_secret"
  | "malformed_header"
  | "timestamp_expired"
  | "signature_mismatch";

export interface SignatureVerificationResult {
  valid: boolean;
  reason?: SignatureFailureReason;
}

interface ParsedSignatureHeader {
  tsValues: string[];
  h1Values: string[];
}

function parsePaddleSignatureHeader(header: string): ParsedSignatureHeader {
  const tsValues: string[] = [];
  const h1Values: string[] = [];

  for (const part of header.split(";")) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex <= 0) continue;

    const key = trimmed.slice(0, eqIndex).trim();
    const value = trimmed.slice(eqIndex + 1).trim();
    if (!value) continue;

    if (key === "ts") {
      tsValues.push(value);
    } else if (key === "h1") {
      h1Values.push(value);
    }
  }

  return { tsValues, h1Values };
}

export function verifyPaddleSignature(
  rawBody: string,
  signatureHeader: string | null,
  secret: string,
  nowUnixSec: number = Math.floor(Date.now() / 1000),
): SignatureVerificationResult {
  if (!secret || secret.trim().length === 0) {
    return { valid: false, reason: "missing_secret" };
  }

  if (!signatureHeader || signatureHeader.trim().length === 0) {
    return { valid: false, reason: "missing_header" };
  }

  const { tsValues, h1Values } = parsePaddleSignatureHeader(signatureHeader);
  if (tsValues.length !== 1 || h1Values.length === 0) {
    return { valid: false, reason: "malformed_header" };
  }

  const tsRaw = tsValues[0];
  if (!DIGITS_ONLY_REGEX.test(tsRaw)) {
    return { valid: false, reason: "malformed_header" };
  }

  const ts = Number(tsRaw);
  if (!Number.isSafeInteger(ts)) {
    return { valid: false, reason: "malformed_header" };
  }

  if (Math.abs(nowUnixSec - ts) > SIGNATURE_TOLERANCE_SECONDS) {
    return { valid: false, reason: "timestamp_expired" };
  }

  const validHexCandidates = h1Values.filter((candidate) => HEX_SHA256_REGEX.test(candidate));
  if (validHexCandidates.length === 0) {
    return { valid: false, reason: "malformed_header" };
  }

  const expectedDigest = createHmac("sha256", secret)
    .update(`${tsRaw}:${rawBody}`, "utf8")
    .digest();

  let matched = false;
  for (const candidate of validHexCandidates) {
    const candidateDigest = Buffer.from(candidate, "hex");
    if (
      candidateDigest.length === expectedDigest.length &&
      timingSafeEqual(expectedDigest, candidateDigest)
    ) {
      matched = true;
    }
  }

  return matched ? { valid: true } : { valid: false, reason: "signature_mismatch" };
}
