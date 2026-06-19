// ─── Widget Engine Barrel Export ──────────────────────────────

export { default as WidgetEngine } from "./WidgetEngine";
export { widgetRegistry } from "./WidgetRegistry";
export { widgetStorage } from "./WidgetStorage";
export { widgetScheduler } from "./WidgetScheduler";
export { widgetUpdater } from "./WidgetUpdater";
export { widgetRenderer } from "./WidgetRenderer";
export { default as WidgetEffects } from "./WidgetEffects";
export { widgetPremiumGate } from "./WidgetPremiumGate";

export {
  WIDGET_REGISTRY,
  CLOCK_WIDGET_IDS,
  ALL_WIDGET_IDS,
  BREATHING_CONFIG,
  GLOW_CONFIG,
  WIDGET_PALETTE,
  DEFAULT_UPDATE_POLICY,
} from "./WidgetConstants";

export type {
  WidgetId,
  WidgetCategory,
  WidgetMetadata,
  WidgetState,
  WidgetStatus,
  WidgetUpdatePolicy,
  WidgetRenderConfig,
  ClockWidgetConfig,
  WeatherWidgetConfig,
  QuoteWidgetConfig,
  WidgetEngineEvent,
  WidgetEngineEventType,
  WidgetEngineListener,
  WidgetStorageKeys,
} from "./WidgetTypes";

export type { PremiumGateResult } from "./WidgetPremiumGate";
export type { UpdateOptions } from "./WidgetUpdater";
export type { BreathingConfig, ScheduleEntry } from "./WidgetScheduler";
