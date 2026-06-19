import type { ClockStyle, GlowIntensity, ZenSettings } from "@/context/ZenContext";

// ─── Widget Identity ────────────────────────────────────────────

export type WidgetId =
  | "obsidian-clock"
  | "neon-pulse"
  | "silent-minimal"
  | "titanium-core"
  | "aurora-void"
  | "zen-weather"
  | "daily-quote";

export type WidgetCategory = "clock" | "weather" | "quote";

// ─── Widget Metadata ────────────────────────────────────────────

export interface WidgetMetadata {
  id: WidgetId;
  category: WidgetCategory;
  displayName: string;
  description: string;
  clockStyle?: ClockStyle;
  isPremium: boolean;
  androidProviderClass: string;
  androidLayoutRes: string;
  minUpdateIntervalMs: number;
}

// ─── Widget State ──────────────────────────────────────────────

export type WidgetStatus = "idle" | "updating" | "error" | "unavailable";

export interface WidgetState {
  id: WidgetId;
  status: WidgetStatus;
  lastUpdated: number | null;
  error: string | null;
}

// ─── Widget Update Policy ──────────────────────────────────────

export interface WidgetUpdatePolicy {
  maxFrequencyMs: number;
  updateOnVisibility: boolean;
  updateOnScreenChange: boolean;
  batchUpdates: boolean;
}

// ─── Widget Render Config ──────────────────────────────────────

export interface ClockWidgetConfig {
  style: ClockStyle;
  time: string;
  date: string;
  color: string;
  glowIntensity: GlowIntensity;
}

export interface WeatherWidgetConfig {
  temperature: string;
  description: string;
  icon: string;
}

export interface QuoteWidgetConfig {
  quote: string;
  author: string;
}

export type WidgetRenderConfig =
  | { type: "clock"; config: ClockWidgetConfig }
  | { type: "weather"; config: WeatherWidgetConfig }
  | { type: "quote"; config: QuoteWidgetConfig };

// ─── Widget Engine Events ──────────────────────────────────────

export type WidgetEngineEventType =
  | "widget:registered"
  | "widget:unregistered"
  | "widget:updated"
  | "widget:error"
  | "engine:initialized"
  | "engine:destroyed";

export interface WidgetEngineEvent {
  type: WidgetEngineEventType;
  widgetId?: WidgetId;
  timestamp: number;
  data?: unknown;
}

export type WidgetEngineListener = (event: WidgetEngineEvent) => void;

// ─── Widget Storage Keys ───────────────────────────────────────

export interface WidgetStorageKeys {
  readonly settings: string;
  readonly premiumStatus: string;
  readonly premiumVerified: string;
  readonly firstTime: string;
  readonly widgetStates: string;
}

export const WIDGET_STORAGE_KEYS: WidgetStorageKeys = {
  settings: "@zenwalls:settings",
  premiumStatus: "@zenwalls:premiumStatus",
  premiumVerified: "@zenwalls:premiumVerified",
  firstTime: "@zenwalls:firstTimeSeen",
  widgetStates: "@zenwalls:widgetStates",
};
