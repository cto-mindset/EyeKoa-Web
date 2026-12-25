// Zustand store managing user theme and bundled eye-comfort font preferences.
import { create } from "zustand";

export type ThemeMode = "dark" | "light";
export type ComfortFont = "figtree" | "atkinson" | "plex" | "nunito" | "manrope" | "system";

export const COMFORT_FONTS: readonly ComfortFont[] = [
  "figtree",
  "atkinson",
  "plex",
  "nunito",
  "manrope",
  "system",
] as const;

const THEME_STORAGE_KEY = "eyekoa_theme";
const FONT_STORAGE_KEY = "eyekoa_font";

function isThemeMode(value: string | null): value is ThemeMode {
  return value === "dark" || value === "light";
}

function isComfortFont(value: string | null): value is ComfortFont {
  return value !== null && (COMFORT_FONTS as readonly string[]).includes(value);
}

function safeReadStorage(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(key);
  } catch (error) {
    console.warn(`Failed to read localStorage key "${key}":`, error);
    return null;
  }
}

function safeWriteStorage(key: string, value: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, value);
  } catch (error) {
    console.warn(`Failed to persist localStorage key "${key}":`, error);
  }
}

export interface PreferencesState {
  theme: ThemeMode;
  font: ComfortFont;
  hydrated: boolean;
  setTheme: (theme: ThemeMode) => void;
  setFont: (font: ComfortFont) => void;
  hydrate: () => void;
}

export const usePreferencesStore = create<PreferencesState>((set) => ({
  theme: "dark",
  font: "figtree",
  hydrated: false,
  setTheme: (theme) => {
    safeWriteStorage(THEME_STORAGE_KEY, theme);
    set({ theme });
  },
  setFont: (font) => {
    safeWriteStorage(FONT_STORAGE_KEY, font);
    set({ font });
  },
  hydrate: () => {
    const storedTheme = safeReadStorage(THEME_STORAGE_KEY);
    const storedFont = safeReadStorage(FONT_STORAGE_KEY);
    set({
      theme: isThemeMode(storedTheme) ? storedTheme : "dark",
      font: isComfortFont(storedFont) ? storedFont : "figtree",
      hydrated: true,
    });
  },
}));
