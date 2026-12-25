// TDD tests for OS detection, DownloadHubClient SSR safety, checksum copy, and SmartScreen notices.
import "@testing-library/jest-dom/vitest";
import { renderToString } from "react-dom/server";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { detectClientOs } from "@/lib/detectClientOs";
import { DownloadHubClient } from "@/components/interactive/DownloadHubClient";
import { buildSiteConfig } from "@/lib/siteConfig";
import { getDictionary } from "@/lib/i18n/getDictionary";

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
    vi.restoreAllMocks();
  });

  it("renders deterministically on SSR without reading navigator", () => {
    const dict = getDictionary("en");
    const html = renderToString(
      <DownloadHubClient locale="en" copy={dict.pages.download} />,
    );

    expect(html).toContain("5.2 MB");
    expect(html).toContain("~15 MB");
    expect(html).toContain('id="waitlist"');
    expect(html).not.toContain('data-detected-os="true"');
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

  it("shows SmartScreen note when unsigned and hides it when codeSigned is true", () => {
    const dict = getDictionary("en");
    const unsignedConfig = buildSiteConfig({ NEXT_PUBLIC_WINDOWS_CODE_SIGNED: "false" });
    const { rerender } = render(
      <DownloadHubClient
        locale="en"
        copy={dict.pages.download}
        releases={unsignedConfig.releases}
      />,
    );

    expect(screen.getByTestId("smartscreen-note")).toBeInTheDocument();

    const signedConfig = buildSiteConfig({ NEXT_PUBLIC_WINDOWS_CODE_SIGNED: "true" });
    rerender(
      <DownloadHubClient
        locale="en"
        copy={dict.pages.download}
        releases={signedConfig.releases}
      />,
    );

    expect(screen.queryByTestId("smartscreen-note")).not.toBeInTheDocument();
  });

  it("renders SHA-256 copy block only when sha256 is configured and handles clipboard write", async () => {
    const dict = getDictionary("en");
    const noHashConfig = buildSiteConfig({});
    const { rerender } = render(
      <DownloadHubClient
        locale="en"
        copy={dict.pages.download}
        releases={noHashConfig.releases}
      />,
    );

    expect(screen.queryByTestId("sha256-block")).not.toBeInTheDocument();

    const hash = "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
    const withHashConfig = buildSiteConfig({ NEXT_PUBLIC_RELEASE_WINDOWS_SHA256: hash });
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    rerender(
      <DownloadHubClient
        locale="en"
        copy={dict.pages.download}
        releases={withHashConfig.releases}
      />,
    );

    expect(screen.getByTestId("sha256-block")).toHaveTextContent(hash);
    fireEvent.click(screen.getByRole("button", { name: dict.pages.download.copySha }));

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith(hash);
    });
    expect(await screen.findByText(dict.pages.download.copiedSha)).toBeInTheDocument();
  });
});
