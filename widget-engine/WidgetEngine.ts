import type { WidgetId, WidgetEngineListener } from "./WidgetTypes";
import { widgetRegistry } from "./WidgetRegistry";
import { widgetStorage } from "./WidgetStorage";
import { widgetScheduler } from "./WidgetScheduler";
import { widgetUpdater } from "./WidgetUpdater";
import { widgetRenderer } from "./WidgetRenderer";
import { widgetPremiumGate } from "./WidgetPremiumGate";

let _initialized = false;

/**
 * WidgetEngine — Central widget lifecycle manager.
 * Initializes the entire widget subsystem, coordinates between
 * registry, storage, scheduler, updater, renderer, and premium gate.
 *
 * Usage:
 *   await WidgetEngine.initialize();
 *   WidgetEngine.subscribe((event) => { ... });
 *   await WidgetEngine.updateWidget("obsidian-clock");
 *   WidgetEngine.destroy();
 */
const WidgetEngine = {
  /**
   * Initialize the widget engine.
   * Must be called once at app startup before any widget operations.
   */
  async initialize(): Promise<void> {
    if (_initialized) return;

    try {
      widgetRegistry.initialize();

      const savedStates = await widgetStorage.loadWidgetStates();
      for (const [id, state] of savedStates) {
        if (widgetRegistry.has(id)) {
          widgetRegistry.setState(id, {
            status: "idle",
            lastUpdated: state.lastUpdated,
            error: null,
          });
        }
      }

      for (const widget of widgetRegistry.getAllWidgets()) {
        widgetScheduler.register(widget.id, widget.minUpdateIntervalMs);
      }

      _initialized = true;
    } catch (error) {
      console.log("[WidgetEngine] Initialization error:", error);
      _initialized = true;
    }
  },

  get initialized(): boolean {
    return _initialized;
  },

  async updateWidget(widgetId: WidgetId, force: boolean = false): Promise<boolean> {
    if (!_initialized) {
      await WidgetEngine.initialize();
    }
    return widgetUpdater.updateWidget(widgetId, { force });
  },

  async updateAll(): Promise<void> {
    if (!_initialized) {
      await WidgetEngine.initialize();
    }
    await widgetUpdater.updateAll();
  },

  getAllWidgets() {
    return widgetRegistry.getAllWidgets();
  },

  getByCategory(category: "clock" | "weather" | "quote") {
    return widgetRegistry.getByCategory(category);
  },

  checkAccess(
    widgetId: WidgetId,
    isPremium: boolean,
    isPremiumVerified: boolean,
    isOnline: boolean,
  ) {
    return widgetPremiumGate.checkWidgetAccess(
      widgetId,
      isPremium,
      isPremiumVerified,
      isOnline,
    );
  },

  getRenderConfig(
    widgetId: WidgetId,
    clockColor?: string,
    glowIntensity?: "low" | "medium" | "high",
  ) {
    return widgetRenderer.getRenderConfig(widgetId, clockColor, glowIntensity);
  },

  subscribe(listener: WidgetEngineListener): () => void {
    return widgetRegistry.subscribe(listener);
  },

  async persistState(): Promise<void> {
    const states = widgetRegistry.getAllStates();
    await widgetStorage.saveWidgetStates(states);
  },

  destroy(): void {
    widgetScheduler.destroy();
    widgetRegistry.destroy();
    _initialized = false;
  },
};

export default WidgetEngine;
