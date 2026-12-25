// Pure client OS detection helper supporting mobile-first matching and iPadOS touch heuristic.

export type PlatformKey = "windows" | "macos" | "android" | "ios";
export type DetectedOs = PlatformKey | "other";

export function detectClientOs(
  userAgent: string,
  platform = "",
  maxTouchPoints = 0,
): DetectedOs {
  const ua = userAgent.toLowerCase();
  const plat = platform.toLowerCase();

  if (!ua && !plat) return "other";
  if (ua.includes("android")) return "android";
  if (ua.includes("iphone") || ua.includes("ipad") || ua.includes("ipod")) return "ios";
  if (plat === "macintel" && maxTouchPoints > 1) return "ios";
  if (ua.includes("mac os x") || ua.includes("macintosh") || plat.startsWith("mac")) {
    return "macos";
  }
  if (ua.includes("windows") || plat.startsWith("win")) return "windows";

  return "other";
}