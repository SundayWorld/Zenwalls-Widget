import AsyncStorage from "@react-native-async-storage/async-storage";
import { MONTHLY_PRODUCT_ID, YEARLY_PRODUCT_ID } from "./subscriptionIds";

import type { IAPProduct, InAppPurchase } from "expo-in-app-purchases";

const PREMIUM_STATUS_KEY = "@zenwalls:premiumStatus";
const PREMIUM_VERIFIED_KEY = "@zenwalls:premiumVerified";

export interface PremiumStatus {
  isPremium: boolean;
}

export interface LocalIAPProduct {
  productId: string;
  title: string;
  description: string;
  price: string;
  priceAmountMicros: number;
  subscriptionPeriod?: string;
}

class PremiumManager {
  private products: LocalIAPProduct[] = [];
  private isInitialized = false;
  private isPremiumVerified = false;

  async initialize(): Promise<void> {
    if (this.isInitialized) return;

    try {
      const InAppPurchases = await import("expo-in-app-purchases");
      await InAppPurchases.connectAsync();
      await this.loadProducts();
      await this.validatePremiumOnStartup();
      this.isInitialized = true;
    } catch (error) {
      console.log("[PremiumManager] Initialization error:", error);
      this.isInitialized = false;
    }
  }

  async loadProducts(): Promise<void> {
    try {
      const InAppPurchases = await import("expo-in-app-purchases");
      const { responseCode, results } = await InAppPurchases.getProductsAsync([
        MONTHLY_PRODUCT_ID,
        YEARLY_PRODUCT_ID,
      ]);

      if (responseCode === InAppPurchases.IAPResponseCode.OK && results) {
        this.products = results.map((product: IAPProduct) => ({
          productId: product.productId,
          title: product.title,
          description: product.description,
          price: product.price,
          priceAmountMicros: product.priceAmountMicros,
          subscriptionPeriod: product.subscriptionPeriod,
        }));
      }
    } catch (error) {
      console.log("[PremiumManager] Load products error:", error);
      this.products = [];
    }
  }

  getProducts(): LocalIAPProduct[] {
    return this.products;
  }

  isProductsLoaded(): boolean {
    return this.products.length > 0;
  }

  async validatePremiumOnStartup(): Promise<void> {
    try {
      const isValid = await this.validatePurchaseHistory();
      if (isValid) {
        await this.activatePremium(true);
      } else {
        await this.deactivatePremium();
      }
    } catch (error) {
      console.log("[PremiumManager] Startup validation error:", error);
      await this.deactivatePremium();
    }
  }

  async validatePurchaseHistory(): Promise<boolean> {
    try {
      const InAppPurchases = await import("expo-in-app-purchases");
      
      const historyResult = await InAppPurchases.getPurchaseHistoryAsync();

      if (historyResult.responseCode !== InAppPurchases.IAPResponseCode.OK) {
        return false;
      }

      const purchases = historyResult.results || [];
      
      const hasValidSubscription = purchases.some(
        (purchase: InAppPurchase) =>
          (purchase.productId === MONTHLY_PRODUCT_ID || 
           purchase.productId === YEARLY_PRODUCT_ID) &&
          purchase.acknowledged
      );

      return hasValidSubscription;
    } catch (error) {
      console.log("[PremiumManager] Validation error:", error);
      return false;
    }
  }

  async purchaseSubscription(productId: string): Promise<boolean> {
    try {
      const InAppPurchases = await import("expo-in-app-purchases");
      const { responseCode, results } = await InAppPurchases.purchaseItemAsync(productId);

      if (responseCode === InAppPurchases.IAPResponseCode.OK && results) {
        const purchase: InAppPurchase | undefined = results[0];
        if (purchase && purchase.acknowledged) {
          await this.activatePremium(true);
          return true;
        }
      }
      return false;
    } catch (error) {
      console.log("[PremiumManager] Purchase error:", error);
      return false;
    }
  }

  async restorePurchases(): Promise<boolean> {
    try {
      const InAppPurchases = await import("expo-in-app-purchases");
      
      const { responseCode, results } = await InAppPurchases.getPurchaseHistoryAsync();

      if (responseCode === InAppPurchases.IAPResponseCode.OK && results && results.length > 0) {
        const hasActiveSubscription = results.some(
          (purchase: InAppPurchase) =>
            (purchase.productId === MONTHLY_PRODUCT_ID || purchase.productId === YEARLY_PRODUCT_ID) &&
            purchase.acknowledged
        );

        if (hasActiveSubscription) {
          await this.activatePremium(true);
          return true;
        }
      }
      
      await this.deactivatePremium();
      return false;
    } catch (error) {
      console.log("[PremiumManager] Restore error:", error);
      await this.deactivatePremium();
      return false;
    }
  }

  async activatePremium(verified: boolean): Promise<void> {
    const status: PremiumStatus = {
      isPremium: true,
    };
    this.isPremiumVerified = verified;
    await AsyncStorage.setItem(PREMIUM_STATUS_KEY, JSON.stringify(status));
    await AsyncStorage.setItem(PREMIUM_VERIFIED_KEY, JSON.stringify(verified));
  }

  async getPremiumStatus(): Promise<PremiumStatus> {
    try {
      const stored = await AsyncStorage.getItem(PREMIUM_STATUS_KEY);
      if (stored) {
        return JSON.parse(stored) as PremiumStatus;
      }
    } catch (error) {
      console.log("[PremiumManager] Get status error:", error);
    }
    return { isPremium: false };
  }

  async checkPremiumStatus(): Promise<boolean> {
    try {
      const isValid = await this.validatePurchaseHistory();
      
      if (isValid) {
        await this.activatePremium(true);
        return true;
      } else {
        await this.deactivatePremium();
        return false;
      }
    } catch (error) {
      console.log("[PremiumManager] Check status error:", error);
      const stored = await this.getPremiumStatus();
      const wasVerified = await AsyncStorage.getItem(PREMIUM_VERIFIED_KEY);
      
      if (stored.isPremium && wasVerified === "true") {
        return true;
      }
      
      await this.deactivatePremium();
      return false;
    }
  }

  async deactivatePremium(): Promise<void> {
    const status: PremiumStatus = {
      isPremium: false,
    };
    this.isPremiumVerified = false;
    await AsyncStorage.setItem(PREMIUM_STATUS_KEY, JSON.stringify(status));
    await AsyncStorage.setItem(PREMIUM_VERIFIED_KEY, JSON.stringify(false));
  }

  async disconnect(): Promise<void> {
    try {
      const InAppPurchases = await import("expo-in-app-purchases");
      await InAppPurchases.disconnectAsync();
      this.isInitialized = false;
    } catch (error) {
      console.log("[PremiumManager] Disconnect error:", error);
    }
  }
}

export const premiumManager = new PremiumManager();
