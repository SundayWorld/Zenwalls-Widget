import { useCallback, useEffect, useState } from "react";
import createContextHook from "@nkzw/create-context-hook";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { usePremium } from "@/premium/usePremium";

export type ClockStyle = "obsidian" | "neon" | "silent" | "titanium" | "aurora";
export type GlowIntensity = "low" | "medium" | "high";

export interface ZenSettings {
  clockColor: string;
  glowIntensity: GlowIntensity;
  clockStyle: ClockStyle;
}

export const DEFAULT_SETTINGS: ZenSettings = {
  clockColor: "#C6A85A",
  glowIntensity: "medium",
  clockStyle: "obsidian",
};

const SETTINGS_KEY = "@zenwalls:settings";

interface ZenContextValue {
  isPremium: boolean;
  isCheckingPremium: boolean;
  settings: ZenSettings;
  updateSettings: (partial: Partial<ZenSettings>) => void;
  isLoaded: boolean;
}

export const [ZenProvider, useZen] = createContextHook((): ZenContextValue => {
  const { isPremium: billingPremium, isCheckingPremium } = usePremium();
  const [isPremium, setIsPremium] = useState<boolean>(false);
  const [settings, setSettings] = useState<ZenSettings>(DEFAULT_SETTINGS);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsPremium(billingPremium ?? false);
  }, [billingPremium]);

  useEffect(() => {
    const load = async () => {
      try {
        const stored = await AsyncStorage.getItem(SETTINGS_KEY);
        if (stored) {
          const parsed = JSON.parse(stored) as Partial<ZenSettings>;
          setSettings({ ...DEFAULT_SETTINGS, ...parsed });
        }
      } catch {
        // Fallback to defaults
      }
      setIsLoaded(true);
    };
    load();
  }, []);

  const updateSettings = useCallback((partial: Partial<ZenSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...partial };
      AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  return {
    isPremium,
    isCheckingPremium,
    settings,
    updateSettings,
    isLoaded,
  };
});
