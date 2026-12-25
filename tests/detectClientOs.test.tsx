// TDD tests for OS detection, DownloadHubClient SSR safety, checksum copy, and SmartScreen notices.
import "@testing-library/jest-dom/vitest";
import { renderToString } from "react-dom/server";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { detectClientOs } from "@/lib/detectClientOs";
import { DownloadHubClient } from "@/components/interactive/DownloadHubClient";
import { getDictionary } from "@/lib/i18n/getDictionary";

async function loadHubWithEnv(env: Record<string, string>) {
  vi.resetModules();
  for (const [key, value] of Object.entries(env)) {
    vi.stubEnv(key, value);
  }
  const [{ DownloadHubClient: FreshHub }, { getDictionary: freshDict }] = await Promise.all([
    import("@/components/interactive/DownloadHubClient"),
    import("@/lib/i18n/getDictionary"),
  ]);
  return { FreshHub, copy: freshDict("en").pages.download };
}

describe("detectClientOs", () => {
  it("detects Windows desktop user agents", () => {
    expect(
      detectClientOs("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"),
    ).toBe("windows");
  });

  it("detects macOS desktop user agents", () => {
    expect(
      detectClientOs("Mozilla/5.0 (Macintosh; Intel Mac OS X 14_7) AppleWebKit/605.1.15"),
    ).toBe("macos");
  });

  it("detects Android before Linux fallback", () => {
    expect(
      detectClientOs("Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 Mobile"),
    ).toBe("android");
  });

  it("detects iPhone and iPadOS touch devices as ios", () => {
    expect(
      detectClientOs("Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15"),
    ).toBe("ios");
    expect(
      detectClientOs("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)", "MacIntel", 5),
    ).toBe("ios");
  });

  it("returns other for empty or unrecognized user agents", () => {
    expect(detectClientOs("")).toBe("other");
    expect(detectClientOs("Mozilla/5.0 (X11; Linux x86_64) Gecko/20100101 Firefox/132.0")).toBe(
      "other",
    );
  });
});

describe("DownloadHubClient", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllEnvs();
    vi.resetModules();
    vi.restoreAllMocks();
  });

  it("renders deterministically on SSR with mobile-wrapping CTAs and 2-col metadata for Android/iOS", () => {
    const dict = getDictionary("en");
    const html = renderToString(<DownloadHubClient locale="en" copy={dict.pages.download} />);

    expect(html).toContain("5.2 MB");
    expect(html).toContain("~15 MB");
    expect(html).toContain('id="waitlist"');
    expect(html).toContain("whitespace-normal");
    expect(html).not.toContain('data-detected-os="true"');

    render(<DownloadHubClient locale="en" copy={dict.pages.download} />);
    const androidMeta = screen.getByTestId("platform-card-android").querySelector("dl");
    const windowsMeta = screen.getByTestId("platform-card-windows").querySelector("dl");
    expect(androidMeta?.className).toContain("sm:grid-cols-2");
    expect(androidMeta?.className).not.toContain("sm:grid-cols-3");
    expect(windowsMeta?.className).toContain("sm:grid-cols-3");
  });

  it("highlights the detected platform card inside useEffect after mount", async () => {
    vi.spyOn(window.navigator, "userAgent", "get").mockReturnValue(
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
    );
    const dict = getDictionary("en");
    render(<DownloadHubClient locale="en" copy={dict.pages.download} />);

    await waitFor(() => {
      expect(screen.getByTestId("platform-card-windows")).toHaveAttribute(
        "data-detected-os",
        "true",
      );
    });
    expect(screen.getByTestId("platform-card-macos")).toHaveAttribute("data-detected-os", "false");
  });

  it("shows SmartScreen note when unsigned and hides it when codeSigned is true", async () => {
    const unsigned = await loadHubWithEnv({ NEXT_PUBLIC_WINDOWS_CODE_SIGNED: "false" });
    render(<unsigned.FreshHub locale="en" copy={unsigned.copy} />);
    expect(screen.getByTestId("smartscreen-note")).toBeInTheDocument();

    cleanup();
    const signed = await loadHubWithEnv({ NEXT_PUBLIC_WINDOWS_CODE_SIGNED: "true" });
    render(<signed.FreshHub locale="en" copy={signed.copy} />);
    expect(screen.queryByTestId("smartscreen-note")).not.toBeInTheDocument();
  });

  it("renders SHA-256 copy block only when sha256 is configured and safely ignores late clipboard resolves after unmount", async () => {
    const noHash = await loadHubWithEnv({ NEXT_PUBLIC_RELEASE_WINDOWS_SHA256: "" });
    render(<noHash.FreshHub locale="en" copy={noHash.copy} />);
    expect(screen.queryByTestId("sha256-block")).not.toBeInTheDocument();

    cleanup();
    const hash = "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
    const withHash = await loadHubWithEnv({ NEXT_PUBLIC_RELEASE_WINDOWS_SHA256: hash });
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    render(<withHash.FreshHub locale="en" copy={withHash.copy} />);
    expect(screen.getByTestId("sha256-block")).toHaveTextContent(hash);
    fireEvent.click(screen.getByRole("button", { name: withHash.copy.copySha }));

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith(hash);
    });
    expect(await screen.findByText(withHash.copy.copiedSha)).toBeInTheDocument();

    // Verify late clipboard resolution after unmount does not trigger errors.
    cleanup();
    let resolveLate!: () => void;
    const lateWrite = vi.fn(() => new Promise<void>((res) => (resolveLate = res)));
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: lateWrite },
      configurable: true,
    });
    const { unmount } = render(<withHash.FreshHub locale="en" copy={withHash.copy} />);
    fireEvent.click(screen.getByRole("button", { name: withHash.copy.copySha }));
    unmount();
    resolveLate();
    await Promise.resolve();
  });
});
