// Client provider syncing persisted theme and eye-comfort font attributes post-hydration.
"use client";

import { useEffect, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { usePreferencesStore } from "@/store/usePreferencesStore";

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const theme = usePreferencesStore((state) => state.theme);
  const font = usePreferencesStore((state) => state.font);
  const hydrated = usePreferencesStore((state) => state.hydrated);
  const hydrate = usePreferencesStore((state) => state.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (!hydrated) return;
    const root = document.documentElement;
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
    } else {
      root.removeAttribute("data-theme");
    }

    if (font === "figtree") {
      root.removeAttribute("data-font");
    } else {
      root.setAttribute("data-font", font);
    }
  }, [theme, font, hydrated]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
