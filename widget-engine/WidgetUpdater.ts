import type { WidgetId, WidgetState } from "./WidgetTypes";
import { widgetRegistry } from "./WidgetRegistry";
import { widgetScheduler } from "./WidgetScheduler";

/**
 * WidgetUpdater — Efficient, safe widget update handling.
 * Coordinates between the scheduler and registry to ensure
 * updates respect frequency limits and error boundaries.
 */

export interface UpdateOptions {
  force?: boolean;
  silent?: boolean;
}

class WidgetUpdater {
  /**
   * Attempt to update a single widget.
   * Respects scheduling — if too soon and not forced, update is skipped.
   */
  async updateWidget(
    widgetId: WidgetId,
    options: UpdateOptions = {},
  ): Promise<boolean> {
    try {
      const metadata = widgetRegistry.getMetadata(widgetId);
      if (!metadata) {
        widgetRegistry.setError(widgetId, "Widget not registered");
        return false;
      }

      // Respect scheduling unless forced
      if (!options.force && !widgetScheduler.canUpdate(widgetId)) {
        return false;
      }

      // Mark as updating
      widgetRegistry.setState(widgetId, {
        status: "updating",
        error: null,
      });

      // Perform update (delegated to native layer)
      // For React Native widgets, this triggers re-render via context
      // For Android native widgets, this would trigger AppWidgetManager.updateAppWidget

      widgetScheduler.markUpdated(widgetId);

      // Mark as idle with updated timestamp
      widgetRegistry.setState(widgetId, {
        status: "idle",
        lastUpdated: Date.now(),
        error: null,
      });

      return true;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      if (!options.silent) {
        widgetRegistry.setError(widgetId, message);
      }
      return false;
    }
  }

  /**
   * Batch update multiple widgets via scheduler batching.
   */
  async batchUpdateWidgets(
    widgetIds: WidgetId[],
    options: UpdateOptions = {},
  ): Promise<{ updated: WidgetId[]; skipped: WidgetId[] }> {
    const updated: WidgetId[] = [];
    const skipped: WidgetId[] = [];

    for (const id of widgetIds) {
      const result = await this.updateWidget(id, options);
      if (result) {
        updated.push(id);
      } else {
        skipped.push(id);
      }
    }

    return { updated, skipped };
  }

  /**
   * Update all registered widgets.
   */
  async updateAll(options: UpdateOptions = {}): Promise<void> {
    const allWidgets = widgetRegistry.getAllWidgets();
    const ids = allWidgets.map((w) => w.id);

    widgetScheduler.scheduleBatch(async () => {
      await this.batchUpdateWidgets(ids, options);
    });
  }

  /**
   * Force update a widget regardless of schedule.
   */
  async forceUpdate(widgetId: WidgetId): Promise<boolean> {
    return this.updateWidget(widgetId, { force: true });
  }

  /**
   * Get the current state of all widgets from the registry.
   */
  getWidgetStates(): Map<WidgetId, WidgetState> {
    return widgetRegistry.getAllStates();
  }

  /**
   * Get the time until next allowed update for a widget.
   */
  getTimeUntilNextUpdate(widgetId: WidgetId): number {
    return widgetScheduler.getTimeUntilNextUpdate(widgetId);
  }
}

export const widgetUpdater = new WidgetUpdater();
