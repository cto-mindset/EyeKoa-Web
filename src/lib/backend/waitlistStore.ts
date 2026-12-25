// Pluggable waitlist persistence adapter with fail-closed production semantics and HTTP timeout.
import { randomUUID } from "node:crypto";
import type { NormalizedWaitlistEntry } from "@/lib/validation/waitlistSchema";

const UPSTREAM_TIMEOUT_MS = 5_000;
const MAX_DEV_WAITLIST_ENTRIES = 10_000;

export class WaitlistNotConfiguredError extends Error {
  constructor(message = "Production waitlist persistence sink is not configured.") {
    super(message);
    this.name = "WaitlistNotConfiguredError";
  }
}

export class WaitlistUpstreamError extends Error {
  public readonly statusCode?: number;

  constructor(message: string, statusCode?: number) {
    super(message);
    this.name = "WaitlistUpstreamError";
    this.statusCode = statusCode;
  }
}

export interface WaitlistStoreAdapter {
  save(entry: NormalizedWaitlistEntry): Promise<{ id: string }>;
}

const devWaitlistEntries: Array<NormalizedWaitlistEntry & { id: string }> = [];

export function getDevWaitlistEntries(): ReadonlyArray<NormalizedWaitlistEntry & { id: string }> {
  return devWaitlistEntries;
}

export function resetDevWaitlistEntries(): void {
  devWaitlistEntries.length = 0;
}

function cleanEnvValue(value: string | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function validateHttpUrl(rawUrl: string, envName: string): string {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new WaitlistNotConfiguredError(`${envName} is not a valid URL.`);
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new WaitlistNotConfiguredError(`${envName} must use http or https protocol.`);
  }
  return parsed.toString();
}

function createHttpWaitlistStore(
  endpointUrl: string,
  bearerToken: string | null,
  sinkLabel: string,
): WaitlistStoreAdapter {
  return {
    async save(entry: NormalizedWaitlistEntry): Promise<{ id: string }> {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => {
        controller.abort();
      }, UPSTREAM_TIMEOUT_MS);

      const headers: Record<string, string> = {
        "Content-Type": "application/json",
        Accept: "application/json",
      };
      if (bearerToken) {
        headers.Authorization = `Bearer ${bearerToken}`;
      }

      try {
        const response = await fetch(endpointUrl, {
          method: "POST",
          headers,
          body: JSON.stringify(entry),
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new WaitlistUpstreamError(
            `${sinkLabel} responded with HTTP ${response.status}.`,
            response.status,
          );
        }

        const rawText = await response.text();
        if (rawText.trim().length > 0) {
          try {
            const parsed = JSON.parse(rawText) as { id?: unknown };
            if (typeof parsed.id === "string" && parsed.id.trim().length > 0) {
              return { id: parsed.id.trim() };
            }
          } catch {
            // Non-JSON 2xx acknowledgement is accepted with a generated local correlation ID.
          }
        }

        return { id: `wl_${randomUUID()}` };
      } catch (error) {
        if (error instanceof WaitlistUpstreamError) {
          throw error;
        }
        if (error instanceof Error && error.name === "AbortError") {
          throw new WaitlistUpstreamError(`${sinkLabel} request timed out.`);
        }
        throw new WaitlistUpstreamError(`${sinkLabel} request failed.`);
      } finally {
        clearTimeout(timeoutId);
      }
    },
  };
}

function createDevWaitlistStore(): WaitlistStoreAdapter {
  return {
    async save(entry: NormalizedWaitlistEntry): Promise<{ id: string }> {
      const id = `dev_${randomUUID()}`;
      if (devWaitlistEntries.length >= MAX_DEV_WAITLIST_ENTRIES) {
        devWaitlistEntries.shift();
      }
      devWaitlistEntries.push({ ...entry, id });
      return { id };
    },
  };
}

export function createWaitlistStore(
  env: Record<string, string | undefined> = process.env,
): WaitlistStoreAdapter {
  const backendApiUrl = cleanEnvValue(env.BACKEND_API_URL);
  if (backendApiUrl) {
    const validatedUrl = validateHttpUrl(backendApiUrl, "BACKEND_API_URL");
    const backendApiKey = cleanEnvValue(env.BACKEND_API_KEY);
    return createHttpWaitlistStore(validatedUrl, backendApiKey, "BACKEND_API_URL");
  }

  const webhookUrl = cleanEnvValue(env.WAITLIST_WEBHOOK_URL);
  if (webhookUrl) {
    const validatedUrl = validateHttpUrl(webhookUrl, "WAITLIST_WEBHOOK_URL");
    return createHttpWaitlistStore(validatedUrl, null, "WAITLIST_WEBHOOK_URL");
  }

  if (env.NODE_ENV === "production") {
    throw new WaitlistNotConfiguredError();
  }

  return createDevWaitlistStore();
}
