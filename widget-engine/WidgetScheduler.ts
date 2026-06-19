/**
 * WidgetScheduler — Lightweight scheduling for widget updates.
 * Ensures battery-efficient, frequency-limited widget refresh cycles.
 * 
 * Design principles:
 * - Respect minUpdateIntervalMs per widget
 * - Batch updates to reduce work
 * - No background services — scheduling is UI-driven
 * - Lightweight — no heavy timers
 */

export interface BreathingConfig {
  minScale: number;
  maxScale: number;
  durationMs: number;
}

export interface ScheduleEntry {
  widgetId: string;
  lastUpdate: number;
  nextAllowedUpdate: number;
  minIntervalMs: number;
}

class WidgetScheduler {
  private schedules: Map<string, ScheduleEntry> = new Map();
  private batchQueue: Array<() => void> = [];
  private batchTimer: ReturnType<typeof setTimeout> | null = null;
  private readonly BATCH_DELAY_MS = 100;

  /**
   * Register a widget for scheduling.
   */
  register(widgetId: string, minIntervalMs: number): void {
    this.schedules.set(widgetId, {
      widgetId,
      lastUpdate: 0,
      nextAllowedUpdate: 0,
      minIntervalMs,
    });
  }

  /**
   * Unregister a widget from scheduling.
   */
  unregister(widgetId: string): void {
    this.schedules.delete(widgetId);
  }

  /**
   * Check if a widget can be updated now (respects minIntervalMs).
   */
  canUpdate(widgetId: string): boolean {
    const entry = this.schedules.get(widgetId);
    if (!entry) return true; // Unregistered widgets always allowed
    return Date.now() >= entry.nextAllowedUpdate;
  }

  /**
   * Mark a widget as updated and compute next allowed update time.
   */
  markUpdated(widgetId: string): void {
    const entry = this.schedules.get(widgetId);
    if (!entry) return;

    const now = Date.now();
    entry.lastUpdate = now;
    entry.nextAllowedUpdate = now + entry.minIntervalMs;
  }

  /**
   * Get milliseconds until next allowed update for a widget.
   * Returns 0 if update is allowed now.
   */
  getTimeUntilNextUpdate(widgetId: string): number {
    const entry = this.schedules.get(widgetId);
    if (!entry) return 0;

    const remaining = entry.nextAllowedUpdate - Date.now();
    return Math.max(0, remaining);
  }

  /**
   * Schedule a batched update callback.
   * Multiple calls within BATCH_DELAY_MS are coalesced.
   */
  scheduleBatch(callback: () => void): void {
    this.batchQueue.push(callback);

    if (this.batchTimer !== null) return;

    this.batchTimer = setTimeout(() => {
      this.flushBatch();
    }, this.BATCH_DELAY_MS);
  }

  /**
   * Flush all pending batch callbacks.
   */
  private flushBatch(): void {
    const queue = [...this.batchQueue];
    this.batchQueue = [];
    this.batchTimer = null;

    for (const callback of queue) {
      try {
        callback();
      } catch {
        // Silently ignore errors in scheduled callbacks
      }
    }
  }

  /**
   * Get breathing configuration for a widget type.
   */
  getBreathingConfig(widgetId: string): BreathingConfig {
    // All clocks use the same gentle breathing
    return {
      minScale: 0.98,
      maxScale: 1.02,
      durationMs: 4000,
    };
  }

  /**
   * Clean up all schedules.
   */
  destroy(): void {
    this.schedules.clear();
    this.batchQueue = [];
    if (this.batchTimer !== null) {
      clearTimeout(this.batchTimer);
      this.batchTimer = null;
    }
  }
}

export const widgetScheduler = new WidgetScheduler();
