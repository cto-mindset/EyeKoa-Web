// Unit and SSR-safety tests for EyeKoa interactive feature labs and dual-device sync stage.
import "@testing-library/jest-dom/vitest";
import { renderToString } from "react-dom/server";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DynamicIslandLab } from "@/components/interactive/DynamicIslandLab";
import { StrictModeHoldLab } from "@/components/interactive/StrictModeHoldLab";
import { FontThemeLab } from "@/components/interactive/FontThemeLab";
import { SyncDeviceStage } from "@/components/interactive/SyncDeviceStage";
import { usePreferencesStore } from "@/store/usePreferencesStore";

describe("Interactive Labs SSR safety (RF-3)", () => {
  it("renders all 4 interactive labs via renderToString deterministically without localStorage or time leakage", () => {
    const getItemSpy = vi.spyOn(Storage.prototype, "getItem");
    const setItemSpy = vi.spyOn(Storage.prototype, "setItem");
    const renderAll = () => ({
      island: renderToString(<DynamicIslandLab />),
      strict: renderToString(<StrictModeHoldLab />),
      font: renderToString(<FontThemeLab />),
      sync: renderToString(<SyncDeviceStage />),
    });

    try {
      vi.setSystemTime(new Date("2025-01-01T00:00:00.000Z"));
      const passA = renderAll();

      vi.setSystemTime(new Date("2029-06-15T12:34:56.000Z"));
      const passB = renderAll();

      expect(passA.island).toContain("VS Code");
      expect(passA.strict).toContain("Strict");
      expect(passA.font).toContain("Figtree");
      expect(passA.sync).toContain("00:20");

      // Byte-for-byte identical HTML across timestamps proves zero Date.now() output leakage.
      expect(passB).toEqual(passA);

      expect(getItemSpy).not.toHaveBeenCalled();
      expect(setItemSpy).not.toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
      getItemSpy.mockRestore();
      setItemSpy.mockRestore();
    }
  });
});

describe("DynamicIslandLab", () => {
  afterEach(() => {
    cleanup();
  });

  it("switches from Dynamic Island pill mode on VS Code to Silent Pause on Zoom", () => {
    render(<DynamicIslandLab />);

    const status = screen.getByRole("status");
    expect(status).toHaveAttribute("data-island-mode", "pill");
    expect(status.textContent?.toLowerCase()).toContain("dynamic island");

    fireEvent.click(screen.getByRole("button", { name: "Zoom" }));

    expect(status).toHaveAttribute("data-island-mode", "silent");
    expect(status.textContent?.toLowerCase()).toContain("silent pause");

    fireEvent.click(screen.getByRole("button", { name: "Cursor" }));

    expect(status).toHaveAttribute("data-island-mode", "pill");
  });
});

describe("StrictModeHoldLab", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it("resets progress to 0 when released before 5000ms in Strict mode", () => {
    render(<StrictModeHoldLab />);

    fireEvent.click(screen.getByRole("button", { name: /Strict/i }));

    const holdButton = screen.getByRole("button", { name: /Hold 5s to skip/i });
    const progressMeter = screen.getByTestId("strict-hold-progress");
    const breakState = screen.getByTestId("strict-break-state");

    expect(breakState).toHaveAttribute("data-break-state", "active");
    expect(progressMeter).toHaveAttribute("data-progress", "0");

    fireEvent.pointerDown(holdButton);
    expect(holdButton.className).toContain("bg-[var(--ek-mint)]");
    expect(holdButton.className).not.toContain("hover:bg-[var(--ek-sage)]");
    act(() => {
      vi.advanceTimersByTime(2000);
    });

    const midProgress = Number(progressMeter.getAttribute("data-progress"));
    expect(midProgress).toBeGreaterThan(0);
    expect(midProgress).toBeLessThan(100);
    expect(breakState).toHaveAttribute("data-break-state", "active");

    fireEvent.pointerUp(holdButton);

    expect(progressMeter).toHaveAttribute("data-progress", "0");
    expect(breakState).toHaveAttribute("data-break-state", "active");
  });

  it("transitions break state to skipped after sustaining hold for full 5000ms", () => {
    render(<StrictModeHoldLab />);

    fireEvent.click(screen.getByRole("button", { name: /Strict/i }));

    const holdButton = screen.getByRole("button", { name: /Hold 5s to skip/i });
    fireEvent.pointerDown(holdButton);

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    const breakState = screen.getByTestId("strict-break-state");
    expect(breakState).toHaveAttribute("data-break-state", "skipped");
    expect(breakState.textContent?.toLowerCase()).toContain("skipped");
  });

  it("supports keyboard Space hold to skip after 5000ms", () => {
    render(<StrictModeHoldLab />);

    const holdButton = screen.getByRole("button", { name: /Hold 5s to skip/i });
    fireEvent.keyDown(holdButton, { key: " " });

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(screen.getByTestId("strict-break-state")).toHaveAttribute("data-break-state", "skipped");
  });
});

describe("SyncDeviceStage", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it("toggles aria-pressed on app shield chips and updates smartphone preview rows", () => {
    const { container } = render(<SyncDeviceStage />);

    for (const appName of ["Instagram", "Telegram", "TikTok", "YouTube"]) {
      const appId = appName.toLowerCase();
      const chip = screen.getByRole("button", { name: appName });
      const phoneRow = container.querySelector(`[data-phone-app="${appId}"]`);

      expect(chip).toHaveAttribute("aria-pressed", "true");
      expect(phoneRow).toHaveAttribute("data-shielded", "true");

      fireEvent.click(chip);
      expect(chip).toHaveAttribute("aria-pressed", "false");
      expect(phoneRow).toHaveAttribute("data-shielded", "false");

      fireEvent.click(chip);
      expect(chip).toHaveAttribute("aria-pressed", "true");
      expect(phoneRow).toHaveAttribute("data-shielded", "true");
    }
  });

  it("advances laptop and smartphone countdowns from the same shared timer", () => {
    render(<SyncDeviceStage />);

    const laptopTimer = screen.getByTestId("sync-laptop-timer");
    const phoneTimer = screen.getByTestId("sync-phone-timer");

    expect(laptopTimer).toHaveTextContent("00:20");
    expect(phoneTimer).toHaveTextContent("00:20");

    fireEvent.click(screen.getByRole("button", { name: /Start break/i }));

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(laptopTimer).toHaveTextContent("00:19");
    expect(phoneTimer).toHaveTextContent("00:19");

    fireEvent.click(screen.getByRole("button", { name: /Pause/i }));

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(laptopTimer).toHaveTextContent("00:19");
    expect(phoneTimer).toHaveTextContent("00:19");

    fireEvent.click(screen.getByRole("button", { name: /Reset/i }));

    expect(laptopTimer).toHaveTextContent("00:20");
    expect(phoneTimer).toHaveTextContent("00:20");
  });
});

describe("FontThemeLab", () => {
  beforeEach(() => {
    usePreferencesStore.setState({ theme: "dark", font: "figtree", hydrated: true });
  });

  afterEach(() => {
    cleanup();
  });

  it("syncs selected eye-comfort font and theme toggle with usePreferencesStore", () => {
    render(<FontThemeLab />);

    fireEvent.click(screen.getByRole("button", { name: /Atkinson/i }));
    expect(usePreferencesStore.getState().font).toBe("atkinson");

    fireEvent.click(screen.getByRole("button", { name: /Soft Light/i }));
    expect(usePreferencesStore.getState().theme).toBe("light");
  });
});
