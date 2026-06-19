import type { WidgetId, ClockWidgetConfig, WeatherWidgetConfig, QuoteWidgetConfig, WidgetRenderConfig } from "./WidgetTypes";
import { widgetRegistry } from "./WidgetRegistry";

/**
 * WidgetRenderer — Reusable rendering logic for widget previews.
 * Maps widget IDs to their visual configurations for consistent rendering.
 * This is the data layer — actual React components live in @/components/WidgetPreview.tsx
 */

class WidgetRenderer {
  /**
   * Format current time for clock preview.
   */
  formatTime(date: Date = new Date()): string {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: false,
    });
  }

  /**
   * Format current date.
   */
  formatDate(date: Date = new Date()): string {
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  }

  /**
   * Get the render config for a specific widget type.
   */
  getRenderConfig(
    widgetId: WidgetId,
    clockColor: string = "#C6A85A",
    glowIntensity: "low" | "medium" | "high" = "medium",
  ): WidgetRenderConfig | null {
    const metadata = widgetRegistry.getMetadata(widgetId);
    if (!metadata) return null;

    switch (metadata.category) {
      case "clock":
        return {
          type: "clock",
          config: {
            style: metadata.clockStyle ?? "obsidian",
            time: this.formatTime(),
            date: this.formatDate(),
            color: clockColor,
            glowIntensity,
          } satisfies ClockWidgetConfig,
        };

      case "weather":
        return {
          type: "weather",
          config: {
            temperature: "24°C",
            description: "Clear Sky",
            icon: "\u2600",
          } satisfies WeatherWidgetConfig,
        };

      case "quote":
        return {
          type: "quote",
          config: {
            quote: "Simplicity is the ultimate sophistication",
            author: "Daily Inspiration",
          } satisfies QuoteWidgetConfig,
        };

      default:
        return null;
    }
  }

  /**
   * Get the display name for a widget.
   */
  getDisplayName(widgetId: WidgetId): string {
    return widgetRegistry.getMetadata(widgetId)?.displayName ?? "Widget";
  }

  /**
   * Get the category for a widget.
   */
  getCategory(widgetId: WidgetId): "clock" | "weather" | "quote" {
    return widgetRegistry.getMetadata(widgetId)?.category ?? "clock";
  }

  /**
   * Check if a widget type exists.
   */
  exists(widgetId: string): boolean {
    return widgetRegistry.has(widgetId as WidgetId);
  }
}

export const widgetRenderer = new WidgetRenderer();
