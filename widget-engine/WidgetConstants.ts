import type { WidgetMetadata, WidgetUpdatePolicy } from "./WidgetTypes";

// ─── Product IDs (single source of truth, imported from premium module) ──

export { MONTHLY_PRODUCT_ID, YEARLY_PRODUCT_ID } from "@/premium/subscriptionIds";

// ─── Widget Registry Constants ──────────────────────────────────

export const DEFAULT_UPDATE_POLICY: WidgetUpdatePolicy = {
  maxFrequencyMs: 60_000,     // Minimum 1 minute between updates
  updateOnVisibility: true,
  updateOnScreenChange: false,
  batchUpdates: true,
};

// ─── Widget Metadata Registry ───────────────────────────────────

export const WIDGET_REGISTRY: Record<string, WidgetMetadata> = {
  "obsidian-clock": {
    id: "obsidian-clock",
    category: "clock",
    displayName: "Obsidian Elite",
    description: "Ultra minimal with breathing glow",
    clockStyle: "obsidian",
    isPremium: false,
    androidProviderClass: "com.zenwalls.widget.ObsidianClockWidgetProvider",
    androidLayoutRes: "obsidian_clock_widget",
    minUpdateIntervalMs: 1_000,
  },
  "neon-pulse": {
    id: "neon-pulse",
    category: "clock",
    displayName: "Neon Pulse",
    description: "Futuristic AMOLED with cyan glow",
    clockStyle: "neon",
    isPremium: true,
    androidProviderClass: "com.zenwalls.widget.NeonPulseWidgetProvider",
    androidLayoutRes: "neon_pulse_widget",
    minUpdateIntervalMs: 1_000,
  },
  "silent-minimal": {
    id: "silent-minimal",
    category: "clock",
    displayName: "Silent Minimal",
    description: "Monochrome, ultra clean, focus-oriented",
    clockStyle: "silent",
    isPremium: true,
    androidProviderClass: "com.zenwalls.widget.SilentMinimalWidgetProvider",
    androidLayoutRes: "silent_minimal_widget",
    minUpdateIntervalMs: 1_000,
  },
  "titanium-core": {
    id: "titanium-core",
    category: "clock",
    displayName: "Titanium Core",
    description: "Metallic flagship with silver accents",
    clockStyle: "titanium",
    isPremium: true,
    androidProviderClass: "com.zenwalls.widget.TitaniumCoreWidgetProvider",
    androidLayoutRes: "titanium_core_widget",
    minUpdateIntervalMs: 1_000,
  },
  "aurora-void": {
    id: "aurora-void",
    category: "clock",
    displayName: "Aurora Void",
    description: "Cinematic AMOLED with purple glow",
    clockStyle: "aurora",
    isPremium: true,
    androidProviderClass: "com.zenwalls.widget.AuroraVoidWidgetProvider",
    androidLayoutRes: "aurora_void_widget",
    minUpdateIntervalMs: 1_000,
  },
  "zen-weather": {
    id: "zen-weather",
    category: "weather",
    displayName: "Zen Weather",
    description: "Elegant conditions at a glance",
    isPremium: true,
    androidProviderClass: "com.zenwalls.widget.WeatherWidgetProvider",
    androidLayoutRes: "weather_widget",
    minUpdateIntervalMs: 3_600_000, // 1 hour
  },
  "daily-quote": {
    id: "daily-quote",
    category: "quote",
    displayName: "Daily Quote",
    description: "Inspiration updated daily",
    isPremium: true,
    androidProviderClass: "com.zenwalls.widget.QuoteWidgetProvider",
    androidLayoutRes: "quote_widget",
    minUpdateIntervalMs: 3_600_000, // 1 hour
  },
} as const;

// ─── Category Lists ─────────────────────────────────────────────

export const CLOCK_WIDGET_IDS = [
  "obsidian-clock",
  "neon-pulse",
  "silent-minimal",
  "titanium-core",
  "aurora-void",
] as const;

export const ALL_WIDGET_IDS = Object.keys(WIDGET_REGISTRY) as readonly string[];

// ─── Animation Config ───────────────────────────────────────────

export const BREATHING_CONFIG = {
  minScale: 0.98,
  maxScale: 1.02,
  durationMs: 4000,
  minAlpha: 0.92,
  maxAlpha: 1.0,
} as const;

export const GLOW_CONFIG = {
  low: { opacity: 0.08, radius: 60 },
  medium: { opacity: 0.15, radius: 70 },
  high: { opacity: 0.25, radius: 90 },
} as const;

// ─── Palette ────────────────────────────────────────────────────

export const WIDGET_PALETTE = {
  gold: "#C6A85A",
  goldLight: "#D4B96A",
  cyan: "#00E5FF",
  white: "#FFFFFF",
  white70: "rgba(255, 255, 255, 0.7)",
  white50: "rgba(255, 255, 255, 0.5)",
  silver: "#E8E8E8",
  violet: "#B388FF",
  violetDeep: "#7C4DFF",
  amoled: "#000000",
  surface: "#111111",
  deepSurface: "#0A0A0A",
} as const;
