import { Platform } from "react-native";
import { premiumManager, LocalIAPProduct } from "./PremiumManager";
import { MONTHLY_PRODUCT_ID, YEARLY_PRODUCT_ID } from "./subscriptionIds";

export interface PricingInfo {
  monthly: LocalIAPProduct | null;
  yearly: LocalIAPProduct | null;
}

export interface PurchaseResult {
  success: boolean;
  error?: string;
}

class BillingService {
  private isOnline = true;

  setOnlineStatus(online: boolean): void {
    this.isOnline = online;
  }

  isConnected(): boolean {
    return this.isOnline;
  }

  async initialize(): Promise<void> {
    if (Platform.OS !== "android") return;
    await premiumManager.initialize();
  }

  isReady(): boolean {
    return premiumManager.isProductsLoaded();
  }

  getPricing(): PricingInfo {
    const products = premiumManager.getProducts();

    return {
      monthly: products.find((p) => p.productId === MONTHLY_PRODUCT_ID) || null,
      yearly: products.find((p) => p.productId === YEARLY_PRODUCT_ID) || null,
    };
  }

  async purchaseMonthly(): Promise<PurchaseResult> {
    if (!this.isOnline) {
      return { success: false, error: "No internet connection" };
    }

    if (!premiumManager.isProductsLoaded()) {
      return { success: false, error: "Premium not available yet. Please try again." };
    }

    try {
      const success = await premiumManager.purchaseSubscription(MONTHLY_PRODUCT_ID);
      if (!success) {
        return { success: false, error: "Purchase failed. Please try again." };
      }
      return { success: true };
    } catch {
      return { success: false, error: "Purchase failed. Please try again." };
    }
  }

  async purchaseYearly(): Promise<PurchaseResult> {
    if (!this.isOnline) {
      return { success: false, error: "No internet connection" };
    }

    if (!premiumManager.isProductsLoaded()) {
      return { success: false, error: "Premium not available yet. Please try again." };
    }

    try {
      const success = await premiumManager.purchaseSubscription(YEARLY_PRODUCT_ID);
      if (!success) {
        return { success: false, error: "Purchase failed. Please try again." };
      }
      return { success: true };
    } catch {
      return { success: false, error: "Purchase failed. Please try again." };
    }
  }

  async restorePurchases(): Promise<PurchaseResult> {
    try {
      const success = await premiumManager.restorePurchases();
      return { success };
    } catch {
      return { success: false, error: "Restore failed. Please try again." };
    }
  }

  async isPremium(): Promise<boolean> {
    return await premiumManager.checkPremiumStatus();
  }
}

export const billingService = new BillingService();
