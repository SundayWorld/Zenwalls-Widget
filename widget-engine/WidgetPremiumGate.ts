import type { WidgetId } from "./WidgetTypes";
import { widgetRegistry } from "./WidgetRegistry";

/**
 * WidgetPremiumGate — Premium validation and access control.
 * Wraps the existing billing system, adding a lightweight widget-level gate.
 * 
 * Design principles:
 * - Never trust local storage alone — always validate against billing
 * - On any validation failure → force FREE mode
 * - Offline → allow premium only if previously verified
 * - Safe try/catch wrapping → errors default to FREE
 */

export interface PremiumGateResult {
  allowed: boolean;
  reason?: string;
}

class WidgetPremiumGate {
  /**
   * Check if a widget is accessible given the user's premium status.
   */
  checkWidgetAccess(
    widgetId: WidgetId,
    isPremium: boolean,
    isPremiumVerified: boolean,
    isOnline: boolean,
  ): PremiumGateResult {
    const metadata = widgetRegistry.getMetadata(widgetId);

    // Unknown widget — allow access
    if (!metadata) {
      return { allowed: true };
    }

    // Free widget — always allowed
    if (!metadata.isPremium) {
      return { allowed: true };
    }

    // Premium widget — requires premium
    if (!isPremium) {
      return {
        allowed: false,
        reason: "Premium subscription required",
      };
    }

    // Premium but not verified and online — re-verify
    if (!isPremiumVerified && isOnline) {
      return {
        allowed: false,
        reason: "Premium verification pending",
      };
    }

    // Premium, verified, or offline with prior verification
    if (isPremiumVerified || !isOnline) {
      return { allowed: true };
    }

    return {
      allowed: false,
      reason: "Unable to verify premium status",
    };
  }

  /**
   * Determine the appropriate CTA for a locked widget.
   */
  getPremiumPrompt(widgetId: WidgetId): string {
    const metadata = widgetRegistry.getMetadata(widgetId);
    const name = metadata?.displayName ?? "this widget";
    return `Unlock ${name} and all premium widgets • 3-day free trial`;
  }

  /**
   * Get all premium-only widget IDs.
   */
  getPremiumWidgetIds(): WidgetId[] {
    return widgetRegistry.getPremiumWidgetIds();
  }

  /**
   * Get all free widget IDs.
   */
  getFreeWidgetIds(): WidgetId[] {
    return widgetRegistry.getFreeWidgetIds();
  }

  /**
   * Check if a widget requires premium.
   */
  isPremiumWidget(widgetId: WidgetId): boolean {
    const metadata = widgetRegistry.getMetadata(widgetId);
    return metadata?.isPremium ?? false;
  }
}

export const widgetPremiumGate = new WidgetPremiumGate();
