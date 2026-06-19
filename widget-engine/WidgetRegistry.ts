import type { WidgetId, WidgetMetadata, WidgetState, WidgetEngineListener, WidgetEngineEvent } from "./WidgetTypes";
import { WIDGET_REGISTRY, DEFAULT_UPDATE_POLICY } from "./WidgetConstants";

/**
 * WidgetRegistry — Central registry for all widget types.
 * Handles widget registration, lookup, and metadata queries.
 * Designed for scalability — new widgets can be registered at runtime.
 */
class WidgetRegistry {
  private widgets: Map<WidgetId, WidgetMetadata> = new Map();
  private states: Map<WidgetId, WidgetState> = new Map();
  private listeners: Set<WidgetEngineListener> = new Set();

  /**
   * Initialize registry with built-in widgets from constants.
   */
  initialize(): void {
    for (const [id, meta] of Object.entries(WIDGET_REGISTRY)) {
      this.register(id as WidgetId, meta as WidgetMetadata);
    }
    this.emit({ type: "engine:initialized", timestamp: Date.now() });
  }

  /**
   * Register a new widget type.
   */
  register(id: WidgetId, metadata: WidgetMetadata): void {
    this.widgets.set(id, metadata);
    this.states.set(id, {
      id,
      status: "idle",
      lastUpdated: null,
      error: null,
    });
    this.emit({
      type: "widget:registered",
      widgetId: id,
      timestamp: Date.now(),
    });
  }

  /**
   * Unregister a widget type.
   */
  unregister(id: WidgetId): void {
    this.widgets.delete(id);
    this.states.delete(id);
    this.emit({
      type: "widget:unregistered",
      widgetId: id,
      timestamp: Date.now(),
    });
  }

  /**
   * Get metadata for a widget by ID.
   */
  getMetadata(id: WidgetId): WidgetMetadata | null {
    return this.widgets.get(id) ?? null;
  }

  /**
   * Get all registered widgets.
   */
  getAllWidgets(): WidgetMetadata[] {
    return Array.from(this.widgets.values());
  }

  /**
   * Get widgets by category.
   */
  getByCategory(category: WidgetMetadata["category"]): WidgetMetadata[] {
    return this.getAllWidgets().filter((w) => w.category === category);
  }

  /**
   * Check if a widget ID is registered.
   */
  has(id: WidgetId): boolean {
    return this.widgets.has(id);
  }

  /**
   * Get the current state of a widget.
   */
  getState(id: WidgetId): WidgetState | null {
    return this.states.get(id) ?? null;
  }

  /**
   * Update the state of a widget.
   */
  setState(id: WidgetId, partial: Partial<WidgetState>): void {
    const current = this.states.get(id);
    if (!current) return;
    this.states.set(id, { ...current, ...partial, id });
    this.emit({
      type: "widget:updated",
      widgetId: id,
      timestamp: Date.now(),
    });
  }

  /**
   * Set error state on a widget.
   */
  setError(id: WidgetId, error: string): void {
    this.setState(id, { status: "error", error });
    this.emit({
      type: "widget:error",
      widgetId: id,
      timestamp: Date.now(),
      data: { error },
    });
  }

  /**
   * Get premium widget IDs.
   */
  getPremiumWidgetIds(): WidgetId[] {
    return this.getAllWidgets()
      .filter((w) => w.isPremium)
      .map((w) => w.id);
  }

  /**
   * Get free widget IDs.
   */
  getFreeWidgetIds(): WidgetId[] {
    return this.getAllWidgets()
      .filter((w) => !w.isPremium)
      .map((w) => w.id);
  }

  /**
   * Get all widget states.
   */
  getAllStates(): Map<WidgetId, WidgetState> {
    return new Map(this.states);
  }

  /**
   * Subscribe to engine events.
   */
  subscribe(listener: WidgetEngineListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  /**
   * Emit an event to all listeners.
   */
  private emit(event: WidgetEngineEvent): void {
    for (const listener of this.listeners) {
      try {
        listener(event);
      } catch {
        // Silently ignore listener errors
      }
    }
  }

  /**
   * Destroy the registry.
   */
  destroy(): void {
    this.widgets.clear();
    this.states.clear();
    this.listeners.clear();
    this.emit({ type: "engine:destroyed", timestamp: Date.now() });
  }
}

export const widgetRegistry = new WidgetRegistry();
