// Zod validation schema and normalization helpers for EyeKoa waitlist submissions.
import { z } from "zod";

export const WAITLIST_PLATFORMS = ["windows", "macos", "android", "ios", "all"] as const;
export const WAITLIST_SOURCES = ["hero", "pricing_modal", "download", "footer"] as const;

export const waitlistSchema = z.object({
  email: z.string().trim().toLowerCase().min(1).max(254).email(),
  locale: z.enum(["en", "uz", "ru"]),
  platformInterest: z.enum(WAITLIST_PLATFORMS),
  earlyBird: z.boolean().optional().default(false),
  source: z.enum(WAITLIST_SOURCES),
  website: z.string().max(200).optional(),
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;

export interface NormalizedWaitlistEntry {
  email: string;
  locale: "en" | "uz" | "ru";
  platformInterest: (typeof WAITLIST_PLATFORMS)[number];
  earlyBird: boolean;
  source: (typeof WAITLIST_SOURCES)[number];
  submittedAt: string;
}

export interface ValidationIssue {
  path: string;
  message: string;
}

export function normalizeWaitlistEntry(
  input: WaitlistInput,
  now: Date = new Date(),
): NormalizedWaitlistEntry {
  return {
    email: input.email,
    locale: input.locale,
    platformInterest: input.platformInterest,
    earlyBird: input.earlyBird,
    source: input.source,
    submittedAt: now.toISOString(),
  };
}

export function formatWaitlistIssues(error: z.ZodError): ValidationIssue[] {
  return error.issues.map((issue) => ({
    path: issue.path.join("."),
    message: issue.message,
  }));
}
