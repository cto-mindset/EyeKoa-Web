// Zustand store coordinating optical eye blink triggers, cycle count, and narrative atmosphere state.
import { create } from "zustand";
import { nextAtmosphereMode, type EyeAtmosphereMode } from "@/components/three/blinkMath";

export type BlinkTriggerSource = "auto" | "pointer" | "button" | "keyboard";

export interface EyeBlinkState {
  mode: EyeAtmosphereMode;
  blinkCount: number;
  isBlinking: boolean;
  autoBlinkEnabled: boolean;
  lastBlinkAt: number;
  triggerBlink: (source: BlinkTriggerSource) => void;
  completeBlink: () => void;
  setAutoBlinkEnabled: (enabled: boolean) => void;
}

export const useEyeBlinkStore = create<EyeBlinkState>((set) => ({
  mode: "strain",
  blinkCount: 0,
  isBlinking: false,
  autoBlinkEnabled: true,
  lastBlinkAt: 0,
  triggerBlink: (source) => {
    void source;
    set((state) => {
      if (state.isBlinking) return state;
      return {
        isBlinking: true,
        lastBlinkAt: Date.now(),
      };
    });
  },
  completeBlink: () => {
    set((state) => ({
      isBlinking: false,
      blinkCount: state.blinkCount + 1,
      mode: nextAtmosphereMode(state.mode),
    }));
  },
  setAutoBlinkEnabled: (enabled) => {
    set({ autoBlinkEnabled: enabled });
  },
}));
