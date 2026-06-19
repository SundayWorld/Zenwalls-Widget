import { useEffect, useState, useCallback, useRef } from "react";
import { Platform } from "react-native";
import WidgetEngine from "@/widget-engine/WidgetEngine";
import { widgetRegistry } from "@/widget-engine/WidgetRegistry";
import type {
  WidgetId,
  WidgetMetadata,
  WidgetState,
  WidgetEngineEvent,
} from "@/widget-engine/WidgetTypes";
import { useZen } from "@/context/ZenContext";

/**
 * useWidgets — Primary hook for consuming the widget engine.
 * Provides widget metadata, states, and premium-aware access control.
 * 
 * Usage:
 *   const { widgets, clockWidgets, otherWidgets, isInitialized, checkAccess } = useWidgets();
 */
export function useWidgets() {
  const { isPremium, isCheckingPremium } = useZen();
  const [isInitialized, setIsInitialized] = useState(false);
  const initializedRef = useRef(false);

  // Initialize widget engine once on mount
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const init = async () => {
      try {
        await WidgetEngine.initialize();
      } catch {
        // Engine works in degraded mode
      }
      setIsInitialized(true);
    };

    void init();

    return () => {
      // Don't destroy on unmount — engine is app-lifetime
    };
  }, []);

  // ─── All Widgets ──────────────────────────────────────────

  const widgets = WidgetEngine.getAllWidgets();

  const clockWidgets = widgets.filter((w) => w.category === "clock");
  const otherWidgets = widgets.filter((w) => w.category !== "clock");

  // ─── Premium Gate ─────────────────────────────────────────

  const checkAccess = useCallback(
    (widgetId: WidgetId) => {
      return WidgetEngine.checkAccess(widgetId, isPremium, false, true);
    },
    [isPremium],
  );

  /**
   * Check if a widget requires premium and the user doesn't have it.
   * Returns true if the paywall should be shown.
   */
  const shouldShowPaywall = useCallback(
    (widgetId: WidgetId): boolean => {
      const metadata = widgetRegistry.getMetadata(widgetId);
      if (!metadata || !metadata.isPremium) return false;
      return !isPremium && !isCheckingPremium;
    },
    [isPremium, isCheckingPremium],
  );

  /**
   * Get the render config for a widget preview.
   */
  const getRenderConfig = useCallback(
    (
      widgetId: WidgetId,
      clockColor?: string,
      glowIntensity?: "low" | "medium" | "high",
    ) => {
      return WidgetEngine.getRenderConfig(widgetId, clockColor, glowIntensity);
    },
    [],
  );

  return {
    widgets,
    clockWidgets,
    otherWidgets,
    isInitialized,
    checkAccess,
    shouldShowPaywall,
    getRenderConfig,
  };
}
