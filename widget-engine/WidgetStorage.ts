import AsyncStorage from "@react-native-async-storage/async-storage";
import type { WidgetId, WidgetState } from "./WidgetTypes";
import { WIDGET_STORAGE_KEYS } from "./WidgetTypes";

/**
 * WidgetStorage — Typed AsyncStorage wrapper for all widget engine persistence.
 * Extends the existing storage pattern with widget-specific helpers.
 */
class WidgetStorage {
  // ─── Generic CRUD ──────────────────────────────────────────

  async get<T>(key: string, fallback: T): Promise<T> {
    try {
      const raw = await AsyncStorage.getItem(key);
      if (raw !== null) {
        return JSON.parse(raw) as T;
      }
    } catch {
      // Fall through to fallback
    }
    return fallback;
  }

  async set<T>(key: string, value: T): Promise<void> {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Silently fail — storage is non-critical for widget function
    }
  }

  async remove(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch {
      // Silently fail
    }
  }

  // ─── Widget State Persistence ──────────────────────────────

  async saveWidgetStates(states: Map<WidgetId, WidgetState>): Promise<void> {
    const serialized = Array.from(states.entries());
    await this.set(WIDGET_STORAGE_KEYS.widgetStates, serialized);
  }

  async loadWidgetStates(): Promise<Map<WidgetId, WidgetState>> {
    const data = await this.get<[WidgetId, WidgetState][]>(
      WIDGET_STORAGE_KEYS.widgetStates,
      [],
    );
    return new Map(data);
  }

  async getSingleWidgetState(id: WidgetId): Promise<WidgetState | null> {
    const states = await this.loadWidgetStates();
    return states.get(id) ?? null;
  }

  async setSingleWidgetState(id: WidgetId, state: WidgetState): Promise<void> {
    const states = await this.loadWidgetStates();
    states.set(id, state);
    await this.saveWidgetStates(states);
  }

  // ─── Settings ──────────────────────────────────────────────

  async loadSettings<T>(fallback: T): Promise<T> {
    return this.get<T>(WIDGET_STORAGE_KEYS.settings, fallback);
  }

  async saveSettings<T>(settings: T): Promise<void> {
    await this.set(WIDGET_STORAGE_KEYS.settings, settings);
  }

  // ─── Premium State ─────────────────────────────────────────

  async getPremiumStatus(): Promise<boolean> {
    const status = await this.get<{ isPremium: boolean }>(
      WIDGET_STORAGE_KEYS.premiumStatus,
      { isPremium: false },
    );
    return status.isPremium;
  }

  async setPremiumStatus(isPremium: boolean): Promise<void> {
    await this.set(WIDGET_STORAGE_KEYS.premiumStatus, { isPremium });
  }

  async getPremiumVerified(): Promise<boolean> {
    return this.get<boolean>(WIDGET_STORAGE_KEYS.premiumVerified, false);
  }

  async setPremiumVerified(verified: boolean): Promise<void> {
    await this.set(WIDGET_STORAGE_KEYS.premiumVerified, verified);
  }

  // ─── First Time ────────────────────────────────────────────

  async isFirstTime(): Promise<boolean> {
    const seen = await this.get<boolean>(WIDGET_STORAGE_KEYS.firstTime, false);
    return !seen;
  }

  async markSeen(): Promise<void> {
    await this.set(WIDGET_STORAGE_KEYS.firstTime, true);
  }
}

export const widgetStorage = new WidgetStorage();
